import { lazy } from 'react';

// Route chunks are fetched on demand. In dev the Vite server can restart or
// re-optimize deps while a tab is open, and the chunk request then hangs or
// rejects — which would leave <Suspense fallback={<PageLoadingOverlay />}>
// on screen forever. Reload the tab once to fetch fresh chunks; if the import
// still fails after that, the error boundary shows a retry screen.
const RELOAD_KEY = 'sntr.chunkReload';
const IMPORT_TIMEOUT = 10000;

function withTimeout(promise, ms) {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Page import timed out')), ms);
  });
  return Promise.race([promise, timeout]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

function claimAutoReload() {
  try {
    if (window.sessionStorage.getItem(RELOAD_KEY) === '1') return false;
    window.sessionStorage.setItem(RELOAD_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

function clearAutoReload() {
  try {
    window.sessionStorage.removeItem(RELOAD_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function lazyPage(factory) {
  return lazy(async () => {
    try {
      const mod = await withTimeout(factory(), IMPORT_TIMEOUT);
      clearAutoReload();
      return mod;
    } catch (err) {
      if (claimAutoReload()) {
        window.location.reload();
        return new Promise(() => {});
      }
      throw err;
    }
  });
}
