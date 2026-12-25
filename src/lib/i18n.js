// Lightweight UI translation layer for the profile pages. The language picked
// on the Bahasa page maps the Indonesian source copy to the target language at
// the DOM level, so the Figma markup and the click-flow rules stay untouched.
// The Indonesian original of every translated node is remembered (WeakMap) so
// text-based flow rules and bindings keep matching after translation.
import { flowStore } from './store.js';
import en from './i18n/en.js';
import ms from './i18n/ms.js';
import vi from './i18n/vi.js';
import fil from './i18n/fil.js';

export const DEFAULT_LANGUAGE = 'Bahasa Indonesia';
export const LANGUAGES = ['Bahasa Indonesia', 'English', 'Bahasa Melayu', 'Tiếng Việt', 'Filipino'];
export const LANGUAGE_LABEL = {
  'Bahasa Indonesia': 'Indonesia',
  English: 'Inggris',
  'Bahasa Melayu': 'Melayu',
  'Tiếng Việt': 'Vietnam',
  Filipino: 'Filipina',
};
export const LANGUAGE_EVENT = 'sntr:language';

const DICTIONARIES = { English: en, 'Bahasa Melayu': ms, 'Tiếng Việt': vi, Filipino: fil };

// Pages whose copy is translated. Other pages keep their original copy.
const SCOPED_PAGES = new Set([
  'page-bahasa',
  'page-profil',
  'page-data-pribadi',
  'page-keamanan',
  'page-ubah-foto-profil',
  'page-notif-data-tersimpan',
  'page-notif-hapus-akun',
]);

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);
const SKIP_SELECTOR = '.lang-name, .notranslate, [data-no-i18n], [contenteditable="true"]';
const ATTRS = ['placeholder', 'title'];

// Text node -> { original, translated } for nodes we replaced.
const records = new WeakMap();
// Element -> { [attr]: { original, translated } } for translated attributes.
const attrRecords = new WeakMap();

function normalize(s) {
  return String(s === null || s === undefined ? '' : s).replace(/\s+/g, ' ').trim();
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function compilePattern(key) {
  const names = [];
  let source = '';
  let last = 0;
  let literal = 0;
  const rx = /\{(\w+)\}/g;
  let m;
  while ((m = rx.exec(key))) {
    const lit = key.slice(last, m.index);
    literal += lit.length;
    source += `${escapeRe(lit)}(.+?)`;
    names.push(m[1]);
    last = m.index + m[0].length;
  }
  const tail = key.slice(last);
  literal += tail.length;
  source += escapeRe(tail);
  return { re: new RegExp(`^${source}$`, 'i'), names, literal };
}

function compileDictionary(map) {
  const exact = Object.create(null);
  const patterns = [];
  for (const [rawKey, value] of Object.entries(map || {})) {
    if (typeof value !== 'string') continue;
    const key = normalize(rawKey);
    if (!key) continue;
    if (/\{\w+\}/.test(key)) {
      const p = compilePattern(key);
      p.tpl = value;
      patterns.push(p);
    } else {
      exact[key.toLowerCase()] = value;
    }
  }
  patterns.sort((a, b) => b.literal - a.literal);
  return { exact, patterns };
}

const COMPILED = {};
for (const lang of Object.keys(DICTIONARIES)) COMPILED[lang] = compileDictionary(DICTIONARIES[lang]);

function lookup(dict, key) {
  if (!dict) return null;
  const lower = key.toLowerCase();
  if (lower in dict.exact) return dict.exact[lower];
  for (const p of dict.patterns) {
    const m = p.re.exec(key);
    if (!m) continue;
    return p.tpl.replace(/\{(\w+)\}/g, (_, name) => {
      const idx = p.names.indexOf(name);
      if (idx < 0) return '';
      const cap = m[idx + 1] || '';
      const nested = lookup(dict, normalize(cap));
      return nested === null ? cap : nested;
    });
  }
  return null;
}

export function getLanguage() {
  const stored = flowStore.get('language');
  return LANGUAGES.includes(stored) ? stored : DEFAULT_LANGUAGE;
}

export function setLanguage(name) {
  if (!LANGUAGES.includes(name)) return false;
  flowStore.set('language', name);
  try {
    window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: name }));
  } catch {
    /* ignore */
  }
  return true;
}

// Translate a plain string (toasts, etc.). Unknown strings pass through as-is.
export function tr(text) {
  if (text === null || text === undefined) return text;
  const raw = String(text);
  const dict = COMPILED[getLanguage()];
  if (!dict) return raw;
  const key = normalize(raw);
  if (!key) return raw;
  const out = lookup(dict, key);
  return out === null ? raw : out;
}

function inScope(el) {
  if (!el || !el.tagName) return false;
  if (SKIP_TAGS.has(el.tagName)) return false;
  if (el.isContentEditable) return false;
  if (el.closest && el.closest(SKIP_SELECTOR)) return false;
  const page = el.closest ? el.closest('.page') : null;
  if (!page) return false;
  if (page.classList.contains('overlay-logout')) return true;
  for (const c of page.classList) {
    if (SCOPED_PAGES.has(c)) return true;
  }
  return false;
}

function translateTextNode(node) {
  const value = node.nodeValue;
  if (!value) return;
  const rec = records.get(node);
  let base = value;
  if (rec && value === rec.translated) base = rec.original;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(base);
  const lead = m[1];
  const core = m[2];
  const trail = m[3];
  if (!core) return;
  const dict = COMPILED[getLanguage()];
  const out = dict ? lookup(dict, normalize(core)) : null;
  const next = out === null ? base : lead + out + trail;
  if (next === value) {
    if (next === base) {
      if (rec) records.delete(node);
    } else if (!rec || rec.original !== base || rec.translated !== next) {
      records.set(node, { original: base, translated: next });
    }
    return;
  }
  if (next === base) {
    if (rec) records.delete(node);
  } else {
    records.set(node, { original: base, translated: next });
  }
  node.nodeValue = next;
}

function translateAttr(el, attr) {
  const value = el.getAttribute(attr);
  if (value === null || !value.trim()) return;
  const map = attrRecords.get(el) || {};
  const rec = map[attr];
  let base = value;
  if (rec && value === rec.translated) base = rec.original;
  const dict = COMPILED[getLanguage()];
  const key = normalize(base);
  const out = dict && key ? lookup(dict, key) : null;
  const next = out === null ? base : out;
  if (next === value) {
    if (next === base) {
      if (rec) {
        delete map[attr];
        attrRecords.set(el, map);
      }
    } else if (!rec || rec.original !== base || rec.translated !== next) {
      map[attr] = { original: base, translated: next };
      attrRecords.set(el, map);
    }
    return;
  }
  if (next === base) {
    if (rec) {
      delete map[attr];
      attrRecords.set(el, map);
    }
  } else {
    map[attr] = { original: base, translated: next };
    attrRecords.set(el, map);
  }
  el.setAttribute(attr, next);
}

// Translate every text node / placeholder / title inside the scoped pages.
// Calling it repeatedly is safe; nodes that no longer have a translation are
// restored to their Indonesian original when switching back to the default.
export function applyTranslations(root = document.body) {
  if (!root) return;
  const textRoot = root.nodeType === 3 ? root.parentNode : root;
  if (!textRoot) return;
  const walker = document.createTreeWalker(textRoot, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);
  for (const node of nodes) {
    const parent = node.parentElement;
    if (!parent || !inScope(parent)) continue;
    translateTextNode(node);
  }
  if (root.querySelectorAll) {
    root.querySelectorAll('[placeholder], [title]').forEach((el) => {
      if (!inScope(el)) return;
      for (const attr of ATTRS) {
        if (el.hasAttribute(attr)) translateAttr(el, attr);
      }
    });
  }
}

// Watch the document for new / updated copy (page mounts, bindings, overlays)
// and for language changes, then re-apply translations in a microtask.
export function observeTranslations(root = document.body) {
  if (!root) return () => {};
  let scheduled = false;
  const run = () => {
    scheduled = false;
    applyTranslations(root);
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    Promise.resolve().then(run);
  };
  const observer = new MutationObserver(() => schedule());
  observer.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });
  const onLanguage = () => schedule();
  window.addEventListener(LANGUAGE_EVENT, onLanguage);
  schedule();
  return () => {
    observer.disconnect();
    window.removeEventListener(LANGUAGE_EVENT, onLanguage);
  };
}

// Reconstruct the Indonesian source of an element (translated nodes fall back
// to their recorded original), so rules and bindings can keep matching copy.
export function sourceText(el) {
  if (!el) return '';
  if (el.nodeType === 3) {
    const rec = records.get(el);
    return rec ? rec.original : el.nodeValue || '';
  }
  if (!el.nodeType) return '';
  let out = '';
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const rec = records.get(n);
    out += rec ? rec.original : n.nodeValue || '';
  }
  return out;
}
