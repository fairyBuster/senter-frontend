// check-flows.mjs — verifikasi peta alur (flows.js) terhadap inventaris elemen Figma.
// - Semua target `to`, `back`, `overlay` harus route/overlay yang valid.
// - Semua link/button/clickable di inventory harus tertangkap minimal satu rule
//   (PAGE_RULES[slug] atau GLOBAL_RULES; OVERLAY_RULES[id] atau GLOBAL_RULES).
// Hasil ditulis ke tools/flows-report.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GLOBAL_RULES, PAGE_RULES, OVERLAY_RULES } from '../src/flow/flows.js';
import { SLUG_TO_PATH } from '../src/generated/routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const inventory = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'inventory.json'), 'utf8'));

const ACTIONS = new Set([
  'scroll-hash', 'scroll-to', 'pick', 'pick-language', 'pick-bank', 'toggle-password', 'toggle-check',
  'toggle-checkbox', 'hide-balance', 'close-card', 'toggle-faq', 'toggle-switch', 'toggle-favorite',
  'noop', 'fake-select', 'copy', 'login-submit', 'register-submit', 'login-success', 'verify-slide',
  'refresh-captcha', 'share', 'save-image', 'save-card', 'send-chat', 'forgot-password', 'logout', 'absen-claim',
  'calendar-nav', 'mission-claim', 'spin-roulette', 'spin-again', 'purchase-confirm', 'deposit-continue',
  'deposit-initiate', 'deposit-check', 'withdraw-submit', 'bank-save', 'select-bank-account',
  'bank-picker-toggle', 'profile-save', 'password-change', 'review-submit', 'apply-submit',
  'newsletter-submit', 'webinar-submit', 'webinar-pick', 'hubungi-submit', 'laporkan-submit',
  'authenticator-verify', 'open-job', 'job-picker',
]);

const VALID_PATHS = new Set([...Object.values(SLUG_TO_PATH), '/']);
const VALID_OVERLAYS = new Set([...Object.keys(inventory.overlays), 'popup-login']);
const KNOWN_SLUGS = new Set(Object.keys(inventory.pages));

const problems = [];
const warnings = [];

// ---------------------------------------------------------------------------
// 1. Validasi target & aksi pada rules
// ---------------------------------------------------------------------------
function validateRules(label, rules) {
  if (!Array.isArray(rules)) {
    problems.push(`${label}: rules bukan array`);
    return;
  }
  rules.forEach((rule, i) => {
    const at = `${label}[${i}]`;
    if (!rule || typeof rule !== 'object') {
      problems.push(`${at}: rule tidak valid`);
      return;
    }
    if (!rule.to && rule.to !== undefined) problems.push(`${at}: "to" kosong`);
    if (rule.to && !VALID_PATHS.has(rule.to.split(/[?#]/)[0])) problems.push(`${at}: to="${rule.to}" tidak ada di routes`);
    if (typeof rule.back === 'string' && !VALID_PATHS.has(rule.back)) {
      problems.push(`${at}: back="${rule.back}" tidak ada di routes`);
    }
    if (rule.overlay && !VALID_OVERLAYS.has(rule.overlay)) {
      problems.push(`${at}: overlay="${rule.overlay}" tidak dikenal`);
    }
    if (rule.do && !ACTIONS.has(rule.do)) problems.push(`${at}: do="${rule.do}" tidak dikenal`);
    if (!rule.to && !rule.back && !rule.overlay && !rule.do && !rule.close && !rule.toast) {
      warnings.push(`${at}: rule tanpa aksi (${JSON.stringify(rule).slice(0, 100)})`);
    }
  });
}

validateRules('GLOBAL_RULES', GLOBAL_RULES);
for (const [slug, rules] of Object.entries(PAGE_RULES)) {
  if (!KNOWN_SLUGS.has(slug)) problems.push(`PAGE_RULES.${slug}: slug tidak ada di inventory`);
  validateRules(`PAGE_RULES.${slug}`, rules);
}
for (const [id, rules] of Object.entries(OVERLAY_RULES)) {
  if (!VALID_OVERLAYS.has(id)) problems.push(`OVERLAY_RULES.${id}: overlay tidak dikenal`);
  validateRules(`OVERLAY_RULES.${id}`, rules);
}
for (const slug of KNOWN_SLUGS) {
  if (!(slug in PAGE_RULES)) problems.push(`PAGE_RULES.${slug}: belum punya entry`);
}

// ---------------------------------------------------------------------------
// 2. Matcher longgar (meniru flowUtils.matchRule tanpa DOM)
// ---------------------------------------------------------------------------
function norm(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function textMatches(actual, pat) {
  const a = norm(actual);
  const p = norm(pat);
  if (!p) return false;
  if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return a.includes(p.slice(1, -1));
  if (p.length > 1 && p.startsWith('*')) return a.endsWith(p.slice(1));
  if (p.length > 1 && p.endsWith('*')) return a.startsWith(p.slice(0, -1));
  return a === p;
}

function clsTokens(cls) {
  return String(cls || '').split(/\s+/).filter(Boolean);
}

function looseMatch(e, rule) {
  const tokens = clsTokens(e.cls);
  if (rule.tag && rule.tag !== e.tag) return false;
  if (rule.id && rule.id !== e.id) return false;
  if (rule.cls) {
    const need = clsTokens(rule.cls);
    if (!need.every((t) => tokens.includes(t))) return false;
  }
  if (rule.notCls) {
    const no = clsTokens(rule.notCls);
    if (no.some((t) => tokens.includes(t))) return false;
  }
  if (rule.sel) {
    // Hanya dukung selector sederhana: ".kelas", "tag.kelas", "[alt=\"...\"]"
    const sel = rule.sel.trim();
    const altMatch = sel.match(/\[alt=["']?([^"'\]]+)["']?\]/);
    if (altMatch) {
      const alt = (e.text || '').match(/\[alt:([^\]]+)\]/);
      if (!alt || norm(alt[1]) !== norm(altMatch[1])) return false;
    } else {
      const m = sel.match(/^([a-z0-9]*)((?:\.[A-Za-z0-9_-]+)+)$/);
      if (!m) return false; // selector kompleks -> dianggap tidak cocok (dilaporkan)
      const [, tag, clsPart] = m;
      if (tag && tag !== e.tag) return false;
      const need = clsPart.split('.').filter(Boolean);
      if (!need.every((t) => tokens.includes(t))) return false;
    }
  }
  if (rule.alt) {
    const alt = (e.text || '').match(/\[alt:([^\]]+)\]/);
    if (!alt || norm(alt[1]) !== norm(rule.alt)) return false;
  }
  if (rule.href !== undefined) {
    const href = e.href || '';
    if (rule.href.endsWith('*')) {
      const prefix = rule.href.slice(0, -1);
      if (prefix === '#') {
        if (!href.startsWith('#') || href.length <= 1) return false;
      } else if (!href.startsWith(prefix)) return false;
    } else if (href !== rule.href) return false;
  }
  if (rule.text !== undefined && !isJunkText(e)) {
    if (!textMatches(e.text, rule.text)) return false;
  }
  // rule.has & rule.nth: tidak bisa diverifikasi tanpa DOM -> longgar (dianggap cocok)
  return true;
}

// Inventory clickable kadang menyimpan markup mentah (class="...") alih-alih teks.
// Untuk elemen seperti itu, rule.text tidak bisa diverifikasi di sini (dicek saat runtime).
function isJunkText(e) {
  return /^(class|id|style)\s*=/.test((e.text || '').trim());
}

// ---------------------------------------------------------------------------
// 2b. Pohon JSX hasil generate — untuk cek ancestor (klik di-bubble ke parent)
// ---------------------------------------------------------------------------
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function parseJsxAttrs(attrStr) {
  const out = {};
  const re = /(className|class|id|alt)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\})/g;
  let m;
  while ((m = re.exec(attrStr))) {
    const key = m[1] === 'class' ? 'className' : m[1];
    out[key] = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4];
  }
  return out;
}

function parseJsxTree(src) {
  // Mulai dari JSX root di dalam komponen (`return (` ...) agar body fungsi tidak dianggap ekspresi.
  const retIdx = src.indexOf('return (');
  if (retIdx !== -1) src = src.slice(retIdx + 'return ('.length);
  const nodes = [];
  const stack = [];
  const n = src.length;
  let i = 0;
  let textBuf = '';
  const flushText = () => {
    if (textBuf.trim() && stack.length) stack[stack.length - 1].ownText += ' ' + textBuf;
    textBuf = '';
  };
  while (i < n) {
    const ch = src[i];
    if (ch === '{') {
      flushText();
      let depth = 1;
      i++;
      while (i < n && depth > 0) {
        const c = src[i];
        if (c === "'" || c === '"' || c === '`') {
          i++;
          while (i < n && src[i] !== c) { if (src[i] === '\\') i++; i++; }
          i++;
          continue;
        }
        if (c === '{') depth++;
        else if (c === '}') depth--;
        i++;
      }
      continue;
    }
    if (ch === '<') {
      if (src.startsWith('<!--', i)) {
        const end = src.indexOf('-->', i + 4);
        i = end === -1 ? n : end + 3;
        continue;
      }
      if (src[i + 1] === '/') {
        flushText();
        const gt = src.indexOf('>', i);
        const name = src.slice(i + 2, gt === -1 ? n : gt).trim();
        for (let k = stack.length - 1; k >= 0; k--) {
          if (stack[k].tag === name) { stack.length = k; break; }
        }
        i = gt === -1 ? n : gt + 1;
        continue;
      }
      if (/[A-Za-z]/.test(src[i + 1] || '')) {
        flushText();
        let j = i + 1;
        let q = null;
        let bd = 0;
        while (j < n) {
          const c = src[j];
          if (q) { if (c === q) q = null; }
          else if (c === '"' || c === "'" || c === '`') q = c;
          else if (c === '{') bd++;
          else if (c === '}') bd = Math.max(0, bd - 1);
          else if (c === '>' && bd === 0) break;
          j++;
        }
        const raw = src.slice(i + 1, j);
        i = j + 1;
        const mName = raw.match(/^([A-Za-z][A-Za-z0-9-]*)/);
        if (!mName) continue;
        const tag = mName[1];
        const rest = raw.slice(tag.length);
        const selfClose = /\/\s*$/.test(rest);
        const attrs = parseJsxAttrs(rest.replace(/\/\s*$/, ''));
        const parent = stack[stack.length - 1] || null;
        const node = { tag, cls: attrs.className || '', id: attrs.id || '', alt: attrs.alt || '', parent, ownText: '', text: '', children: [] };
        if (parent) parent.children.push(node);
        nodes.push(node);
        if (!(selfClose || VOID_TAGS.has(tag.toLowerCase()) || /^[A-Z]/.test(tag))) stack.push(node);
        continue;
      }
    }
    textBuf += ch;
    i++;
  }
  const computeText = (node) => {
    let t = node.ownText || '';
    for (const c of node.children) t += ' ' + computeText(c);
    node.text = t.replace(/\s+/g, ' ').trim();
    return node.text;
  };
  for (const node of nodes) if (!node.parent) computeText(node);
  return nodes;
}

function sameClassSet(a, b) {
  return clsTokens(a).sort().join(' ') === clsTokens(b).sort().join(' ');
}

function mapElementsToNodes(elements, nodes) {
  const used = new Set();
  const map = new Map();
  let cursor = 0;
  for (const e of elements) {
    const ok = (node) => node.tag.toLowerCase() === e.tag && sameClassSet(node.cls, e.cls) && (!e.id || node.id === e.id);
    let found = -1;
    for (let k = cursor; k < nodes.length; k++) {
      if (!used.has(k) && ok(nodes[k])) { found = k; break; }
    }
    if (found === -1) {
      for (let k = 0; k < cursor; k++) {
        if (!used.has(k) && ok(nodes[k])) { found = k; break; }
      }
    }
    if (found !== -1) {
      used.add(found);
      map.set(e, nodes[found]);
      cursor = found + 1;
    }
  }
  return map;
}

function loadTree(file) {
  try {
    return parseJsxTree(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function describe(e) {
  return `${e.kind} <${e.tag}${e.cls ? '.' + clsTokens(e.cls).join('.') : ''}${e.id ? '#' + e.id : ''}> "${(e.text || '').replace(/\s+/g, ' ').slice(0, 60)}"${e.href ? ' href=' + e.href : ''}${e.placeholder ? ' ph=' + e.placeholder : ''}`;
}

function coverage(label, elements, rules, tree) {
  const actionable = elements.filter((e) => e.kind !== 'field');
  const map = tree ? mapElementsToNodes(actionable, tree) : new Map();
  const covered = new Set();
  for (const e of actionable) {
    if (rules.some((r) => looseMatch(e, r))) { covered.add(e); continue; }
    // Link dengan href http eksternal atau mailto/tel tidak perlu rule.
    if (e.tag === 'a' && /^(https?:|mailto:|tel:)/i.test(e.href || '')) { covered.add(e); continue; }
    // Elemen anak: klik di-bubble naik ke ancestor; cek apakah ada ancestor yang cocok rule.
    const node = map.get(e);
    if (node) {
      let p = node.parent;
      while (p) {
        const asEl = { tag: p.tag.toLowerCase(), cls: p.cls, id: p.id, text: p.text };
        if (rules.some((r) => looseMatch(asEl, r))) { covered.add(e); break; }
        p = p.parent;
      }
    }
  }
  // Kontainer ber-junk-text (mis. .checkbox-group, .toggle-group, .dropdown-list)
  // dianggap tertangani bila ada elemen anak di dalamnya yang tertangani.
  const isDescendant = (node, anc) => {
    let p = node.parent;
    while (p) { if (p === anc) return true; p = p.parent; }
    return false;
  };
  for (const e of actionable) {
    if (covered.has(e) || !isJunkText(e)) continue;
    const node = map.get(e);
    if (!node) continue;
    const hasCoveredChild = actionable.some((o) => o !== e && covered.has(o) && map.get(o) && isDescendant(map.get(o), node));
    if (hasCoveredChild) covered.add(e);
  }
  return actionable.filter((e) => !covered.has(e));
}

// ---------------------------------------------------------------------------
// 3. Cek coverage per halaman & overlay
// ---------------------------------------------------------------------------
const report = [];
let totalMissed = 0;
const pageStats = [];

for (const [slug, page] of Object.entries(inventory.pages)) {
  const rules = [...(PAGE_RULES[slug] || []), ...GLOBAL_RULES];
  const tree = loadTree(path.join(ROOT, 'src', 'pages', page.group || '', `${page.comp}.jsx`));
  const missed = coverage(slug, page.elements, rules, tree);
  const actionable = page.elements.filter((e) => e.kind !== 'field').length;
  pageStats.push({ slug, total: actionable, missed: missed.length });
  if (missed.length) {
    totalMissed += missed.length;
    report.push(`\n[PAGE ${slug}] ${missed.length}/${actionable} elemen belum terpetakan:`);
    for (const e of missed) report.push(`  - ${describe(e)}`);
  }
}

for (const [id, ov] of Object.entries(inventory.overlays)) {
  const rules = [...(OVERLAY_RULES[id] || []), ...GLOBAL_RULES];
  const tree = loadTree(path.join(ROOT, 'src', 'components', 'overlays', `${ov.comp}.jsx`));
  const missed = coverage(id, ov.elements, rules, tree);
  if (missed.length) {
    totalMissed += missed.length;
    report.push(`\n[OVERLAY ${id}] ${missed.length} elemen belum terpetakan:`);
    for (const e of missed) report.push(`  - ${describe(e)}`);
  }
}

const header = [
  `check-flows: ${pageStats.length} halaman, ${Object.keys(inventory.overlays).length} overlay (+popup-login)`,
  `masalah target/aksi: ${problems.length}`,
  `elemen belum terpetakan: ${totalMissed}`,
  `peringatan: ${warnings.length}`,
];
if (problems.length) header.push('', 'MASALAH:', ...problems.map((p) => `  ! ${p}`));
if (warnings.length) header.push('', 'PERINGATAN:', ...warnings.map((w) => `  ~ ${w}`));
header.push('', 'Belum terpetakan (link/button/clickable):', ...(report.length ? report : ['  (tidak ada)']));

const out = header.join('\n') + '\n';
fs.writeFileSync(path.join(ROOT, 'tools', 'flows-report.txt'), out);
console.log(header.slice(0, 8).join('\n'));
console.log(`\nDetail lengkap: tools/flows-report.txt`);
if (problems.length) process.exitCode = 2;
