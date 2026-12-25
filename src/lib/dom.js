// Small DOM utilities shared by page bindings.
export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return '&#39;';
    }
  });
}

export function setText(el, text) {
  if (el && text !== undefined && text !== null) el.textContent = String(text);
}

export function setHTML(el, html) {
  if (el) el.innerHTML = html;
}

export function htmlToEl(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

// Event delegation. Handler receives (event, matchedElement). Returns cleanup.
export function on(root, event, selector, handler, options) {
  const opts = options || {};
  const listener = (e) => {
    if (!(e.target instanceof Element)) return;
    const matched = e.target.closest(selector);
    if (!matched || !root.contains(matched)) return;
    handler(e, matched);
  };
  root.addEventListener(event, listener, opts.capture ? { capture: true } : undefined);
  return () => root.removeEventListener(event, listener, opts.capture ? { capture: true } : undefined);
}

export function onDirect(target, event, handler, options) {
  if (!target) return () => {};
  target.addEventListener(event, handler, options);
  return () => target.removeEventListener(event, handler, options);
}

// Replace a static placeholder element (span/div mock) with a real <input> or
// <textarea> that inherits its classes so the page CSS keeps styling it.
export function replaceWithInput(el, opts = {}) {
  if (!el) return null;
  if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
    if (opts.value !== undefined && opts.value !== null) el.value = String(opts.value);
    return el;
  }
  const multiline = Boolean(opts.multiline);
  const node = document.createElement(multiline ? 'textarea' : 'input');
  if (!multiline) node.type = opts.type || 'text';
  const extraClasses = (opts.keepClasses === false ? '' : el.className || '')
    .split(/\s+/)
    .filter((c) => c && !c.startsWith('sntr-skel') && c !== 'sntr-neutral');
  node.className = ['sntr-inline-input', ...extraClasses].join(' ');
  if (el.id) node.id = el.id;
  if (opts.placeholder !== undefined) node.placeholder = opts.placeholder;
  else if (el.getAttribute('placeholder')) node.placeholder = el.getAttribute('placeholder');
  if (opts.value !== undefined && opts.value !== null) node.value = String(opts.value);
  else if (opts.useTextContent) node.value = (el.textContent || '').trim();
  if (opts.maxLength) node.maxLength = opts.maxLength;
  if (opts.inputMode) node.inputMode = opts.inputMode;
  if (opts.autocomplete) node.autocomplete = opts.autocomplete;
  if (multiline) node.rows = opts.rows || 3;
  for (const [key, value] of Object.entries(opts.attrs || {})) node.setAttribute(key, value);
  for (const key of opts.preserveAttrs || []) {
    const value = el.getAttribute(key);
    if (value !== null) node.setAttribute(key, value);
  }
  const parent = el.parentElement;
  if (parent) parent.replaceChild(node, el);
  return node;
}

// Format digits with Indonesian thousands separators while typing.
export function formatRibuanInput(input, { maxDigits = 12 } = {}) {
  if (!input) return '';
  const handler = () => {
    const digits = input.value.replace(/\D/g, '').slice(0, maxDigits);
    const formatted = digits ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '';
    if (input.value !== formatted) input.value = formatted;
  };
  input.addEventListener('input', handler);
  return () => input.removeEventListener('input', handler);
}

export function digitsValue(input) {
  if (!input) return 0;
  const digits = String(input.value || '').replace(/\D/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

export function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  if (filename) a.download = filename;
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Briefly mark an element as busy to prevent double submissions.
const busySet = new WeakSet();

export async function withBusy(el, fn) {
  if (el && busySet.has(el)) return undefined;
  if (el) {
    busySet.add(el);
    el.classList.add('sntr-busy');
    el.setAttribute('aria-busy', 'true');
  }
  try {
    return await fn();
  } finally {
    if (el) {
      busySet.delete(el);
      el.classList.remove('sntr-busy');
      el.removeAttribute('aria-busy');
    }
  }
}

export function setImage(img, src, { alt } = {}) {
  if (!img) return;
  if (src) {
    img.src = src;
    img.removeAttribute('data-fallback');
  }
  if (alt !== undefined) img.alt = alt;
  img.loading = 'lazy';
}

export function toggleClass(el, cls, on) {
  if (el) el.classList.toggle(cls, Boolean(on));
}

// Hide an element without removing it from the DOM flow layout assumptions.
export function show(el, visible, display = '') {
  if (!el) return;
  if (visible) {
    el.style.removeProperty('display');
    if (display) el.style.display = display;
  } else {
    el.style.display = 'none';
  }
}
