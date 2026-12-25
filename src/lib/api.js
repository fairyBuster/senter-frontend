// Thin fetch wrapper for the Sentra Django backend.
// Every /api response is wrapped as {"data": reverse(base64(json) + salt)};
// decodePayload() transparently unwraps it (plain JSON passes through).
import { getAccess, getRefresh, updateSession, clearSession } from './session.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const SALT = import.meta.env.VITE_API_SALT || 'KXXADFDFDF';
// Request timeouts keep a hung request from freezing buttons/overlays forever.
const DEFAULT_TIMEOUT = 20000;
const UPLOAD_TIMEOUT = 60000;
const REFRESH_TIMEOUT = 15000;

export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export function decodePayload(value) {
  if (typeof value === 'string') {
    try {
      let b64 = value.split('').reverse().join('');
      if (b64.endsWith(SALT)) b64 = b64.slice(0, -SALT.length);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder('utf-8').decode(bytes));
    } catch {
      return value;
    }
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const keys = Object.keys(value);
    if (keys.length === 1 && keys[0] === 'data' && typeof value.data === 'string') {
      return decodePayload(value.data);
    }
  }
  return value;
}

function flattenErrors(value, out = []) {
  if (value === null || value === undefined) return out;
  if (typeof value === 'string') {
    if (value.trim()) out.push(value.trim());
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) flattenErrors(item, out);
    return out;
  }
  if (typeof value === 'object') {
    for (const key of ['detail', 'non_field_errors', 'error', 'message']) {
      if (key in value) {
        flattenErrors(value[key], out);
        if (out.length) return out;
      }
    }
    for (const [key, item] of Object.entries(value)) {
      if (['detail', 'non_field_errors', 'error', 'message'].includes(key)) continue;
      flattenErrors(item, out);
    }
  }
  return out;
}

export function extractMessage(data, fallback = '') {
  const messages = flattenErrors(data);
  return messages.length ? messages[0] : fallback;
}

export function apiErrorMessage(err, fallback = 'Terjadi kesalahan. Coba lagi.') {
  if (!err) return fallback;
  if (typeof err === 'string') return err || fallback;
  if (err.name === 'AbortError') return fallback;
  if (err.data) {
    const message = extractMessage(err.data);
    if (message) return message;
  }
  if (err.message && err.status !== 0 && err.message !== 'Failed to fetch') return err.message;
  if (err.status === 0) return 'Tidak dapat terhubung ke server. Periksa koneksi internet kamu.';
  return fallback;
}

export function buildQuery(params = {}) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    sp.append(key, String(value));
  }
  const query = sp.toString();
  return query ? `?${query}` : '';
}

function buildHeaders(body, extra) {
  const headers = { Accept: 'application/json', ...(extra || {}) };
  if (body !== undefined && body !== null && !(body instanceof FormData) && typeof body !== 'string') {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
}

async function rawFetch(url, { method = 'GET', body, headers, signal } = {}) {
  const init = { method, headers: buildHeaders(body, headers), signal };
  if (body !== undefined && body !== null) {
    init.body = body instanceof FormData || typeof body === 'string' ? body : JSON.stringify(body);
  }
  try {
    return await fetch(url, init);
  } catch (err) {
    if (err && err.name === 'AbortError') throw err;
    throw new ApiError('Tidak dapat terhubung ke server.', 0, null);
  }
}

async function parseResponse(res) {
  let text = '';
  try {
    text = await res.text();
  } catch {
    return null;
  }
  if (!text) return null;
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    // HTML error pages (e.g. Django's 500 debug page) must not leak into toasts.
    return /^\s*</.test(text) ? null : text;
  }
  return decodePayload(json);
}

let refreshPromise = null;

async function refreshAccessToken() {
  if (refreshPromise) return refreshPromise;
  const refresh = getRefresh();
  if (!refresh) throw new ApiError('Sesi berakhir.', 401, null);
  refreshPromise = (async () => {
    const url = `${API_BASE}/api/auth/jwt/refresh/`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REFRESH_TIMEOUT);
    let res;
    try {
      res = await rawFetch(url, { method: 'POST', body: { refresh }, signal: controller.signal });
    } catch (err) {
      if (err && err.name === 'AbortError') throw new ApiError('Sesi berakhir.', 401, null);
      throw err;
    } finally {
      clearTimeout(timer);
    }
    const data = await parseResponse(res);
    if (!res.ok || !data || !data.access) {
      throw new ApiError(extractMessage(data, 'Sesi berakhir.'), res.status, data);
    }
    updateSession({ access: data.access, refresh: data.refresh || refresh });
    return data.access;
  })();
  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

/**
 * Perform an API request.
 * opts.auth: true (default) attaches the JWT & refreshes on 401,
 *            'optional' attaches the JWT when present but never redirects,
 *            false sends no Authorization header.
 */
// Track in-flight API requests so the skeleton layer knows when data has settled.
let pendingRequests = 0;
let idleTimer = null;
const idleListeners = new Set();

function scheduleIdle() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
  if (pendingRequests > 0) return;
  idleTimer = setTimeout(() => {
    idleTimer = null;
    if (pendingRequests > 0) return;
    for (const fn of Array.from(idleListeners)) {
      try {
        fn();
      } catch {
        /* ignore listener errors */
      }
    }
  }, 260);
}

function beginRequest() {
  pendingRequests += 1;
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

function endRequest() {
  pendingRequests = Math.max(0, pendingRequests - 1);
  if (pendingRequests === 0) scheduleIdle();
}

export function onApiIdle(fn) {
  idleListeners.add(fn);
  return () => idleListeners.delete(fn);
}

export function isApiIdle() {
  return pendingRequests === 0;
}

// Combine the caller's abort signal with a timeout so slow/hung requests
// reject instead of leaving the UI in a loading state forever.
function createAbortLink(outerSignal, timeoutMs) {
  const controller = new AbortController();
  let timedOut = false;
  let timer = null;
  const onOuterAbort = () => controller.abort();
  if (outerSignal) {
    if (outerSignal.aborted) controller.abort();
    else outerSignal.addEventListener('abort', onOuterAbort, { once: true });
  }
  if (timeoutMs > 0) {
    timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
  }
  return {
    signal: controller.signal,
    timedOut: () => timedOut,
    cleanup() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (outerSignal) outerSignal.removeEventListener('abort', onOuterAbort);
    },
  };
}

export async function apiFetch(path, opts = {}) {
  const { method = 'GET', body, auth = true, signal, headers, retry = true } = opts;
  const timeout =
    opts.timeout !== undefined ? opts.timeout : body instanceof FormData ? UPLOAD_TIMEOUT : DEFAULT_TIMEOUT;
  const url = /^https?:\/\//i.test(path) ? path : `${API_BASE}${path}`;
  const abortLink = createAbortLink(signal, timeout);

  const send = (token) => {
    const extra = { ...(headers || {}) };
    if (token) extra.Authorization = `Bearer ${token}`;
    return rawFetch(url, { method, body, headers: extra, signal: abortLink.signal });
  };

  beginRequest();
  try {
    let token = auth === false ? '' : getAccess();
    let res = await send(token);

    if (res.status === 401 && auth === true && retry) {
      try {
        token = await refreshAccessToken();
        res = await send(token);
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
      }
    }

    const data = await parseResponse(res);

    if (!res.ok) {
      if (res.status === 401 && auth === true) {
        clearSession();
        try {
          window.dispatchEvent(new CustomEvent('sntr:unauthorized'));
        } catch {
          /* no window */
        }
      }
      throw new ApiError(extractMessage(data, `Permintaan gagal (${res.status}).`), res.status, data);
    }

    return data;
  } catch (err) {
    if (err && err.name === 'AbortError' && abortLink.timedOut()) {
      throw new ApiError('Waktu permintaan habis.', 0, null);
    }
    throw err;
  } finally {
    abortLink.cleanup();
    endRequest();
  }
}

export const api = {
  get: (path, opts) => apiFetch(path, { ...(opts || {}), method: 'GET' }),
  post: (path, body, opts) => apiFetch(path, { ...(opts || {}), method: 'POST', body }),
  put: (path, body, opts) => apiFetch(path, { ...(opts || {}), method: 'PUT', body }),
  patch: (path, body, opts) => apiFetch(path, { ...(opts || {}), method: 'PATCH', body }),
  del: (path, body, opts) => apiFetch(path, { ...(opts || {}), method: 'DELETE', body }),
};
