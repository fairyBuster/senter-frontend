// HTML -> JSX and CSS scoping helpers for the Figma HTML exports.

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

const ATTR_MAP = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  srcset: 'srcSet',
  inputmode: 'inputMode',
  novalidate: 'noValidate',
  enctype: 'encType',
  accesskey: 'accessKey',
  contenteditable: 'contentEditable',
  crossorigin: 'crossOrigin',
  autoplay: 'autoPlay',
  playsinline: 'playsInline',
  cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing',
  max: 'max',
  min: 'min',
  step: 'step',
  value: 'value',
  checked: 'checked',
  disabled: 'disabled',
  selected: 'selected',
  multiple: 'multiple',
  required: 'required',
  placeholder: 'placeholder',
  name: 'name',
  id: 'id',
  type: 'type',
  alt: 'alt',
  title: 'title',
  href: 'href',
  src: 'src',
  target: 'target',
  rel: 'rel',
  role: 'role',
  scope: 'scope',
  span: 'span',
  cols: 'cols',
  rows: 'rows',
  wrap: 'wrap',
  open: 'open',
  hidden: 'hidden',
  draggable: 'draggable',
  loading: 'loading',
  decoding: 'decoding',
  action: 'action',
  method: 'method',
  lang: 'lang',
  dir: 'dir',
  style: 'style',
};

function fixMojibake(s) {
  return s
    .replace(/Â·/g, '·')
    .replace(/Â©/g, '©')
    .replace(/â€™/g, '\u2019')
    .replace(/â€˜/g, '\u2018')
    .replace(/â€œ/g, '\u201C')
    .replace(/â€\u009d/g, '\u201D')
    .replace(/â€“/g, '\u2013')
    .replace(/â€”/g, '\u2014')
    .replace(/â€¦/g, '\u2026')
    .replace(/â€¢/g, '\u2022')
    .replace(/Â /g, '\u00A0');
}

function styleToObject(styleStr) {
  const decls = [];
  let depth = 0, cur = '';
  for (const ch of styleStr) {
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ';' && depth === 0) {
      if (cur.trim()) decls.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) decls.push(cur.trim());
  const parts = [];
  for (const d of decls) {
    const idx = d.indexOf(':');
    if (idx < 0) continue;
    let prop = d.slice(0, idx).trim();
    let val = d.slice(idx + 1).trim();
    if (!prop || !val) continue;
    let key;
    if (prop.startsWith('--')) {
      key = `'${prop}'`;
    } else {
      prop = prop.replace(/^-(webkit|moz|ms|o)-/, (m, p) => p[0].toUpperCase() + p.slice(1) + '-');
      key = prop.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
      if (/^(Webkit|Moz|ms|O)/.test(key)) key = key[0].toUpperCase() + key.slice(1);
    }
    const safeVal = val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    parts.push(`${key}: '${safeVal}'`);
  }
  return `{ ${parts.join(', ')} }`;
}

function parseAttrs(attrStr) {
  const attrs = [];
  const re = /\s*([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(attrStr))) {
    const name = m[1];
    const val = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : null;
    attrs.push([name, val]);
  }
  return attrs;
}

function attrToJsx(name, val) {
  const lower = name.toLowerCase();
  let jsxName;
  if (lower.startsWith('data-') || lower.startsWith('aria-')) jsxName = lower;
  else if (ATTR_MAP[lower]) jsxName = ATTR_MAP[lower];
  else if (/^[a-z]+$/.test(name)) jsxName = name;
  else jsxName = name.replace(/-([a-z])/g, (m, c) => c.toUpperCase());

  if (val === null) return jsxName; // boolean shorthand

  let v = fixMojibake(val);
  if (lower === 'src' || lower === 'href' || lower === 'poster') {
    v = v.replace(/(^|\/)images\//g, '$1/images/');
    v = v.replace(/^images\//, '/images/');
  }
  if (lower === 'style') return `style={${styleToObject(v)}}`;
  // attribute string: escape quotes
  const esc = v.replace(/"/g, '&quot;');
  return `${jsxName}="${esc}"`;
}

function escapeText(text) {
  let t = fixMojibake(text);
  // JSX text: { } are special and must be escaped; < would break parsing
  t = t.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;').replace(/</g, '&lt;');
  return t;
}

export function htmlToJsx(html) {
  let i = 0;
  let out = '';
  const s = html.replace(/\r\n/g, '\n');
  while (i < s.length) {
    const lt = s.indexOf('<', i);
    if (lt === -1) { out += escapeText(s.slice(i)); break; }
    if (lt > i) {
      out += escapeText(s.slice(i, lt));
      i = lt;
    }
    // comment
    if (s.startsWith('<!--', i)) {
      const end = s.indexOf('-->', i + 4);
      const content = end === -1 ? '' : s.slice(i + 4, end).replace(/\*\//g, '');
      out += `{/* ${fixMojibake(content).trim()} */}`;
      i = end === -1 ? s.length : end + 3;
      continue;
    }
    // closing tag
    if (s.startsWith('</', i)) {
      const gt = s.indexOf('>', i);
      const name = s.slice(i + 2, gt).trim();
      out += `</${name}>`;
      i = gt + 1;
      continue;
    }
    // doctype or similar
    if (s.startsWith('<!', i)) {
      const gt = s.indexOf('>', i);
      i = gt === -1 ? s.length : gt + 1;
      continue;
    }
    // start tag: find closing '>' respecting quotes
    let j = i + 1;
    let quote = null;
    while (j < s.length) {
      const ch = s[j];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '>') break;
      j++;
    }
    const raw = s.slice(i + 1, j);
    i = j + 1;
    const mName = raw.match(/^([a-zA-Z][a-zA-Z0-9-]*)/);
    if (!mName) { out += escapeText('<' + raw + '>'); continue; }
    const tag = mName[1];
    const rest = raw.slice(tag.length);
    const selfClosing = /\/\s*$/.test(rest);
    const attrsStr = selfClosing ? rest.replace(/\/\s*$/, '') : rest;
    const attrs = parseAttrs(attrsStr);
    const attrOut = attrs.map(([n, v]) => ' ' + attrToJsx(n, v)).join('');
    const lower = tag.toLowerCase();
    if (selfClosing || VOID_TAGS.has(lower)) {
      out += `<${tag}${attrOut} />`;
    } else {
      out += `<${tag}${attrOut}>`;
    }
  }
  // collapse excessive blank lines a bit but keep text meaningful
  return out.trim();
}

// ---------------- CSS scoping ----------------

function splitSelectors(sel) {
  const parts = [];
  let depth = 0, cur = '';
  for (const ch of sel) {
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  return parts;
}

function scopeSelector(sel, root) {
  sel = sel.trim();
  if (!sel) return sel;
  // :root becomes the page wrapper itself
  if (sel === ':root') return root;
  // already scoped?
  if (sel.startsWith(root)) return sel;
  let s = sel;
  // replace html/body root tokens
  s = s.replace(/^html(?![\w-])/, root).replace(/^body(?![\w-])/, root);
  if (s.startsWith(root)) {
    // e.g. "html body .x" leftovers -> normalize double root
    s = s.replace(new RegExp('^' + escapeReg(root) + '\\s+(html|body)(?![\\w-])'), root);
  } else {
    s = root + ' ' + s;
  }
  return s;
}

function escapeReg(x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

export function scopeCss(css, root) {
  let out = '';
  let i = 0;
  const n = css.length;
  while (i < n) {
    // skip whitespace/comment
    if (css[i] === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      const chunk = end === -1 ? css.slice(i) : css.slice(i, end + 2);
      out += chunk;
      i = end === -1 ? n : end + 2;
      continue;
    }
    if (/\s/.test(css[i])) { out += css[i]; i++; continue; }
    // read prelude until '{' or ';'
    let j = i;
    while (j < n && css[j] !== '{' && css[j] !== ';') j++;
    if (j >= n) { out += css.slice(i); break; }
    const prelude = css.slice(i, j).trim();
    if (css[j] === ';') { out += css.slice(i, j + 1); i = j + 1; continue; }
    // find matching close brace
    let depth = 1, k = j + 1;
    while (k < n && depth > 0) {
      if (css[k] === '{') depth++;
      else if (css[k] === '}') depth--;
      k++;
    }
    const blockInner = css.slice(j + 1, k - 1);
    if (prelude.startsWith('@')) {
      if (/^@(keyframes|-\w+-keyframes|font-face|page|import|charset)/i.test(prelude)) {
        out += `${prelude}{${blockInner}}`;
      } else {
        // nested (@media, @supports, @layer)
        out += `${prelude}{${scopeCss(blockInner, root)}}`;
      }
    } else {
      const scoped = splitSelectors(prelude).map(x => scopeSelector(x, root)).join(', ');
      out += `${scoped}{${blockInner}}`;
    }
    i = k;
  }
  return out;
}
