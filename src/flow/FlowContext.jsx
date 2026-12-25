import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SLUG_TO_PATH } from '../generated/routes.js';
import { OVERLAYS } from '../generated/overlays.js';
import { GLOBAL_RULES, PAGE_RULES, OVERLAY_RULES } from './flows.js';
import { getOverlayId, getPageSlug, matchRule, norm } from './flowUtils.js';
import { runCustomAction } from './actions.js';

const FlowContext = createContext(null);

export function useFlow() {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error('useFlow must be used within FlowProvider');
  return ctx;
}

const KNOWN_OVERLAYS = new Set([...Object.keys(OVERLAYS), ...Object.keys(OVERLAY_RULES), 'popup-login']);
const SUBMIT_SELECTOR =
  'button.btn-submit, button.submit-btn, button.btn-primary, button.confirm-btn, button.primary-btn, button.primary-action-btn';

export function FlowProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [overlay, setOverlayState] = useState(null);
  const [toasts, setToasts] = useState([]);
  const overlayRef = useRef(null);
  const toastSeq = useRef(0);
  const timersRef = useRef(new Set());

  const setOverlay = useCallback((id) => {
    overlayRef.current = id || null;
    setOverlayState(id || null);
  }, []);

  const openOverlay = useCallback((id) => setOverlay(id), [setOverlay]);
  const closeOverlay = useCallback(() => setOverlay(null), [setOverlay]);

  const later = useCallback((fn, ms) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
    return id;
  }, []);

  const go = useCallback(
    (path, options) => {
      if (!path) return;
      overlayRef.current = null;
      setOverlayState(null);
      navigate(path, options);
    },
    [navigate],
  );

  const back = useCallback(
    (fallback) => {
      overlayRef.current = null;
      setOverlayState(null);
      const idx =
        window.history.state && typeof window.history.state.idx === 'number' ? window.history.state.idx : 0;
      if (idx > 0) navigate(-1);
      else navigate(typeof fallback === 'string' && fallback ? fallback : '/');
    },
    [navigate],
  );

  const showToast = useCallback((text) => {
    if (!text) return;
    const id = ++toastSeq.current;
    setToasts((list) => [...list.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  // Close overlays whenever the route changes. Timers that open an overlay after
  // a navigation still work because they fire after the route effect ran.
  useEffect(() => {
    overlayRef.current = null;
    setOverlayState(null);
  }, [location.pathname]);

  // Lock body scroll while an overlay is open.
  useEffect(() => {
    if (!overlay) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [overlay]);

  // Clear pending timers on unmount.
  useEffect(
    () => () => {
      for (const t of timersRef.current) window.clearTimeout(t);
      timersRef.current.clear();
    },
    [],
  );

  const apiRef = useRef({});
  apiRef.current = { openOverlay, closeOverlay, go, back, setOverlay, overlayRef, showToast, later };

  const runRule = useCallback((rule, el) => {
    const api = apiRef.current;
    if (rule.do) runCustomAction(rule.do, rule.arg, el, api);
    if (rule.close) api.closeOverlay();
    if (rule.to) api.go(rule.to);
    if (rule.back !== undefined && rule.back !== false) api.back(rule.back);
    if (rule.overlay) api.openOverlay(rule.overlay);
    if (rule.toast) api.showToast(rule.toast);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const overlayRoot = target.closest('.overlay-page, .popup-login-anim');
      const pageRoot = overlayRoot ? null : target.closest('.page');
      const root = overlayRoot || pageRoot;
      if (!root) return;

      let rules;
      if (overlayRoot) {
        const id = getOverlayId(overlayRoot, KNOWN_OVERLAYS);
        rules = [...(OVERLAY_RULES[id] || []), ...GLOBAL_RULES];
      } else {
        const slug = getPageSlug(pageRoot, SLUG_TO_PATH);
        rules = [...(PAGE_RULES[slug] || []), ...GLOBAL_RULES];
      }

      let node = target;
      while (node && root.contains(node)) {
        const tag = node.tagName.toLowerCase();
        if (tag === 'input' || tag === 'select' || tag === 'textarea' || tag === 'option') return;
        for (const rule of rules) {
          if (matchRule(node, rule, root)) {
            e.preventDefault();
            e.stopPropagation();
            runRule(rule, node);
            return;
          }
        }
        if (node === root) break;
        node = node.parentElement;
      }

      // Unmatched placeholder links must not jump the page to the top.
      const anchor = target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href === null || href === '' || href.startsWith('#')) e.preventDefault();
      }
    };

    let submitBusy = false;
    const handleSubmit = (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement)) return;
      e.preventDefault();
      if (submitBusy) return;
      const btn = form.querySelector('button[type="submit"]') || form.querySelector(SUBMIT_SELECTOR);
      if (!btn) return;
      submitBusy = true;
      try {
        btn.click();
      } finally {
        submitBusy = false;
      }
    };

    const handleKeydown = (e) => {
      if (e.key === 'Escape') {
        if (overlayRef.current) {
          e.preventDefault();
          setOverlay(null);
        }
        return;
      }
      if (e.key !== 'Enter') return;
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      if (t.classList.contains('search-input')) {
        e.preventDefault();
        return;
      }
      const ph = t.getAttribute('placeholder');
      if (t.tagName === 'INPUT' && ph === 'Tulis pesan…') {
        e.preventDefault();
        const scope = t.closest('section, .page') || document;
        const btn = scope.querySelector('.send-btn');
        if (btn) btn.click();
        return;
      }
      if (t.tagName === 'INPUT' && ph === 'Cari istilah') {
        e.preventDefault();
      }
    };

    const handleInput = (e) => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement)) return;
      if (t.getAttribute('placeholder') === 'Cari istilah') {
        const q = norm(t.value);
        document.querySelectorAll('.page-kamus-istilah .glossary-card').forEach((card) => {
          const isMatch = !q || norm(card.textContent).includes(q);
          card.classList.toggle('paket-hidden', !isMatch);
        });
      }
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('submit', handleSubmit);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('input', handleInput);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('submit', handleSubmit);
      document.removeEventListener('keydown', handleKeydown);
      document.removeEventListener('input', handleInput);
    };
  }, [go, runRule, setOverlay]);

  const value = useMemo(
    () => ({ overlay, openOverlay, closeOverlay, go, back, showToast, toasts }),
    [overlay, openOverlay, closeOverlay, go, back, showToast, toasts],
  );

  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}
