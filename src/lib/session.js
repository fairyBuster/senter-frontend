// Auth session persisted in localStorage. React pages subscribe to the
// 'sntr:session' window event to reflect login/logout without prop drilling.
const ACCESS_KEY = 'sntr.access';
const REFRESH_KEY = 'sntr.refresh';
const USER_KEY = 'sntr.user';

function read(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    if (value === null || value === undefined || value === '') window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

function emit() {
  try {
    window.dispatchEvent(new CustomEvent('sntr:session'));
  } catch {
    /* no window */
  }
}

export function getAccess() {
  return read(ACCESS_KEY) || '';
}

export function getRefresh() {
  return read(REFRESH_KEY) || '';
}

export function getUser() {
  const raw = read(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  return Boolean(getAccess());
}

export function updateSession(partial = {}) {
  if ('access' in partial) write(ACCESS_KEY, partial.access);
  if ('refresh' in partial) write(REFRESH_KEY, partial.refresh);
  if ('user' in partial) write(USER_KEY, partial.user ? JSON.stringify(partial.user) : null);
  emit();
}

export function setSession({ access, refresh, user } = {}) {
  updateSession({ access, refresh, user });
}

export function setUser(user) {
  updateSession({ user });
}

export function clearSession() {
  write(ACCESS_KEY, null);
  write(REFRESH_KEY, null);
  write(USER_KEY, null);
  emit();
}

export function onSessionChange(fn) {
  window.addEventListener('sntr:session', fn);
  return () => window.removeEventListener('sntr:session', fn);
}
