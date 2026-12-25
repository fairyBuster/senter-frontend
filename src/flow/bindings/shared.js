// Shared helpers for page bindings (list normalisation, safe fetch, DOM utils).
import { api, apiErrorMessage } from '../../lib/api.js';
import { getUser, setUser } from '../../lib/session.js';
import { esc } from '../../lib/dom.js';
import { toNumber, mediaUrl } from '../../lib/format.js';
import { avatarDataUri, avatarKey } from '../../lib/avatar.js';

export function asList(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
}

// Convert an absolute DRF `next` link into a local path so it stays on the
// Vite proxy instead of hitting the backend origin directly.
function nextPath(next) {
  try {
    const u = new URL(next, window.location.origin);
    const path = `${u.pathname}${u.search}`;
    return path.startsWith('/api/') ? path : `/api${path}`;
  } catch {
    return next;
  }
}

// Return `path` with its `page` query parameter replaced (1-based).
export function withPage(path, page) {
  const [base, query = ''] = String(path).split('?');
  const sp = new URLSearchParams(query);
  sp.set('page', String(page));
  return `${base}?${sp.toString()}`;
}

// Fetch every page of a paginated endpoint (or return a bare array as-is).
// When the payload exposes a total `count`, the remaining pages are fetched
// in parallel (bounded concurrency) so large histories settle in a few
// round-trips instead of one per page. Falls back to following `next` links
// sequentially when the payload has no usable count.
const FETCH_ALL_CONCURRENCY = 4;

export async function fetchAll(path, { signal, maxPages = 20, auth } = {}) {
  const opts = { signal };
  if (auth !== undefined) opts.auth = auth;
  const first = await api.get(path, opts);
  if (Array.isArray(first)) return first;
  const items = asList(first).slice();
  if (!first) return items;

  const count = typeof first.count === 'number' ? first.count : -1;
  const pageLen = items.length;
  if (count >= 0 && pageLen > 0 && first.next) {
    let lastPage = Math.min(Math.ceil(count / pageLen), maxPages);
    if (lastPage > 1) {
      const chunks = new Array(lastPage - 1);
      let cursor = 2;
      let failure = null;
      const worker = async () => {
        while (!failure && cursor <= lastPage) {
          const page = cursor;
          cursor += 1;
          try {
            chunks[page - 2] = asList(await api.get(withPage(path, page), opts));
          } catch (err) {
            // A 404 means the dataset shrank between requests; stop early.
            if (err && err.status === 404) lastPage = Math.min(lastPage, page - 1);
            else failure = err;
            return;
          }
        }
      };
      const workers = Math.min(FETCH_ALL_CONCURRENCY, lastPage - 1);
      await Promise.all(Array.from({ length: workers }, () => worker()));
      if (failure) throw failure;
      for (let i = 0; i < chunks.length; i += 1) {
        if (chunks[i]) items.push(...chunks[i]);
      }
      return items;
    }
  }

  let next = first.next;
  let page = 1;
  while (next && page < maxPages) {
    const data = await api.get(nextPath(next), opts);
    items.push(...asList(data));
    next = data && data.next;
    page += 1;
  }
  return items;
}

export function asCount(data) {
  if (!data) return 0;
  if (typeof data.count === 'number') return data.count;
  return asList(data).length;
}

export async function safe(fn, fallback = null, label = '') {
  try {
    const out = await fn();
    return out === undefined || out === null ? fallback : out;
  } catch (err) {
    if (!(err && err.name === 'AbortError')) console.warn(`[binding${label ? `:${label}` : ''}]`, err);
    return fallback;
  }
}

export function toastErr(ctx, err, fallback) {
  if (err && err.name === 'AbortError') return;
  ctx.showToast(apiErrorMessage(err, fallback));
}

export function emptyNode(text) {
  const div = document.createElement('div');
  div.className = 'sntr-empty';
  div.textContent = text;
  return div;
}

export function preserveFirst(container, count) {
  if (!container) return;
  [...container.children].slice(count).forEach((k) => k.remove());
}

/**
 * Replace the children of `container` (after an optional number of kept
 * leading nodes) with clones of `template` mapped over `items`.
 */
export function renderClones(container, template, items, mapFn, opts = {}) {
  if (!container || !template) return;
  const keep = opts.keep || 0;
  const tpl = template.cloneNode(true);
  preserveFirst(container, keep);
  if (!items.length) {
    if (opts.emptyText) container.appendChild(emptyNode(opts.emptyText));
    return;
  }
  for (let i = 0; i < items.length; i += 1) {
    const node = tpl.cloneNode(true);
    node.classList.remove('paket-hidden', 'sntr-hidden');
    mapFn(node, items[i], i);
    container.appendChild(node);
  }
}

export function setHTML(el, html) {
  if (el) el.innerHTML = html;
}

export function setText(sel, text, root = document) {
  const el = typeof sel === 'string' ? root.querySelector(sel) : sel;
  if (el && text !== undefined && text !== null) el.textContent = String(text);
  return el;
}

export function setAllText(sel, texts, root = document) {
  const nodes = typeof sel === 'string' ? [...root.querySelectorAll(sel)] : sel;
  nodes.forEach((node, i) => {
    if (texts[i] !== undefined && texts[i] !== null) node.textContent = String(texts[i]);
  });
  return nodes;
}

export const DEFAULT_AVATAR = '/images/c1719bdc92ad96730d0479e6e3550de60721c58c.png';

export function setImg(img, url, fallback = '') {
  if (!img) return;
  const src = mediaUrl(url);
  const fb = fallback ? mediaUrl(fallback) || fallback : '';
  if (!src) {
    if (fb && !img.getAttribute('src')) {
      img.onerror = null;
      img.src = fb;
    }
    return;
  }
  if (fb) {
    img.onerror = () => {
      img.onerror = null;
      img.src = fb;
    };
  }
  img.src = src;
  img.removeAttribute('data-fallback');
}

// Account avatar: the uploaded profile photo wins; otherwise every account
// gets a deterministic illustrated avatar derived from its identity.
export function applyUserAvatar(img, account) {
  if (!img) return;
  const key = account ? avatarKey(account) : 'guest';
  const generated = key && key !== 'guest' ? avatarDataUri(key) : DEFAULT_AVATAR;
  const src = mediaUrl(account && account.avatar);
  img.onerror = null;
  if (src) {
    img.onerror = () => {
      img.onerror = null;
      img.src = generated;
    };
    img.src = src;
  } else {
    img.src = generated;
  }
  img.removeAttribute('data-fallback');
}

export function syncUser(account) {
  if (!account || typeof account !== 'object') return;
  const prev = getUser() || {};
  const next = { ...prev };
  for (const key of ['id', 'username', 'email', 'full_name', 'phone', 'telegram', 'avatar', 'referral_code', 'referral_by', 'rank', 'balance', 'balance_deposit', 'balance_hold', 'balance_cashback', 'created_at']) {
    if (account[key] !== undefined) next[key] = account[key];
  }
  setUser(next);
}

export function bal(v) {
  return toNumber(v);
}

// Build a definition-list style HTML snippet safely.
export function h(strings, ...values) {
  return strings.reduce((out, str, i) => {
    if (i === 0) return str;
    const v = values[i - 1];
    return `${out}${v === null || v === undefined ? '' : esc(v)}${str}`;
  }, '');
}
