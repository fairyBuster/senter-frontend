// enhance.mjs — dijalankan setelah generate.mjs.
// Tugas: mengganti gambar statis hasil ekspor dengan komponen paket animasi
// (hero, banner, status ikon, spiral, ikon 3D riwayat) tanpa menyentuh file lain.
// Aman dijalankan berulang kali (idempotent).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PAGES_DIR = path.join(ROOT, 'src', 'pages');

// Halaman berada di subfolder per grup (src/pages/<group>/<Comp>Page.jsx).
function findPageFile(file) {
  const direct = path.join(PAGES_DIR, file);
  if (fs.existsSync(direct)) return direct;
  if (!fs.existsSync(PAGES_DIR)) return null;
  for (const d of fs.readdirSync(PAGES_DIR, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    const fp = path.join(PAGES_DIR, d.name, file);
    if (fs.existsSync(fp)) return fp;
  }
  return null;
}

// Halaman satu level di dalam src/pages/<group>/, jadi paket di ../../components/paket.
const PAKET = '../../components/paket';

// hash = nama file gambar di public/images tanpa ekstensi .png
const SWAPS = [
  {
    file: 'BerandaPage.jsx',
    hash: '18a87873d9af46a8d87b5ead83ec361ac9f560fc',
    replacement: '<div className="spiral" aria-hidden="true"></div>',
  },
  {
    file: 'LandingPage.jsx',
    hash: '54d47d977344c187b984ccb46787a94a5ca10cc6',
    replacement: '<HeroAnimasi />',
    importLine: `import HeroAnimasi from '${PAKET}/HeroAnimasi.jsx';`,
  },
  {
    file: 'ReviewPage.jsx',
    hash: 'c92efd6cce2e5fd86c7c11ed72accc83fe210a0b',
    replacement: '<BannerUlasan />',
    importLine: `import BannerUlasan from '${PAKET}/BannerUlasan.jsx';`,
  },
  {
    file: 'KomoditiPage.jsx',
    hash: '347c72e7cf8b2471d241f825872b85ead67c7527',
    replacement: '<BannerKoin className="coins-image" />',
    importLine: `import BannerKoin from '${PAKET}/BannerKoin.jsx';`,
  },
  {
    file: 'LoginPage.jsx',
    hash: 'e3a967b3e1b6e5a44668f4700e24a66f9c8bb273',
    replacement: '<HeroKaca />',
    importLine: `import HeroKaca from '${PAKET}/HeroKaca.jsx';`,
  },
  {
    file: 'TarikDana2Page.jsx',
    hash: 'cfe66050feb183faca0d16f9831f48f4a1cb7001',
    replacement: '<StatusIkon type="berputar" className="status-icon" />',
    importLine: `import StatusIkon from '${PAKET}/StatusIkon.jsx';`,
  },
  {
    file: 'TarikDana4Page.jsx',
    hash: '7029128e69e0dafab0080ae1ddf7a654b8c3cacc',
    replacement: '<StatusIkon type="sukses" className="icon-check" />',
    importLine: `import StatusIkon from '${PAKET}/StatusIkon.jsx';`,
  },
  {
    file: 'TarikDana5Page.jsx',
    hash: '795030c4fc834d02de3a504ed41c03d67f98d4c1',
    replacement: '<StatusIkon type="dikembalikan" className="status-icon" />',
    importLine: `import StatusIkon from '${PAKET}/StatusIkon.jsx';`,
  },
];

function addImport(source, importLine) {
  if (!importLine || source.includes(importLine)) return source;
  const lines = source.split('\n');
  const idx = lines.findIndex((l) => l.trimStart().startsWith('import '));
  if (idx === -1) return `${importLine}\n${source}`;
  // Lewati import yang multi-baris (jika ada) agar tidak menyisip di tengah.
  let insertAt = idx;
  while (insertAt < lines.length && !lines[insertAt].includes(';')) insertAt += 1;
  lines.splice(insertAt + 1, 0, importLine);
  return lines.join('\n');
}

function swapImage(swap) {
  const filePath = findPageFile(swap.file);
  if (!filePath) return `[skip] ${swap.file} tidak ada`;
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes(swap.hash)) {
    const lines = content.split('\n');
    const idx = lines.findIndex((l) => l.includes(swap.hash));
    const indent = (lines[idx].match(/^\s*/) || [''])[0];
    const replaced = lines[idx].replace(/<img\b[^>]*>/, swap.replacement);
    if (replaced === lines[idx]) {
      throw new Error(`[enhance] ${swap.file}: <img> pada baris ${idx + 1} tidak bisa diganti`);
    }
    lines[idx] = indent + replaced.trim();
    content = lines.join('\n');
    content = addImport(content, swap.importLine);
    fs.writeFileSync(filePath, content);
    return `[swap] ${swap.file} (${swap.hash.slice(0, 8)} -> ${swap.replacement})`;
  }
  if (content.includes(swap.replacement)) {
    // Sudah pernah di-enhance; pastikan import tetap ada.
    const withImport = addImport(content, swap.importLine);
    if (withImport !== content) fs.writeFileSync(filePath, withImport);
    return `[ok]   ${swap.file} sudah memakai ${swap.replacement}`;
  }
  throw new Error(`[enhance] ${swap.file}: gambar ${swap.hash} tidak ditemukan`);
}

// ---------------------------------------------------------------------------
// Halaman Riwayat transaksi: kartu kategori + ikon 3D kaca bergantian (3 detik).
// 7 ikon: isi-saldo, tarik-dana, hasil-komoditi, referral, kehadiran, bonus,
// lainnya (kartu Tantangan tidak memakai ikon). Ikon lain tampil diam.
// ---------------------------------------------------------------------------
const RIWAYAT_CATEGORIES = [
  { key: 'isi-saldo', label: 'Isi saldo', cls: 'card-blue', color: '#2563EB' },
  { key: 'tarik-dana', label: 'Tarik dana', cls: 'card-purple', color: '#7C3AED' },
  { key: 'hasil-komoditi', label: 'Hasil komoditi', cls: 'card-green', color: '#16A34A' },
  { key: 'referral', label: 'Referral', cls: 'card-orange', color: '#EA580C' },
  { key: 'kehadiran', label: 'Kehadiran', cls: 'card-teal', color: '#0D9488' },
  { key: 'bonus', label: 'Bonus', cls: 'card-yellow', color: '#F59E0B' },
  { key: 'lainnya', label: 'Lainnya', cls: 'card-grey card-offset', color: '#475569' },
];

function buildRiwayatPage() {
  const items = RIWAYAT_CATEGORIES.map((c, i) => {
    const diam = `/images/ikon-${c.key}-diam.png`;
    const gerak = `/images/ikon-${c.key}.webp`;
    return `            {/* Card: ${c.label} */}
            <a href="#" className="category-card ${c.cls}">
              <div className="card-content">
                <h3 className="card-title">${c.label}</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <div className="rt-big" style={{ '--g': '${c.color}' }} ref={(el) => { iconRefs.current[${i}] = el; }}>
                <img src="${diam}" data-diam="${diam}" data-gerak="${gerak}" alt="" />
              </div>
            </a>`;
  }).join('\n\n');

  return `import { useEffect, useRef } from 'react';
import '../../styles/pages/riwayat/riwayat-transaksi.css';

// Kartu kategori riwayat + ikon 3D kaca (paket animasi) yang bergerak bergantian.
// Tiap ikon bergerak 3 detik; ikon lain tampil diam (-diam.png).
const ICON_COUNT = ${RIWAYAT_CATEGORIES.length};

export default function RiwayatTransaksiPage() {
  const iconRefs = useRef([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let k = 0;
    const step = () => {
      iconRefs.current.forEach((box) => {
        if (!box) return;
        box.classList.remove('on');
        const img = box.querySelector('img');
        if (img && img.dataset.diam && img.getAttribute('src') !== img.dataset.diam) {
          img.setAttribute('src', img.dataset.diam);
        }
      });
      const box = iconRefs.current[k];
      if (box) {
        box.classList.add('on');
        const img = box.querySelector('img');
        if (img && img.dataset.gerak) img.setAttribute('src', img.dataset.gerak);
      }
      k = (k + 1) % ICON_COUNT;
    };
    step();
    const id = window.setInterval(step, 3000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="page page-riwayat-transaksi">
      <section id="section-main">
        <div className="app-container">
          {/* Background Decorative Image */}
          <img className="bg-decoration" src="/images/2adeb3dfd8e281dc0c3de12c03550b4b6f797aa8.png" alt="" />

          {/* Header */}
          <header className="app-header">
            <button className="back-button" aria-label="Go back">
              <img src="/images/127_3677.svg" alt="" />
            </button>
            <h1 className="page-title">Riwayat transaksi</h1>
          </header>

          {/* Introduction Text */}
          <div className="intro-section">
            <p className="intro-text">Pilih kategori untuk melihat catatan aktivitas<br />akunmu.</p>
          </div>

          {/* Categories Grid */}
          <div className="categories-grid">
${items}
          </div>
        </div>
      </section>
    </div>
  );
}
`;
}

function writeRiwayat() {
  const filePath = findPageFile('RiwayatTransaksiPage.jsx');
  if (!filePath) return '[skip] RiwayatTransaksiPage.jsx tidak ada';
  const next = buildRiwayatPage();
  const prev = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
  if (prev === next) return '[ok]   RiwayatTransaksiPage.jsx sudah memakai ikon 3D kaca';
  fs.writeFileSync(filePath, next);
  return '[write] RiwayatTransaksiPage.jsx (ikon 3D kaca bergantian)';
}

const log = [];
for (const swap of SWAPS) log.push(swapImage(swap));
log.push(writeRiwayat());

// Validasi: pastikan tidak ada sisa gambar statis yang sudah diganti di halaman target.
const leftovers = SWAPS.filter((s) => {
  const fp = findPageFile(s.file);
  return fp && fs.readFileSync(fp, 'utf8').includes(s.hash);
});
if (leftovers.length) {
  throw new Error(`[enhance] sisa gambar statis: ${leftovers.map((s) => s.file).join(', ')}`);
}

console.log(log.join('\n'));
