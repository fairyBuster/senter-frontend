// Generates React page/overlay components, scoped CSS, image folder, registries and inventory
// from the unzipped Figma HTML exports in f:/SNTR/figma-export.
import fs from 'fs';
import path from 'path';
import { htmlToJsx, scopeCss } from './lib/transform.mjs';

const ROOT = 'f:/SNTR';
const EXPORT_DIR = path.join(ROOT, 'figma-export');
const IMG_OUT = path.join(ROOT, 'public', 'images');
const SRC = path.join(ROOT, 'src');

// ---------------------------------------------------------------------------
// Meta: every export directory must be listed here (pages or overlays).
// ---------------------------------------------------------------------------
const PAGES = [
  { dir: 'Absen harian-SNTR', slug: 'absen-harian', path: '/absen-harian' },
  { dir: 'Authenticator-SNTR', slug: 'authenticator', path: '/profil/authenticator' },
  { dir: 'Bahasa-SNTR', slug: 'bahasa', path: '/profil/bahasa' },
  { dir: 'Beranda-SNTR', slug: 'beranda', path: '/beranda' },
  { dir: 'Berita di landing page-SNTR', slug: 'berita', path: '/berita' },
  { dir: 'Daftar webinar-SNTR', slug: 'daftar-webinar', path: '/webinar/daftar' },
  { dir: 'Daftar-SNTR', slug: 'daftar', path: '/daftar' },
  { dir: 'Data pribadi-SNTR', slug: 'data-pribadi', path: '/profil/ubah' },
  { dir: 'Detail berita di beranda-SNTR', slug: 'detail-berita-beranda', path: '/beranda/berita' },
  { dir: 'Detail berita di landing page-SNTR', slug: 'detail-berita', path: '/berita/detail' },
  { dir: 'Detail karir frontend-SNTR', slug: 'karir-frontend', path: '/karir/frontend-engineer' },
  { dir: 'Detail karir penulis-SNTR', slug: 'karir-penulis', path: '/karir/penulis' },
  { dir: 'Detail karir specialist-SNTr', slug: 'karir-specialist', path: '/karir/specialist' },
  { dir: 'Detail karir UI-UX-SNTR', slug: 'karir-ui-ux', path: '/karir/ui-ux' },
  { dir: 'Detail komoditi-SNTR', slug: 'detail-komoditi', path: '/komoditi/detail' },
  { dir: 'Detail teman lengkap-SNTR', slug: 'detail-teman-lengkap', path: '/detail-teman/lengkap' },
  { dir: 'Detail teman-SNTR', slug: 'detail-teman', path: '/detail-teman' },
  { dir: 'Disclaimer-SNTR', slug: 'disclaimer', path: '/disclaimer' },
  { dir: 'FAQ-SNTR', slug: 'faq', path: '/faq' },
  { dir: 'Hubungi kami-SNTR', slug: 'hubungi-kami', path: '/customer' },
  { dir: 'Icon isi ulang 1-SNTR', slug: 'isi-ulang-1', path: '/add' },
  { dir: 'Icon isi ulang 2-SNTR', slug: 'isi-ulang-2', path: '/add/metode' },
  { dir: 'Icon isi ulang 3-SNTR', slug: 'isi-ulang-3', path: '/add/qr' },
  { dir: 'Icon jam di beranda-SNTR', slug: 'kontak-bantuan', path: '/bantuan' },
  { dir: 'Icon lonceng di beranda-SNTR', slug: 'notifikasi', path: '/notifikasi' },
  { dir: 'Icon tanda seru-SNTR', slug: 'chat-bantuan', path: '/bantuan/chat' },
  { dir: 'Ikat bank 1-SNTR', slug: 'ikat-bank-1', path: '/bind' },
  { dir: 'Ikat bank 2-SNTR', slug: 'ikat-bank-2', path: '/bind/form' },
  { dir: 'Ikat bank 3-SNTR', slug: 'ikat-bank-3', path: '/bind/verifikasi' },
  { dir: 'Kamus istliah-SNTR', slug: 'kamus-istilah', path: '/kamus-istilah' },
  { dir: 'Kamus-SNTR', slug: 'kamus', path: '/kamus' },
  { dir: 'Karir-SNTR', slug: 'karir', path: '/karir' },
  { dir: 'Keamanan-SNTR', slug: 'keamanan', path: '/profil/keamanan' },
  { dir: 'Kebijakan cookie-SNTR', slug: 'kebijakan-cookie', path: '/kebijakan-cookie' },
  { dir: 'Kebijakan konten-SNTR', slug: 'kebijakan-konten', path: '/kebijakan-konten' },
  { dir: 'Kebijakan privasi di profil-SNTR', slug: 'kebijakan-privasi-profil', path: '/profil/kebijakan-privasi' },
  { dir: 'Kebijakan privasi-SNTR', slug: 'kebijakan-privasi', path: '/kebijakan-privasi' },
  { dir: 'Kirim CV-SNTR', slug: 'kirim-cv', path: '/karir/kirim-cv' },
  { dir: 'Komoditas saya 1-SNTR', slug: 'komoditas-saya-1', path: '/komoditas-saya' },
  { dir: 'Komoditas saya 2-SNTR', slug: 'komoditas-saya-2', path: '/komoditas-saya/2' },
  { dir: 'Komoditi-SNTR', slug: 'komoditi', path: '/komoditi' },
  { dir: 'Konfirmasi pembayaran-SNTR', slug: 'konfirmasi-pembayaran', path: '/konfirmasi-pembayaran' },
  { dir: 'Landing page-SNTR', slug: 'landing', path: '/' },
  { dir: 'Laporkan masalah-SNTR', slug: 'laporkan-masalah', path: '/laporkan-masalah' },
  { dir: 'Login-SNTR', slug: 'login', path: '/login' },
  { dir: 'Lucky draw-SNTR', slug: 'lucky-draw', path: '/hadiah' },
  { dir: 'Menu undangan 1-SNTR', slug: 'undangan-1', path: '/undangan' },
  { dir: 'Menu undangan 2-SNTR', slug: 'undangan-2', path: '/undangan/tema' },
  { dir: 'Menu undangan 3-SNTR', slug: 'undangan-3', path: '/undangan/bagikan' },
  { dir: 'Notifikasi berhasil ubah data-SNTR', slug: 'notif-data-tersimpan', path: '/profil/ubah/tersimpan' },
  { dir: 'Notifikasi hapus akun-SNTR', slug: 'notif-hapus-akun', path: '/profil/hapus-akun' },
  { dir: 'Profil-SNTR', slug: 'profil', path: '/profil' },
  { dir: 'Pusat bantuan di profil-SNTR', slug: 'pusat-bantuan', path: '/profil/pusat-bantuan' },
  { dir: 'Rank-SNTR', slug: 'rank', path: '/rank' },
  { dir: 'Review-SNTR', slug: 'review', path: '/review' },
  { dir: 'Riwayat bonus-SNTR', slug: 'riwayat-bonus', path: '/riwayat/bonus' },
  { dir: 'Riwayat hasill komoditi-SNTR', slug: 'riwayat-komoditi', path: '/riwayat/komoditi' },
  { dir: 'Riwayat isi saldo-SNTR', slug: 'riwayat-isi-saldo', path: '/riwayat/add' },
  { dir: 'Riwayat kehadiran-SNTR', slug: 'riwayat-kehadiran', path: '/riwayat/kehadiran' },
  { dir: 'Riwayat lainnya-SNTR', slug: 'riwayat-lainnya', path: '/riwayat/lainnya' },
  { dir: 'Riwayat referral-SNTR', slug: 'riwayat-referral', path: '/riwayat/referral' },
  { dir: 'Riwayat tarik dana-SNTR', slug: 'riwayat-tarik-dana', path: '/riwayat/send' },
  { dir: 'Riwayat transaksi-SNTR', slug: 'riwayat-transaksi', path: '/riwayat' },
  { dir: 'Syarat ketentuan di profil-SNTR', slug: 'syarat-ketentuan-profil', path: '/profil/syarat-ketentuan' },
  { dir: 'Syarat ketentuan-SNTR', slug: 'syarat-ketentuan', path: '/syarat-ketentuan' },
  { dir: 'Tantangan-SNTR', slug: 'tantangan', path: '/tantangan' },
  { dir: 'Tarik dana 1-SNTR', slug: 'tarik-dana-1', path: '/send' },
  { dir: 'Tarik dana 2-SNTR', slug: 'tarik-dana-2', path: '/send/status' },
  { dir: 'Tarik dana 4-SNTR', slug: 'tarik-dana-4', path: '/send/4' },
  { dir: 'Tarik dana 5-SNTR', slug: 'tarik-dana-5', path: '/send/5' },
  { dir: 'Tentang kami di profil-SNTR', slug: 'tentang-kami-profil', path: '/profil/about' },
  { dir: 'Tentang kami landing page-SNTR', slug: 'tentang-kami', path: '/about' },
  { dir: 'Tim pengajar-SNTR', slug: 'tim-pengajar', path: '/trainning' },
  { dir: 'Tulis review-SNTR', slug: 'tulis-review', path: '/review/tulis' },
  { dir: 'Ubah foto profil-SNTR', slug: 'ubah-foto-profil', path: '/profil/ubah-foto' },
  { dir: 'Webinar-SNTR', slug: 'webinar', path: '/webinar' },
];

// Folder grouping for generated pages + page CSS:
//   src/pages/<group>/<Comp>Page.jsx
//   src/styles/pages/<group>/<slug>.css
// Setiap slug wajib masuk tepat satu grup.
const PAGE_GROUPS = {
  auth: ['login', 'daftar', 'authenticator'],
  beranda: ['beranda', 'detail-berita-beranda', 'notifikasi', 'absen-harian', 'tantangan', 'lucky-draw', 'rank'],
  profil: ['profil', 'data-pribadi', 'keamanan', 'bahasa', 'ubah-foto-profil', 'notif-data-tersimpan', 'notif-hapus-akun', 'tentang-kami-profil', 'kebijakan-privasi-profil', 'syarat-ketentuan-profil', 'pusat-bantuan'],
  undangan: ['undangan-1', 'undangan-2', 'undangan-3', 'detail-teman', 'detail-teman-lengkap'],
  'isi-ulang': ['isi-ulang-1', 'isi-ulang-2', 'isi-ulang-3', 'konfirmasi-pembayaran', 'ikat-bank-1', 'ikat-bank-2', 'ikat-bank-3'],
  'tarik-dana': ['tarik-dana-1', 'tarik-dana-2', 'tarik-dana-4', 'tarik-dana-5'],
  riwayat: ['riwayat-transaksi', 'riwayat-bonus', 'riwayat-komoditi', 'riwayat-isi-saldo', 'riwayat-kehadiran', 'riwayat-lainnya', 'riwayat-referral', 'riwayat-tarik-dana'],
  komoditas: ['komoditi', 'detail-komoditi', 'komoditas-saya-1', 'komoditas-saya-2'],
  bantuan: ['faq', 'kontak-bantuan', 'chat-bantuan', 'hubungi-kami', 'laporkan-masalah', 'kamus', 'kamus-istilah'],
  karir: ['karir', 'karir-frontend', 'karir-penulis', 'karir-specialist', 'karir-ui-ux', 'kirim-cv'],
  webinar: ['webinar', 'daftar-webinar', 'tim-pengajar'],
  review: ['review', 'tulis-review'],
  legal: ['disclaimer', 'kebijakan-cookie', 'kebijakan-konten', 'kebijakan-privasi', 'syarat-ketentuan'],
  landing: ['landing', 'berita', 'detail-berita', 'tentang-kami'],
};
const SLUG_TO_GROUP = {};
for (const [group, slugs] of Object.entries(PAGE_GROUPS)) {
  for (const slug of slugs) {
    if (SLUG_TO_GROUP[slug]) throw new Error(`Page slug "${slug}" ada di lebih dari satu grup`);
    SLUG_TO_GROUP[slug] = group;
  }
}
{
  const known = new Set(PAGES.map(p => p.slug));
  const ungrouped = PAGES.map(p => p.slug).filter(s => !SLUG_TO_GROUP[s]);
  const unknown = Object.keys(SLUG_TO_GROUP).filter(s => !known.has(s));
  if (ungrouped.length || unknown.length) {
    console.error('PAGE GROUP MISMATCH', { ungrouped, unknown });
    process.exit(1);
  }
}

const OVERLAYS = [
  { dir: 'Popup login berhasil-SNTR', id: 'login-berhasil', comp: 'PopupLoginBerhasil' },
  { dir: 'Popup register berhasil-SNTR', id: 'register-gagal', comp: 'PopupRegisterGagal' },
  { dir: 'Popup loading register-SNTR', id: 'register-loading', comp: 'PopupLoadingRegister' },
  { dir: 'Popup lamaran terkirim-SNTR', id: 'lamaran-terkirim', comp: 'PopupLamaranTerkirim' },
  { dir: 'Popup beranda-SNTR', id: 'popup-beranda', comp: 'PopupBeranda' },
  { dir: 'Notifikasi absen berhasil-SNTR', id: 'absen-berhasil', comp: 'NotifAbsenBerhasil' },
  { dir: 'Notifikasi logout-SNTR', id: 'logout', comp: 'NotifLogout' },
  { dir: 'Notifikasi lucky draw-SNTR', id: 'lucky-draw', comp: 'NotifLuckyDraw' },
  { dir: 'Tantangan sukses-SNTR', id: 'tantangan-sukses', comp: 'TantanganSukses' },
];

const PAKET_FILES = [
  ['banner-koin-paket', ['banner-koin-transparan-diam.png', 'banner-koin-transparan.webm', 'banner-koin-transparan.webp']],
  ['banner-ulasan-paket', ['banner-ulasan-transparan-diam.png', 'banner-ulasan-transparan.webm', 'banner-ulasan-transparan.webp']],
  ['hero-animasi-paket', ['gambar/koin-emas.png', 'gambar/koin-gandum.png', 'gambar/koin-jagung.png', 'gambar/koin-kayu.png', 'gambar/koin-minyak.png']],
  ['hero-kaca-paket', ['kaca-hero.png', 'kaca-hero.webp']],
  ['ikon-berputar-paket', ['ikon-berputar-diam.png', 'ikon-berputar.webm', 'ikon-berputar.webp']],
  ['ikon-dikembalikan-paket', ['ikon-dikembalikan-diam.png', 'ikon-dikembalikan-loop.webm', 'ikon-dikembalikan-loop.webp', 'ikon-dikembalikan-muncul.webm', 'ikon-dikembalikan-muncul.webp']],
  ['ikon-sukses-paket', ['ikon-sukses-diam.png', 'ikon-sukses-loop.webm', 'ikon-sukses-loop.webp', 'ikon-sukses-muncul.webm', 'ikon-sukses-muncul.webp']],
  ['popup-login-paket', ['ikon-lonceng.png']],
  ['spiral-paket', ['spiral-tile-transparan.png']],
];
for (const name of ['bonus', 'hasil-komoditi', 'isi-saldo', 'kehadiran', 'lainnya', 'referral', 'tarik-dana']) {
  PAKET_FILES.push(['ikon-3d-kaca-riwayat-paket', [`ikon-${name}-diam.png`, `ikon-${name}.webm`, `ikon-${name}.webp`]]);
}

// Missing first flag-layer SVGs in Bahasa-SNTR export -> transparent placeholders (same 38x38 box).
const PLACEHOLDER_SVGS = ['89_5592.svg', '89_5608.svg', '89_5627.svg', '89_5659.svg', '89_5675.svg'];

// ---------------------------------------------------------------------------
function pascal(s) {
  return s.split('-').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join('');
}
function rmrf(p) { if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true }); }
function indent(text, n) { const pad = ' '.repeat(n); return text.split('\n').map(l => (l.trim() ? pad + l : l)).join('\n'); }

// ---------------------------------------------------------------------------
// 0. Preconditions
// ---------------------------------------------------------------------------
const exportDirs = fs.readdirSync(EXPORT_DIR, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const htmlDirs = exportDirs.filter(d => fs.existsSync(path.join(EXPORT_DIR, d, 'index.html')));
const metaDirs = new Set([...PAGES.map(p => p.dir), ...OVERLAYS.map(o => o.dir)]);
const uncovered = htmlDirs.filter(d => !metaDirs.has(d));
const missingDirs = [...metaDirs].filter(d => !htmlDirs.includes(d));
if (uncovered.length || missingDirs.length) {
  console.error('META MISMATCH', { uncovered, missingDirs });
  process.exit(1);
}
console.log(`Exports: ${htmlDirs.length} html dirs = ${PAGES.length} pages + ${OVERLAYS.length} overlays`);

// ---------------------------------------------------------------------------
// 1. Images -> public/images (flat, deduped, collision-checked)
// ---------------------------------------------------------------------------
rmrf(IMG_OUT);
fs.mkdirSync(IMG_OUT, { recursive: true });
const copied = new Map(); // destName -> { buf, src }
function copyImage(srcFile, destName) {
  const buf = fs.readFileSync(srcFile);
  if (copied.has(destName)) {
    if (!copied.get(destName).buf.equals(buf)) {
      throw new Error(`IMAGE NAME COLLISION (different content): ${destName}\n  A: ${copied.get(destName).src}\n  B: ${srcFile}`);
    }
    return false;
  }
  copied.set(destName, { buf, src: srcFile });
  fs.writeFileSync(path.join(IMG_OUT, destName), buf);
  return true;
}

let skippedScreens = 0;
for (const d of htmlDirs) {
  const idir = path.join(EXPORT_DIR, d, 'images');
  if (!fs.existsSync(idir)) continue;
  for (const f of fs.readdirSync(idir)) {
    if (!fs.statSync(path.join(idir, f)).isFile()) continue;
    if (f === 'screenshot.png') { skippedScreens++; continue; }
    copyImage(path.join(idir, f), f);
  }
}
const pageImgCount = copied.size;
for (const [paket, files] of PAKET_FILES) {
  for (const rel of files) {
    const src = path.join(EXPORT_DIR, paket, ...rel.split('/'));
    if (!fs.existsSync(src)) throw new Error('Missing paket file: ' + src);
    copyImage(src, path.basename(rel));
  }
}
for (const f of PLACEHOLDER_SVGS) {
  if (!copied.has(f)) {
    fs.writeFileSync(path.join(IMG_OUT, f), '<svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg"></svg>\n');
    copied.set(f, { buf: Buffer.from('placeholder'), src: 'placeholder' });
  }
}
console.log(`Images copied: ${pageImgCount} page images (+${copied.size - pageImgCount} paket/placeholder), screenshots skipped: ${skippedScreens}`);

// ---------------------------------------------------------------------------
// 2. Clean generated source dirs
// ---------------------------------------------------------------------------
// Only generated subfolders are wiped — src/styles/base.css and other hand-written files stay.
for (const p of [path.join(SRC, 'pages'), path.join(SRC, 'styles', 'pages'), path.join(SRC, 'styles', 'overlays'), path.join(SRC, 'generated'), path.join(SRC, 'components', 'overlays')]) rmrf(p);
fs.mkdirSync(path.join(SRC, 'pages'), { recursive: true });
fs.mkdirSync(path.join(SRC, 'styles', 'pages'), { recursive: true });
fs.mkdirSync(path.join(SRC, 'styles', 'overlays'), { recursive: true });
fs.mkdirSync(path.join(SRC, 'generated'), { recursive: true });
fs.mkdirSync(path.join(SRC, 'components', 'overlays'), { recursive: true });

// ---------------------------------------------------------------------------
// 3. HTML/CSS helpers for inventory
// ---------------------------------------------------------------------------
function extract(dir) {
  const html = fs.readFileSync(path.join(EXPORT_DIR, dir, 'index.html'), 'utf8');
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : '';
  body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
  const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]);
  const sectionsCss = styleBlocks.join('\n');
  const gPath = path.join(EXPORT_DIR, dir, 'global.css');
  const globalCss = fs.existsSync(gPath) ? fs.readFileSync(gPath, 'utf8') : '';
  return { body, sectionsCss, globalCss };
}
function countTopLevel(body) {
  const clean = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  let depth = 0;
  let count = 0;
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;
  let t;
  while ((t = re.exec(clean))) {
    const tag = t[2].toLowerCase();
    const self = t[4] === '/' || ['img', 'input', 'br', 'hr', 'meta', 'link'].includes(tag);
    if (t[1] === '/') { depth = Math.max(0, depth - 1); continue; }
    if (depth === 0) count++;
    if (!self) depth++;
  }
  return count;
}

function buildCss(globalCss, sectionsCss, root, bodyChildCount = 1) {
  let css = '';
  if (globalCss.trim()) css += `/* ---- global (scoped under ${root}) ---- */\n` + scopeCss(globalCss, root) + '\n';
  if (sectionsCss.trim()) css += `/* ---- sections (scoped under ${root}) ---- */\n` + scopeCss(sectionsCss, root) + '\n';
  // Raw export fix: some exports use body{display:flex;justify-content:center} (row) with
  // several top-level <section> children, which lays page sections out side-by-side.
  // Stack them vertically inside a centered mobile frame instead.
  const rootRe = new RegExp(root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}', 'g');
  let sawFlex = false;
  let sawCol = false;
  let rootMaxW = null;
  for (const m of css.matchAll(rootRe)) {
    const b = m[1];
    if (/display\s*:\s*flex/.test(b)) sawFlex = true;
    if (/flex-direction\s*:\s*column/.test(b)) sawCol = true;
    const mw = b.match(/max-width\s*:\s*(\d+)px/);
    if (mw) rootMaxW = Number(mw[1]);
  }
  if (sawFlex && !sawCol && bodyChildCount > 1) {
    const bodyRule = (globalCss.match(/(?:^|\})\s*(?:html\s*,\s*)?body\s*\{([^}]*)\}/) || [])[1] || '';
    const bodyMw = bodyRule.match(/max-width\s*:\s*(\d+)px/);
    const containerMw = (globalCss + '\n' + sectionsCss).match(/\.app-container\s*\{[^}]*max-width\s*:\s*(\d+)px/);
    const frameW = (bodyMw && Number(bodyMw[1])) || rootMaxW || (containerMw ? Number(containerMw[1]) : 412);
    css += `/* ---- stack fix (multi-section flex-row body) ---- */\n${root}{ flex-direction: column; align-items: center; justify-content: flex-start; }\n${root} > section:not(#section-bottom-nav){ width: 100%; max-width: ${frameW}px; }\n`;
  }
  // Raw export fix: global.css often sets .app-container{min-height:100vh} (meant for a
  // single-frame page). In multi-section exports every section reuses .app-container, so
  // each section becomes 100vh tall and leaves huge empty gaps between sections.
  if (bodyChildCount > 1 && /\.app-container\s*\{[^}]*min-height\s*:\s*100vh/.test(css)) {
    css += `/* ---- multi-section fix (.app-container per section) ---- */\n${root} > section .app-container{ min-height: 0; }\n`;
  }
  return css.replace(/url\(\s*(['"]?)images\//g, 'url($1/images/');
}

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");
}
function stripTags(s) { return decodeEntities(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim(); }
function getAttr(attrs, name) {
  const m = attrs.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i'));
  return m ? decodeEntities(m[1]) : '';
}
function collectElements(body) {
  const els = [];
  const clean = body.replace(/<!--[\s\S]*?-->/g, '');
  for (const m of clean.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    els.push({ kind: 'link', tag: 'a', cls: getAttr(m[1], 'class'), text: stripTags(m[2]).slice(0, 90), href: getAttr(m[1], 'href') });
  }
  for (const m of clean.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const attrs = m[1];
    els.push({ kind: 'button', tag: 'button', cls: getAttr(attrs, 'class'), type: getAttr(attrs, 'type'), id: getAttr(attrs, 'id'), text: stripTags(m[2]).slice(0, 90) + (getAttr(attrs, 'aria-label') ? ` [aria:${getAttr(attrs, 'aria-label')}]` : '') });
  }
  // other clickable-looking elements (non a/button)
  for (const m of clean.matchAll(/<(div|span|li|label|img|p|section|article|h[1-6])\b([^>]*)>/gi)) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const cls = getAttr(attrs, 'class');
    const style = getAttr(attrs, 'style');
    const id = getAttr(attrs, 'id');
    const looksClickable = /cursor\s*:\s*pointer/i.test(style) || /(^|\s)(cursor-pointer|clickable|is-clickable)(\s|$)/.test(cls) ||
      /(^|[\s_-])(btn|button|switch|toggle|tab-item|tab-btn|menu-item|back-btn|close-btn|nav-item|chip|dropdown|checkbox|radio)([\s_-]|$)/i.test(cls) ||
      /onclick/i.test(attrs);
    if (looksClickable) {
      els.push({ kind: tag === 'img' ? 'icon' : 'clickable', tag, cls, id, text: getAttr(attrs, 'alt') || stripTags(attrs).slice(0, 60) });
    }
  }
  // form fields
  for (const m of clean.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
    const attrs = m[2];
    els.push({ kind: 'field', tag: m[1].toLowerCase(), type: getAttr(attrs, 'type'), cls: getAttr(attrs, 'class'), placeholder: getAttr(attrs, 'placeholder'), id: getAttr(attrs, 'id') });
  }
  return els;
}

// ---------------------------------------------------------------------------
// 4. Emit pages + overlays
// ---------------------------------------------------------------------------
const inventory = { pages: {}, overlays: {} };
const missingImgRefs = [];
const cssUrlRefs = [];

function validateRefs(name, jsx, css) {
  for (const m of jsx.matchAll(/\/images\/([A-Za-z0-9._-]+)/g)) {
    if (!copied.has(m[1])) missingImgRefs.push(`${name} -> /images/${m[1]}`);
  }
  for (const m of jsx.matchAll(/url\(\s*(['"]?)images\//g)) missingImgRefs.push(`${name} -> inline-style relative url`);
  for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    const u = m[1];
    if (u.startsWith('/images/')) { if (!copied.has(u.slice(8))) cssUrlRefs.push(`${name} -> ${u} (missing)`); }
    else if (!u.startsWith('data:')) cssUrlRefs.push(`${name} -> unexpected css url ${u}`);
  }
}

// --- pages ---
for (const meta of PAGES) {
  const { body, sectionsCss, globalCss } = extract(meta.dir);
  const root = `.page-${meta.slug}`;
  const comp = pascal(meta.slug) + 'Page';
  const group = SLUG_TO_GROUP[meta.slug];
  const pageDir = path.join(SRC, 'pages', group);
  const cssDir = path.join(SRC, 'styles', 'pages', group);
  fs.mkdirSync(pageDir, { recursive: true });
  fs.mkdirSync(cssDir, { recursive: true });
  const jsxBody = htmlToJsx(body);
  const jsx = `import '../../styles/pages/${group}/${meta.slug}.css';\n\nexport default function ${comp}() {\n  return (\n    <div className="page page-${meta.slug}">\n${indent(jsxBody, 6)}\n    </div>\n  );\n}\n`;
  const css = buildCss(globalCss, sectionsCss, root, countTopLevel(body));
  fs.writeFileSync(path.join(pageDir, `${comp}.jsx`), jsx);
  fs.writeFileSync(path.join(cssDir, `${meta.slug}.css`), css);
  validateRefs(meta.slug, jsx, css);
  inventory.pages[meta.slug] = { dir: meta.dir, slug: meta.slug, group, path: meta.path, comp, elements: collectElements(body) };
}

// --- overlays ---
for (const meta of OVERLAYS) {
  const { body, sectionsCss, globalCss } = extract(meta.dir);
  const root = `.overlay-${meta.id}`;
  const jsxBody = htmlToJsx(body);
  const jsx = `import '../../styles/overlays/${meta.id}.css';\n\nexport default function ${meta.comp}() {\n  return (\n    <div className="page overlay-page overlay-${meta.id}">\n${indent(jsxBody, 6)}\n    </div>\n  );\n}\n`;
  const css = buildCss(globalCss, sectionsCss, root);
  fs.writeFileSync(path.join(SRC, 'components', 'overlays', `${meta.comp}.jsx`), jsx);
  fs.writeFileSync(path.join(SRC, 'styles', 'overlays', `${meta.id}.css`), css);
  validateRefs('overlay:' + meta.id, jsx, css);
  inventory.overlays[meta.id] = { dir: meta.dir, id: meta.id, comp: meta.comp, elements: collectElements(body) };
}

// ---------------------------------------------------------------------------
// 5. Registries
// ---------------------------------------------------------------------------
let pagesReg = `import { lazyPage } from '../lib/lazyPage.js';\n\n// Auto-generated by tools/generate.mjs\nexport const PAGES = [\n`;
for (const p of PAGES) {
  const comp = pascal(p.slug) + 'Page';
  const group = SLUG_TO_GROUP[p.slug];
  pagesReg += `  { slug: '${p.slug}', path: '${p.path}', component: lazyPage(() => import('../pages/${group}/${comp}.jsx')) },\n`;
}
pagesReg += `];\n`;
fs.writeFileSync(path.join(SRC, 'generated', 'pages.js'), pagesReg);

let ovReg = `import { lazy } from 'react';\n\n// Auto-generated by tools/generate.mjs\nexport const OVERLAYS = {\n`;
for (const o of OVERLAYS) {
  ovReg += `  '${o.id}': lazy(() => import('../components/overlays/${o.comp}.jsx')),\n`;
}
ovReg += `};\n`;
fs.writeFileSync(path.join(SRC, 'generated', 'overlays.js'), ovReg);

let routesReg = `// Auto-generated by tools/generate.mjs\nexport const PATH_TO_SLUG = {\n`;
for (const p of PAGES) routesReg += `  '${p.path}': '${p.slug}',\n`;
routesReg += `};\n\nexport const SLUG_TO_PATH = {\n`;
for (const p of PAGES) routesReg += `  '${p.slug}': '${p.path}',\n`;
routesReg += `};\n`;
fs.writeFileSync(path.join(SRC, 'generated', 'routes.js'), routesReg);

// ---------------------------------------------------------------------------
// 6. Inventory (for building the click-flow maps)
// ---------------------------------------------------------------------------
fs.writeFileSync(path.join(ROOT, 'tools', 'inventory.json'), JSON.stringify(inventory, null, 1));
let txt = '';
function dumpInv(title, slug, info, pathStr) {
  txt += `\n===== ${title} ${slug}${pathStr ? ' ' + pathStr : ''} [${info.dir}] =====\n`;
  for (const e of info.elements) {
    let line = `  [${e.kind}/${e.tag}]`;
    if (e.cls) line += ` .${e.cls.replace(/\s+/g, '.')}`;
    if (e.id) line += ` #${e.id}`;
    if (e.type) line += ` type=${e.type}`;
    if (e.href) line += ` href=${e.href}`;
    if (e.placeholder) line += ` ph="${e.placeholder}"`;
    if (e.text) line += ` "${e.text}"`;
    txt += line + '\n';
  }
}
for (const p of PAGES) dumpInv('PAGE', p.slug, inventory.pages[p.slug], p.path);
for (const o of OVERLAYS) dumpInv('OVERLAY', o.id, inventory.overlays[o.id], '');
fs.writeFileSync(path.join(ROOT, 'tools', 'inventory.txt'), txt);

// ---------------------------------------------------------------------------
// 7. Report
// ---------------------------------------------------------------------------
console.log('Generated pages:', PAGES.length, '| overlays:', OVERLAYS.length);
console.log('Missing image refs in JSX:', missingImgRefs.length, missingImgRefs.slice(0, 20));
console.log('CSS url refs issues:', cssUrlRefs.length, cssUrlRefs.slice(0, 20));
const invLines = txt.split('\n').length;
console.log('Inventory lines:', invLines);
