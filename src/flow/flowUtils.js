// Rule matching helpers for the click-flow engine.
import { sourceText } from '../lib/i18n.js';

export function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

// Supports: *contains*, *endsWith, startsWith*, exact (all case-insensitive).
export function textMatches(actual, pat) {
  const a = norm(actual);
  const p = norm(pat);
  if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return a.includes(p.slice(1, -1));
  if (p.startsWith('*')) return a.endsWith(p.slice(1));
  if (p.endsWith('*')) return a.startsWith(p.slice(0, -1));
  return a === p;
}

function hasClassAll(el, cls) {
  return cls
    .split(/\s+/)
    .filter(Boolean)
    .every((c) => el.classList.contains(c));
}

function hasClassAny(el, cls) {
  return cls
    .split(/\s+/)
    .filter(Boolean)
    .some((c) => el.classList.contains(c));
}

function isPlainTextRule(rule) {
  return !rule.tag && !rule.cls && !rule.id && !rule.sel && !rule.alt && !rule.href;
}

export function matchRule(el, rule, root) {
  const tag = el.tagName.toLowerCase();
  if (rule.tag && tag !== rule.tag.toLowerCase()) return false;
  if (rule.cls && !hasClassAll(el, rule.cls)) return false;
  if (rule.notCls && hasClassAny(el, rule.notCls)) return false;
  if (rule.id && el.id !== rule.id) return false;

  if (rule.alt) {
    const alt = el.getAttribute('alt') || '';
    if (!textMatches(alt, rule.alt)) return false;
  }

  if (rule.sel) {
    try {
      if (!el.matches(rule.sel)) return false;
    } catch {
      return false;
    }
  }

  if (rule.has) {
    try {
      if (!el.querySelector(rule.has)) return false;
    } catch {
      return false;
    }
  }

  if (rule.href) {
    const href = el.getAttribute('href');
    if (href === null) return false;
    if (rule.href.endsWith('*')) {
      const prefix = rule.href.slice(0, -1);
      if (!href.startsWith(prefix)) return false;
      // '#' pattern must not swallow the bare '#' placeholder links
      if (prefix === '#' && href.length <= 1) return false;
    } else if (href !== rule.href) return false;
  }

  if (rule.text) {
    if (isPlainTextRule(rule) && !['a', 'button', 'label'].includes(tag)) return false;
    if (!textMatches(sourceText(el), rule.text)) return false;
  }

  if (rule.nth) {
    if (!rule.sel) return false;
    let list;
    try {
      list = [...root.querySelectorAll(rule.sel)];
    } catch {
      return false;
    }
    if (list[rule.nth - 1] !== el) return false;
  }

  return true;
}

export function getPageSlug(root, slugToPath) {
  if (!root) return null;
  for (const c of root.classList) {
    if (c.startsWith('page-')) {
      const slug = c.slice(5);
      if (slug in slugToPath) return slug;
    }
  }
  return null;
}

export function getOverlayId(root, knownIds) {
  if (!root) return null;
  if (root.classList.contains('popup-login-anim')) return 'popup-login';
  for (const c of root.classList) {
    if (c.startsWith('overlay-')) {
      const id = c.slice(8);
      if (knownIds.has(id)) return id;
    }
  }
  return null;
}
