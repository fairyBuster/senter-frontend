import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useFlow } from './FlowContext.jsx';
import { PATH_TO_SLUG } from '../generated/routes.js';
import { BINDINGS, PROTECTED_SLUGS, AUTH_ONLY_SLUGS } from './bindings/index.js';
import { isLoggedIn } from '../lib/session.js';
import { setPageHooks, clearPageHooks } from './pageHooks.js';
import { flowStore } from '../lib/store.js';
import { prepareSkeleton, mountSkeleton } from './skeleton.js';

function waitForPage(slug, signal) {
  const selector = `.page-${slug}`;
  return new Promise((resolve) => {
    const existing = document.querySelector(selector);
    if (existing) {
      resolve(existing);
      return;
    }
    const timer = window.setTimeout(() => {
      observer.disconnect();
      resolve(null);
    }, 5000);
    const observer = new MutationObserver(() => {
      const el = document.querySelector(selector);
      if (el) {
        window.clearTimeout(timer);
        observer.disconnect();
        resolve(el);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    signal.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        observer.disconnect();
        resolve(null);
      },
      { once: true },
    );
  });
}

function guardRedirect(slug, loggedIn) {
  if (PROTECTED_SLUGS.has(slug) && !loggedIn) return '/login';
  if (AUTH_ONLY_SLUGS.has(slug) && loggedIn) return '/beranda';
  return '';
}

/**
 * Mounts once inside <FlowProvider>. Whenever the route changes it waits for
 * the lazy page element to render and runs the matching data binding from
 * src/flow/bindings, while enforcing auth guards.
 */
export default function PageBinder() {
  const location = useLocation();
  const flow = useFlow();
  const flowRef = useRef(flow);
  flowRef.current = flow;

  // Kick back to /login when the API reports an expired session.
  useEffect(() => {
    const handleUnauthorized = () => {
      flowRef.current.closeOverlay();
      flowRef.current.showToast('Sesi berakhir. Silakan masuk kembali.');
      flowRef.current.go('/login');
    };
    window.addEventListener('sntr:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('sntr:unauthorized', handleUnauthorized);
  }, []);

  // Auth guards navigate after mount: on the first load navigate() is not wired
  // up yet while child layout effects run, so a redirect fired from the layout
  // effect below would be dropped. `replace` keeps the blocked URL out of history.
  useEffect(() => {
    const slug = PATH_TO_SLUG[location.pathname];
    if (!slug) return;
    const target = guardRedirect(slug, isLoggedIn());
    if (!target) return;
    if (target === '/login') flowRef.current.showToast('Silakan masuk terlebih dahulu');
    flowRef.current.go(target, { replace: true });
  }, [location.pathname, location.search]);

  // Layout effect: the skeleton snapshot/mount promise resolves in a microtask
  // before the browser paints, so mock page content never flashes on screen.
  useLayoutEffect(() => {
    const pathname = location.pathname;
    const search = location.search;
    const slug = PATH_TO_SLUG[pathname];
    if (!slug) return undefined;

    if (guardRedirect(slug, isLoggedIn())) {
      // The redirect effect above handles navigation; keep dummy markup behind
      // the loading skeleton until the guard takes over.
      const controller = new AbortController();
      let cancelled = false;
      let skel = null;
      waitForPage(slug, controller.signal).then((root) => {
        if (cancelled || !root) return;
        const pre = prepareSkeleton(root, slug);
        skel = mountSkeleton(root, slug, pre);
      });
      return () => {
        cancelled = true;
        controller.abort();
        if (skel && typeof skel.dispose === 'function') {
          try {
            skel.dispose();
          } catch {
            /* ignore skeleton cleanup errors */
          }
        }
      };
    }

    const bind = BINDINGS[slug];
    if (!bind) return undefined;

    const controller = new AbortController();
    const { signal } = controller;
    let cancelled = false;
    let cleanup = null;
    let skel = null;

    const ctx = {
      slug,
      path: pathname,
      search,
      signal,
      openOverlay: (id) => flowRef.current.openOverlay(id),
      closeOverlay: () => flowRef.current.closeOverlay(),
      setOverlay: (id) => flowRef.current.openOverlay(id),
      go: (to, options) => flowRef.current.go(to, options),
      back: (fallback) => flowRef.current.back(fallback),
      showToast: (text) => flowRef.current.showToast(text),
      later: (fn, ms) => flowRef.current.later(fn, ms),
      query: new URLSearchParams(search),
    };

    waitForPage(slug, signal)
      .then((root) => {
        if (cancelled || !root) return;
        // Restore local UI preferences persisted across pages.
        if (flowStore.get('hideBalance')) {
          root.classList.add('balance-hidden');
          const targets = root.querySelectorAll('.balance-container, .wallet-card');
          targets.forEach((t) => t.classList.add('balance-hidden'));
        }
        const pre = prepareSkeleton(root, slug);
        let out;
        try {
          out = bind(root, ctx);
        } finally {
          skel = mountSkeleton(root, slug, pre);
        }
        if (typeof out === 'function') {
          cleanup = out;
        } else if (out && typeof out === 'object') {
          if (typeof out.cleanup === 'function') cleanup = out.cleanup;
          if (out.handlers) setPageHooks(out.handlers);
        }
      })
      .catch((err) => {
        if (!cancelled && err && err.name !== 'AbortError') {
          console.warn(`[PageBinder:${slug}]`, err);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
      clearPageHooks();
      if (typeof cleanup === 'function') {
        try {
          cleanup();
        } catch {
          /* ignore cleanup errors */
        }
      }
      if (skel && typeof skel.dispose === 'function') {
        try {
          skel.dispose();
        } catch {
          /* ignore skeleton cleanup errors */
        }
      }
    };
  }, [location.pathname, location.search]);

  return null;
}
