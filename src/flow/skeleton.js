// Skeleton shimmer layer for data-driven pages.
//
// The Figma-exported pages ship with hardcoded mock content. Before the
// binding runs we snapshot the mock nodes, right after it we cover still-mock
// nodes with shimmer placeholders, resolve each one as soon as the binding
// writes real content, and neutralise anything that never resolves (API
// failure / empty response) so dummy data is never displayed.
import { onApiIdle, isApiIdle } from '../lib/api.js';

const SKEL = 'sntr-skel';
const BLOCK = 'sntr-skel-block';
const ITEM = 'sntr-skel-item';
const MEDIA = 'sntr-skel-media';
const MEDIA_DONE = 'sntr-skel-media-done';
const NEUTRAL = 'sntr-neutral';
const WAIT = 'sntr-wait';
const LOADER_ROOT = 'sntr-loading-root';
const MARKED = '.sntr-skel, .sntr-skel-block, .sntr-skel-item, .sntr-skel-media, .sntr-wait';
const CLASS_FOR = { scalar: SKEL, block: BLOCK, item: ITEM, media: MEDIA };

// Riwayat pages use the full-screen loading animation instead of shimmer skeletons.
function usesLoaderOverlay(slug) {
  return typeof slug === 'string' && slug.startsWith('riwayat-');
}

function buildLoaderOverlay() {
  const wrap = document.createElement('div');
  wrap.className = 'page-loading sntr-loader';
  wrap.setAttribute('role', 'status');
  wrap.setAttribute('aria-live', 'polite');
  wrap.innerHTML =
    '<div class="page-loading-card">' +
    '<img src="/images/10_18085.svg" alt="" class="page-loading-spinner" />' +
    '<div class="page-loading-texts">' +
    '<h2 class="page-loading-title">Memuat halaman</h2>' +
    '</div>' +
    '</div>';
  return wrap;
}

const SETTLE_IDLE_DELAY = 140;
const SETTLE_INITIAL_DELAY = 380;
const SETTLE_MAX_DELAY = 12000;
// Riwayat content is hidden immediately, but the "Memuat halaman" overlay only
// appears when loading is slow enough to be noticed. Once shown it stays for a
// short minimum so a near-instant finish never flashes it.
const LOADER_DELAY = 400;
const LOADER_MIN_VISIBLE = 300;

function blk(sel, empty = '', opts = {}) {
  return { sel, empty, ...opts };
}

// Per-slug skeleton targets. `blocks` are list/panel containers that the
// binding rebuilds wholesale (with an optional empty-state message),
// `items` are repeated cards updated in place, `media` are images/placeholders
// and `scalars` are single value nodes. Precedence follows this order.
const CONFIG = {
  beranda: {
    blocks: [blk('.tabs-wrapper'), blk('.articles-list', 'Belum ada artikel untuk kategori ini.')],
    media: ['.site-header .avatar'],
    scalars: [
      '.site-header .username',
      '.site-header .greeting',
      '.balance-content > .balance-row .row-value',
      '.main-amount',
      '.main-subtitle span',
      '.oil-widget .widget-title',
      '.oil-widget .widget-price',
      '.oil-widget .widget-change',
      '.challenge-card .challenge-title',
      '.challenge-card .challenge-desc',
      '.article-snippet .snippet-text',
    ],
  },
  komoditi: {
    blocks: [blk('.instruments-section', 'Belum ada instrumen untuk kategori ini.'), blk('.category-pills')],
    scalars: ['.wallet-card .balance-value'],
  },
  'detail-komoditi': {
    blocks: [blk('.details-grid', 'Belum ada data.'), blk('.chart-elements')],
    scalars: [
      '.asset-icon',
      '.asset-title h1',
      '.asset-title p',
      '.main-price',
      '.price-row .badge',
      '.daily-gain',
      '.action-price',
      '#section-about .section-title',
      '#section-about .about-panel p',
    ],
  },
  'komoditas-saya-1': {
    blocks: [
      blk('.tabs-container'),
      blk('#section-product-details', 'Belum ada posisi terbuka. Yuk mulai transaksi di menu Instrumen.'),
      blk('.distribution-card .progress-bar'),
    ],
    scalars: [
      '.main-stats-card .stat-value-large',
      '.main-stats-card .stat-value-green',
      '.main-stats-card .stat-value-dark',
      '.distribution-card .legend-item .legend-text',
    ],
  },
  'komoditas-saya-2': {
    blocks: [
      blk('#section-tabs .glass-card'),
      blk('#section-product', 'Belum ada posisi terbuka. Yuk mulai transaksi di menu Instrumen.'),
      blk('.sebaran-card .progress-bar'),
    ],
    scalars: [
      '.summary-card .text-2xl',
      '.summary-card .text-green-600',
      '.summary-card .text-slate-900.font-bold.text-base.mt-1',
      '.sebaran-card .legend-item',
    ],
  },
  notifikasi: {
    blocks: [blk('.notifications-main', 'Belum ada notifikasi')],
  },
  profil: {
    blocks: [blk('#rank-status .milestones')],
    media: ['.profile-card .avatar', '#referral .avatar-circle'],
    scalars: [
      '.profile-card .text-lg.font-bold.text-white',
      '.profile-card .text-xs.text-white-70',
      '.profile-card .rank-badge span',
      '#profile-header .text-sm.text-white.font-semibold',
      '#rank-status .text-sm.font-bold.mt-1',
      '#rank-status .progress-container .text-right.text-xs.mt-2',
      '#referral .code-box span',
      '#referral .text-xs.ml-2.font-semibold',
      '#menu .flex-col > .row-card:nth-child(2) .text-xs.mt-1',
    ],
  },
  'data-pribadi': {
    media: ['#section-profile .profile-photo'],
    scalars: [
      '#section-profile .profile-name',
      '#section-profile .profile-phone',
      '#section-profile .profile-date',
      '#section-profile .progress-value',
      '#section-account-info .card .input-box.white-bg .input-text',
    ],
  },
  'ubah-foto-profil': {
    media: ['.profile-photo-placeholder', '.large-photo-placeholder'],
    scalars: [
      '.profile-name',
      '.profile-member-no',
      '.profile-join-date',
      '.progress-value',
      '#section-account-info .form-field .value',
    ],
  },
  'notif-data-tersimpan': {
    media: ['#section-profile .profile-photo'],
    scalars: [
      '#section-profile .profile-name',
      '#section-profile .profile-member',
      '#section-profile .profile-date',
      '#section-profile .profile-join',
      '#section-profile .progress-percent',
      '#section-profile .progress-value',
      '#section-account-info .input-value .text-main',
      '#section-account-info .input-value span:last-child',
    ],
  },
  'notif-hapus-akun': {
    media: ['#section-profile .profile-photo'],
    scalars: [
      '#section-profile .profile-name',
      '#section-profile .profile-member',
      '#section-profile .profile-join',
      '#section-profile .profile-date',
      '#section-profile .progress-value',
      '.text-main',
    ],
  },
  rank: {
    blocks: [blk('#section-target-points .card-box', 'Belum ada data rank.')],
    scalars: [
      '.rank-card .card-title',
      '.rank-card .card-subtitle',
      '.rank-card .progress-text',
    ],
  },
  'absen-harian': {
    blocks: [blk('.calendar-grid', 'Belum ada data kalender.')],
    scalars: [
      '.hero-title',
      '.hero-bonus',
      '.month-title',
      '.today-date',
      '.legend-count',
      '.calendar-footer p',
    ],
  },
  tantangan: {
    blocks: [
      blk('#section-challenges .challenges-list', 'Belum ada tantangan tersedia'),
      blk('#section-hero .progress-segments'),
    ],
    scalars: ['#section-hero .hero-stats .stat-box span:last-child', '#section-hero .progress-labels span'],
  },
  'lucky-draw': {
    blocks: [blk('#section-history .history-list', 'Belum ada riwayat hadiah')],
    items: ['#section-gameboard .board-grid .grid-item:not(.center-item)'],
    scalars: [
      '.center-text-sub',
      '#section-hero .hero-desc',
      '#section-status .status-label',
      '#section-status .status-value',
    ],
  },
  'detail-teman': {
    scalars: [
      '.referral-code',
      '#section-levels .level-row .level-count',
      '#section-invite .invite-title',
      '#section-invite .invite-desc',
    ],
  },
  'detail-teman-lengkap': {
    blocks: [blk('#section-user-list .user-list-card', 'Belum ada teman.')],
    scalars: ['#section-levels .level-row .level-count', '#section-filters .filter-pill .filter-badge'],
  },
  'undangan-1': {
    media: ['.card-qr img'],
    scalars: ['.info-code', '.info-handle', '.link-url', '.message-text'],
  },
  'undangan-2': {
    media: ['.card-qr img'],
    scalars: ['.info-code', '.info-handle', '.link-url', '.message-text'],
  },
  'undangan-3': {
    media: ['.qr-container img'],
    scalars: ['.info-code', '.info-username', '.link-url', '.message-text'],
  },
  landing: {
    blocks: [blk('.faq-list', 'Belum ada pertanyaan umum.'), blk('.commodity-grid', 'Belum ada komoditi tersedia.')],
  },
  faq: {
    blocks: [blk('.faq-list', 'Belum ada pertanyaan umum.')],
  },
  'pusat-bantuan': {
    blocks: [blk('.faq-list', 'Belum ada pertanyaan umum.')],
  },
  'chat-bantuan': {
    blocks: [blk('.chat-area', 'Belum ada pesan.')],
  },
  review: {
    blocks: [blk('.reviews-list', 'Belum ada ulasan.')],
    scalars: ['#section-tabs .tab-badge'],
  },
  'tulis-review': {
    blocks: [blk('#section-review-list', 'Belum ada ulasan.')],
    media: ['.banner-placeholder'],
    scalars: ['#section-review-stats .stat-tab .badge'],
  },
  'detail-berita': {
    blocks: [blk('.content-container', 'Belum ada konten artikel.')],
    media: ['.hero-banner .placeholder-content'],
    scalars: ['.hero-text .category', '.hero-text .title', '.meta-container .meta-item'],
  },
  'detail-berita-beranda': {
    blocks: [blk('.article-body', 'Belum ada konten artikel.')],
    media: ['.article-header .image-placeholder'],
    scalars: ['.header-content .category-tag', '.header-content .main-title'],
  },
  'riwayat-bonus': {
    blocks: [blk('#section-history .container', 'Belum ada riwayat bonus', { primary: true })],
    scalars: ['.total-bonus-card .bonus-amount', '.bonus-count'],
  },
  'riwayat-komoditi': {
    blocks: [
      blk('.history-section', 'Belum ada riwayat hasil komoditi', { primary: true }),
      blk('.chart-container'),
    ],
    scalars: ['.summary-top .summary-titles h2', '.summary-top .badge', '.summary-stats .stat-item'],
  },
  'riwayat-isi-saldo': {
    blocks: [blk('.history-container', 'Belum ada riwayat isi saldo', { primary: true }), blk('.summary-chart')],
    scalars: ['.summary-amount', '.summary-desc'],
  },
  'riwayat-kehadiran': {
    blocks: [blk('#section-history .history-container', 'Belum ada riwayat kehadiran', { primary: true })],
    scalars: ['.info-time', '.info-range', '.summary-divider .stat-item'],
  },
  'riwayat-lainnya': {
    blocks: [blk('#section-history .history-container', 'Belum ada riwayat transaksi', { primary: true })],
    scalars: ['.summary-title'],
  },
  'riwayat-referral': {
    blocks: [
      blk('#section-history .history-container', 'Belum ada riwayat referral', { primary: true }),
      blk('.summary-chart'),
    ],
    scalars: ['.summary-amount', '.badge-positive', '.summary-stats .stat-value'],
  },
  'riwayat-tarik-dana': {
    blocks: [blk('#section-transactions', 'Belum ada riwayat tarik dana', { primary: true }), blk('.summary-chart')],
    scalars: ['.summary-top h2', '.summary-stats .badge-green', '.summary-bottom-item .text-sm'],
  },
  'tarik-dana-1': {
    media: ['.account-card-white .bank-logo'],
    scalars: [
      '.account-card-white .bank-name',
      '.account-card-white .account-number',
      '.balance-amount',
      '.min-withdrawal',
      '.withdrawal-card .amount-value',
      '.summary-text',
      '.summary-amount',
      '.details-card .detail-row .detail-value',
    ],
  },
  'tarik-dana-2': {
    scalars: [
      '.view-pending .white-card-amount',
      '.view-pending .status-id-text',
      '.view-pending .header-content .title',
      '.view-pending .header-content .subtitle',
      '.view-pending .dark-card-content .status-text',
      '.view-pending .dark-card-content .status-desc',
      '.view-completed .wallet-card .card-amount',
      '.view-completed .pocket-content .status-date',
      '.view-completed .transaction-id span',
      '.view-returned .wallet-amount-card .amount-value',
      '.view-returned .pocket-content .transaction-id',
      '.details-card .detail-row .detail-value',
    ],
  },
  'ikat-bank-1': {
    blocks: [blk('.saved-accounts-section', 'Belum ada rekening tersimpan.')],
  },
  'konfirmasi-pembayaran': {
    scalars: [
      '.nominal-value',
      '.percentage-pill',
      '.step-value',
      '.helper-text',
      '.gains-card .gain-value-pill',
      '.details-card .detail-row .detail-val',
      '.bottom-bar .balance-val',
      '.icon-badge',
      '.title-container .title',
      '.title-container .subtitle',
    ],
  },
  berita: {
    blocks: [
      blk('.tabs-container'),
      blk('.article-list', 'Belum ada artikel untuk kategori ini.'),
      blk('.tags-grid', 'Belum ada topik populer.'),
    ],
  },
};

// Mock markers that can still be caught outside the configured selectors.
const DUMMY_RE = /(\blorem ipsum\b|\blorem\b|\bipsum\b|\bdolor sit\b|\bconsectetur\b|\badipiscing\b|@lorem|lorem26|lorem\.id|tempat gambar|tempat banner|nama produk|kategori [123]\b|360\s*×\s*420|320\s*×\s*120|\+62 812 3456 7890|081[12]\*)/i;

// Regions holding static copy that may legitimately mention mock brand text.
const STATIC_SELECTOR = [
  'style', 'script', 'noscript', 'template', 'svg', 'canvas',
  'input', 'textarea', 'select', 'option', 'button', 'a',
  '.rules-content', '#section-howto',
  '.note-text', '.notes-text', '.note-body', '.description-text', '.info-text',
  '.sntr-empty', '.sntr-skel-media-done', '.sntr-neutral',
  'footer', '[class*="footer-"]', '[class*="copyright"]',
].join(',');

function canon(value) {
  return String(value == null ? '' : value)
    .replace(/\s+/g, ' ')
    .replace(/Lorem/g, 'Sentra')
    .replace(/lorem/g, 'sentra')
    .trim();
}

function snapshot(el, kind) {
  if (kind === 'media') {
    if (el.tagName === 'IMG') return canon(el.getAttribute('src') || '');
    return `${canon(el.getAttribute('style') || '')}|${canon(el.innerHTML || '')}`;
  }
  if (kind === 'block' || kind === 'item') return canon(el.innerHTML || '');
  return canon(el.textContent || '');
}

export function prepareSkeleton(root, slug) {
  // Slugs without explicit targets still get the generic DUMMY_RE text scan,
  // so a bound page can never flash raw mock copy while its data loads.
  const cfg = CONFIG[slug] || {};
  if (!root) return null;
  const entries = new Map();
  const collect = (list, kind) => {
    for (const raw of list || []) {
      const def = typeof raw === 'string' ? { sel: raw } : raw;
      if (!def || !def.sel) continue;
      let nodes;
      try {
        nodes = root.querySelectorAll(def.sel);
      } catch {
        continue;
      }
      nodes.forEach((el) => {
        if (entries.has(el)) return;
        if (el.matches('input, textarea, select')) return;
        entries.set(el, { el, kind, empty: def.empty, primary: Boolean(def.primary), dummy: snapshot(el, kind) });
      });
    }
  };
  collect(cfg.blocks, 'block');
  collect(cfg.items, 'item');
  collect(cfg.media, 'media');
  collect(cfg.scalars, 'scalar');
  return { slug, root, entries };
}

export function mountSkeleton(root, slug, pre) {
  if (!root || !pre || pre.slug !== slug) return null;

  const pending = new Map();
  const timers = { settle: 0, max: 0, loader: 0, hide: 0 };
  let unsubIdle = null;
  let disposed = false;
  let finished = false;
  const overlayMode = usesLoaderOverlay(slug);
  let loaderEl = null;
  let loaderShownAt = 0;

  function showLoader() {
    if (!overlayMode || loaderEl || disposed || finished) return;
    loaderEl = buildLoaderOverlay();
    loaderShownAt = Date.now();
    document.body.appendChild(loaderEl);
  }

  function hideLoaderNow() {
    if (timers.loader) {
      window.clearTimeout(timers.loader);
      timers.loader = 0;
    }
    if (timers.hide) {
      window.clearTimeout(timers.hide);
      timers.hide = 0;
    }
    if (loaderEl) {
      try {
        loaderEl.remove();
      } catch {
        /* detached */
      }
      loaderEl = null;
    }
    if (overlayMode) root.classList.remove(LOADER_ROOT);
  }

  // Reveal the page as soon as data is ready. If the overlay never showed
  // (still inside the grace delay) it is skipped entirely; if it is already on
  // screen, keep it until LOADER_MIN_VISIBLE has elapsed so it never flashes.
  function hideLoader() {
    if (timers.loader) {
      window.clearTimeout(timers.loader);
      timers.loader = 0;
    }
    if (!loaderEl) {
      if (timers.hide) {
        window.clearTimeout(timers.hide);
        timers.hide = 0;
      }
      if (overlayMode) root.classList.remove(LOADER_ROOT);
      return;
    }
    const remaining = LOADER_MIN_VISIBLE - (Date.now() - loaderShownAt);
    if (remaining > 0) {
      if (!timers.hide) {
        timers.hide = window.setTimeout(() => {
          timers.hide = 0;
          hideLoaderNow();
        }, remaining);
      }
      return;
    }
    hideLoaderNow();
  }

  function scheduleLoader() {
    if (!overlayMode) return;
    // Hide the mock page right away (before the browser paints) but only show
    // the "Memuat halaman" overlay if loading is still pending after a delay.
    root.classList.add(LOADER_ROOT);
    timers.loader = window.setTimeout(() => {
      timers.loader = 0;
      showLoader();
    }, LOADER_DELAY);
  }

  function cleanupWatchers() {
    observer.disconnect();
    if (timers.settle) {
      window.clearTimeout(timers.settle);
      timers.settle = 0;
    }
    if (timers.max) {
      window.clearTimeout(timers.max);
      timers.max = 0;
    }
    if (unsubIdle) {
      unsubIdle();
      unsubIdle = null;
    }
  }

  function finish() {
    if (finished) return;
    finished = true;
    cleanupWatchers();
    hideLoader();
  }

  function register(rec) {
    rec.className = overlayMode ? WAIT : CLASS_FOR[rec.kind] || SKEL;
    rec.el.classList.add(rec.className);
    pending.set(rec.el, rec);
  }

  function resolveRecord(rec) {
    if (!rec || !pending.has(rec.el)) return;
    pending.delete(rec.el);
    rec.el.classList.remove(rec.className);
    if (pending.size === 0) {
      finish();
      return;
    }
    // Daftar riwayat utama sudah terisi: tampilkan halaman sekarang tanpa
    // menunggu ringkasan/grafik. Node yang belum terisi tetap .sntr-wait
    // (tersembunyi) sampai binding menulis datanya atau di-settle.
    if (overlayMode && rec.primary) hideLoader();
  }

  function settleAll() {
    if (finished) return;
    finished = true;
    cleanupWatchers();
    hideLoader();
    const records = Array.from(pending.values());
    pending.clear();
    for (const rec of records) {
      const el = rec.el;
      if (!el || !root.contains(el)) continue;
      el.classList.remove(rec.className);
      if (rec.kind === 'scalar') {
        el.classList.add(NEUTRAL);
        el.textContent = '—';
      } else if (rec.kind === 'item') {
        el.classList.add(NEUTRAL);
        el.textContent = '—';
      } else if (rec.kind === 'block') {
        el.innerHTML = '';
        if (rec.empty) {
          const div = document.createElement('div');
          div.className = 'sntr-empty';
          div.textContent = rec.empty;
          el.appendChild(div);
        }
      } else if (rec.kind === 'media') {
        el.classList.add(MEDIA_DONE);
      }
    }
  }

  function trySettle() {
    timers.settle = 0;
    if (finished || disposed) return;
    if (!isApiIdle()) return; // the idle listener will reschedule
    settleAll();
  }

  function scheduleSettle(delay) {
    if (finished || disposed) return;
    if (timers.settle) window.clearTimeout(timers.settle);
    timers.settle = window.setTimeout(trySettle, delay);
  }

  function onMutations(mutations) {
    if (disposed || finished) return;
    for (const m of mutations) {
      const raw = m.type === 'characterData' ? m.target.parentElement : m.target;
      const target = raw && raw.nodeType === 1 ? raw : raw && raw.parentElement;
      if (!target) continue;
      const host = target.closest(MARKED);
      if (!host) continue;
      const rec = pending.get(host);
      if (!rec) continue;
      if (snapshot(rec.el, rec.kind) !== rec.dummy) {
        resolveRecord(rec);
        continue;
      }
      // A binding can write a real value that happens to equal the mock text
      // (e.g. a minimum withdrawal matching the static placeholder). Any direct
      // content write inside the pending node proves it was refreshed.
      const wrote = m.type === 'childList' || m.type === 'characterData';
      if (wrote && (rec.el === target || rec.el.contains(target))) resolveRecord(rec);
    }
    if (finished || disposed || !pending.size) return;
    // Rebuilds can detach pending nodes (e.g. renderClones replaced a list).
    for (const rec of Array.from(pending.values())) {
      if (!rec.el.isConnected || !root.contains(rec.el)) resolveRecord(rec);
    }
  }

  const observer = new MutationObserver(onMutations);

  // 1. Configured nodes that still hold mock content after the sync part of
  //    the binding. Blocks win over nested items/media/scalars.
  for (const rec of pre.entries.values()) {
    const el = rec.el;
    if (!el || !root.contains(el)) continue;
    if (el.matches('input, textarea, select')) continue;
    if (snapshot(el, rec.kind) !== rec.dummy) continue;
    const holder = el.parentElement ? el.parentElement.closest(MARKED) : null;
    if (holder && root.contains(holder)) continue;
    register(rec);
  }

  // 2. Catch any remaining mock text outside the configured selectors.
  if (document.createTreeWalker) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node = walker.nextNode();
    while (node) {
      textNodes.push(node);
      node = walker.nextNode();
    }
    for (const textNode of textNodes) {
      const value = textNode.nodeValue || '';
      if (!value.trim() || !DUMMY_RE.test(value)) continue;
      const parent = textNode.parentElement;
      if (!parent || parent === root || !root.contains(parent)) continue;
      const tag = parent.tagName;
      if (tag === 'SECTION' || tag === 'MAIN' || tag === 'BODY' || tag === 'HTML') continue;
      if (parent.closest(MARKED) || parent.closest(STATIC_SELECTOR)) continue;
      const dummy = canon(parent.textContent || '');
      if (!dummy) continue;
      register({ el: parent, kind: 'scalar', dummy });
    }
  }

  if (!pending.size) {
    finished = true;
    return {
      dispose() {
        disposed = true;
      },
    };
  }

  observer.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['src', 'style'],
  });
  scheduleLoader();
  unsubIdle = onApiIdle(() => scheduleSettle(SETTLE_IDLE_DELAY));
  if (isApiIdle()) scheduleSettle(SETTLE_INITIAL_DELAY);
  timers.max = window.setTimeout(() => {
    if (!finished && !disposed) settleAll();
  }, SETTLE_MAX_DELAY);

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      cleanupWatchers();
      hideLoaderNow();
      for (const rec of pending.values()) {
        try {
          rec.el.classList.remove(rec.className);
        } catch {
          /* detached */
        }
      }
      pending.clear();
    },
  };
}
