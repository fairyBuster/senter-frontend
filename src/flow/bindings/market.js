// Market & home page bindings: beranda, komoditi, detail-komoditi,
// konfirmasi-pembayaran, komoditas-saya-1/2, notifikasi.
import { api } from '../../lib/api.js';
import { qs, qsa, on } from '../../lib/dom.js';
import { flowStore } from '../../lib/store.js';
import {
  rupiah, signedRupiah, pct, toNumber, numberID, formatDateShort, monthShort, timeColon,
  relativeTime, greeting, jakartaParts, maskName, shiftDateKey, parseDate, mediaUrl,
} from '../../lib/format.js';
import { getUser, isLoggedIn } from '../../lib/session.js';
import { fetchAll, asList, safe, setText, syncUser, renderClones, applyUserAvatar } from './shared.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function shortName(name) {
  const s = String(name || '').trim();
  if (!s) return '?';
  return s.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase() || s.slice(0, 2).toUpperCase();
}

function dayMonthTime(value) {
  const p = jakartaParts(value);
  if (!p) return '-';
  return `${p.day} ${monthShort(value)}, ${timeColon(value)}`;
}

function readTime(body) {
  const words = String(body || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Estimated profit for a single unit of a product.
function profitRange(product) {
  const price = toNumber(product && product.price);
  const type = String((product && product.profit_type) || 'fixed').toLowerCase();
  const rate = toNumber(product && product.profit_rate);
  if (type === 'percentage') {
    const amount = (price * rate) / 100;
    return { min: amount, max: amount, pctMin: rate, pctMax: rate, headline: pct(rate, { signed: false }), type };
  }
  if (type === 'random') {
    const min = toNumber(product.profit_random_min);
    const max = toNumber(product.profit_random_max);
    const pctMin = price ? (min / price) * 100 : 0;
    const pctMax = price ? (max / price) * 100 : 0;
    return { min, max, pctMin, pctMax, headline: pct(pctMax, { signed: false }), type };
  }
  const pctVal = price ? (rate / price) * 100 : 0;
  return { min: rate, max: rate, pctMin: pctVal, pctMax: pctVal, headline: pct(pctVal, { signed: false }), type };
}

function productPayload(p) {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
    description: p.description,
    specifications: p.specifications,
    golongan: p.golongan,
    duration: p.duration,
    purchase_limit: p.purchase_limit,
    max_purchase_count: p.max_purchase_count,
    stock: p.stock,
    stock_enabled: p.stock_enabled,
    profit_rate: p.profit_rate,
    profit_type: p.profit_type,
    profit_random_min: p.profit_random_min,
    profit_random_max: p.profit_random_max,
    profit_method: p.profit_method,
    balance_source: p.balance_source,
    min_required_rank: p.min_required_rank,
    require_min_rank_enabled: p.require_min_rank_enabled,
  };
}

function selectProduct(p) {
  if (!p) return;
  flowStore.set('selectedProduct', productPayload(p));
  flowStore.set('selectedProductId', p.id);
}

function pickFeaturedProduct(products) {
  if (!products.length) return null;
  const re = /gold|oil|emas|xau|minyak|brent|wti|silver|perak|platinum/i;
  return products.find((p) => re.test(`${p.name || ''} ${p.specifications || ''}`)) || products[products.length - 1];
}

// Beranda challenge card follows the mission the user has not reached yet
// (same status semantics as TantanganPage): nearest unfinished mission first,
// then a claimable one, then the smallest active mission.
function pickUnfinishedMission(missions) {
  const active = missions.filter((m) => m && m.is_active !== false);
  const reqOf = (m) => Math.max(1, Number(m.requirement || 1));
  const stateOf = (m) => {
    if (m.status) return String(m.status);
    if (m.can_claim) return 'available';
    if (m.claimed) return 'claimed';
    return Number(m.progress ?? 0) >= reqOf(m) ? 'available' : 'in_progress';
  };
  const remainingOf = (m) => {
    if (m.remaining !== undefined && m.remaining !== null) return Math.max(0, Number(m.remaining));
    return Math.max(0, reqOf(m) - Number(m.progress ?? m.progress_amount ?? 0));
  };
  const nearest = (a, b) => remainingOf(a) - remainingOf(b) || reqOf(a) - reqOf(b);
  const unfinished = active.filter((m) => stateOf(m) === 'in_progress').sort(nearest);
  if (unfinished.length) return unfinished[0];
  const claimable = active.filter((m) => stateOf(m) === 'available');
  if (claimable.length) return claimable[0];
  return active.slice().sort((a, b) => reqOf(a) - reqOf(b))[0] || null;
}

// ---------------------------------------------------------------------------
// Beranda
// ---------------------------------------------------------------------------

export function bindBeranda(root, ctx) {
  // Show the "Tetap Terhubung dengan Sentra" popup every time Beranda is opened.
  ctx.openOverlay('popup-beranda');
  const WIDGET_DEFAULT_ICON = '/images/02e301af1f1502824912a164bb7cd8d9502c7a2a.png';
  const WIDGET_ROTATE_MS = 4000;
  const WIDGET_FADE_MS = 220;
  const state = { articles: [], categories: [], activeTab: 'Semua', query: '', products: [], featured: null };
  const offs = [];
  let featuredIndex = 0;
  let featuredTimer = null;
  let featuredSwapTimer = null;
  const tabsEl = qs('.tabs-wrapper', root);
  const listEl = qs('.articles-list', root);
  const articleTpl = qs('.article-item', root);
  const searchEl = qs('.search-input', root);
  const notifBadge = qs('.header-actions .notification .badge', root);
  if (notifBadge) notifBadge.classList.add('sntr-hidden');

  const renderArticles = () => {
    if (!listEl || !articleTpl) return;
    const active = state.activeTab;
    const q = state.query.trim().toLowerCase();
    let items = active === 'Semua'
      ? state.articles
      : state.articles.filter((n) => String(n.category_name || '').toLowerCase() === active.toLowerCase());
    if (q) {
      items = items.filter((n) =>
        `${n.title || ''} ${n.category_name || ''} ${n.body || ''}`.toLowerCase().includes(q),
      );
    }
    renderClones(listEl, articleTpl, items, (node, n) => {
      const img = qs('.article-image', node);
      if (img) {
        const url = mediaUrl(n.image);
        img.onerror = null;
        if (url) {
          img.onerror = () => {
            img.onerror = null;
            img.removeAttribute('src');
            img.alt = '';
          };
          img.src = url;
          img.alt = n.title || 'Gambar berita';
        } else {
          img.removeAttribute('src');
          img.alt = '';
        }
      }
      setText(qs('.article-category', node), n.category_name || 'Berita');
      setText(qs('.article-title', node), n.title || '');
      setText(qs('.article-meta', node), `${readTime(n.body)} menit baca`);
      node.dataset.newsId = String(n.id);
    }, { emptyText: q ? 'Tidak ada artikel yang cocok dengan pencarian.' : 'Belum ada artikel untuk kategori ini.' });
  };

  const setupTabs = (cats) => {
    if (!tabsEl) return;
    const tabTpl = qs('.tab', tabsEl);
    if (!tabTpl) return;
    const indicator = qs('.tab-indicator', tabsEl);
    const labels = ['Semua', ...cats.map((c) => c.name).filter(Boolean)];
    renderClones(tabsEl, tabTpl, labels, (node, label, i) => {
      node.textContent = '';
      node.classList.toggle('active', i === 0);
      const span = document.createElement('span');
      span.textContent = label;
      node.appendChild(span);
      if (i === 0 && indicator) node.appendChild(indicator);
    });
  };

  if (listEl) {
    offs.push(on(listEl, 'click', '.article-item', (e, el) => {
      const id = Number(el.dataset.newsId || 0);
      const news = state.articles.find((n) => Number(n.id) === id);
      if (news) {
        flowStore.set('selectedNews', news);
        flowStore.set('selectedNewsId', news.id);
      }
    }));
  }

  if (searchEl) {
    offs.push(on(searchEl, 'input', '.search-input', () => {
      state.query = searchEl.value || '';
      renderArticles();
    }));
  }

  offs.push(on(root, 'click', '.oil-widget', () => {
    if (state.featured) selectProduct(state.featured);
  }));

  const renderFeatured = (product) => {
    if (!product) return;
    state.featured = product;
    const widget = qs('.oil-widget', root);
    if (!widget) return;
    setText(qs('.widget-title', widget), product.name || 'Komoditi');
    setText(qs('.widget-price', widget), rupiah(product.price));
    const pr = profitRange(product);
    const change = qs('.widget-change', widget);
    if (change) {
      change.textContent = `${pr.pctMax >= 0 ? '▲' : '▼'} ${pr.headline}`;
      change.classList.toggle('text-green', pr.pctMax >= 0);
    }
    const icon = qs('.widget-icon', widget);
    if (icon) {
      const src = mediaUrl(product.image) || WIDGET_DEFAULT_ICON;
      icon.onerror = () => { icon.onerror = null; icon.src = WIDGET_DEFAULT_ICON; };
      if (icon.getAttribute('src') !== src) icon.src = src;
      icon.alt = product.name || 'Komoditi';
    }
  };

  const showFeaturedAt = (index) => {
    const products = state.products;
    if (!products.length) return;
    featuredIndex = ((index % products.length) + products.length) % products.length;
    renderFeatured(products[featuredIndex]);
  };

  const stopFeaturedRotation = () => {
    if (featuredTimer) clearInterval(featuredTimer);
    featuredTimer = null;
    if (featuredSwapTimer) clearTimeout(featuredSwapTimer);
    featuredSwapTimer = null;
  };

  const startFeaturedRotation = () => {
    if (featuredTimer) clearInterval(featuredTimer);
    if (state.products.length <= 1) return;
    // Rotate through every product so the widget does not stay stuck on one.
    featuredTimer = setInterval(() => {
      if (!featuredTimer || document.hidden) return;
      const widget = qs('.oil-widget', root);
      const next = (featuredIndex + 1) % state.products.length;
      if (!widget) {
        showFeaturedAt(next);
        return;
      }
      widget.classList.add('is-swapping');
      if (featuredSwapTimer) clearTimeout(featuredSwapTimer);
      featuredSwapTimer = setTimeout(() => {
        featuredSwapTimer = null;
        if (!featuredTimer) return;
        showFeaturedAt(next);
        widget.classList.remove('is-swapping');
      }, WIDGET_FADE_MS);
    }, WIDGET_ROTATE_MS);
  };

  (async () => {
    const { signal } = ctx;
    const [account, today, investData, newsData, catData, productData, missionData] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'beranda:account'),
      safe(() => api.get('/api/auth/balance-statistics/today/', { signal }), null, 'beranda:today'),
      safe(() => fetchAll('/api/investments/', { signal }), [], 'beranda:investments'),
      safe(() => fetchAll('/api/news/', { signal }), null, 'beranda:news'),
      safe(() => api.get('/api/news-categories/', { signal }), null, 'beranda:cats'),
      safe(() => api.get('/api/products/', { signal }), null, 'beranda:products'),
      safe(() => api.get('/api/missions/', { signal }), null, 'beranda:missions'),
    ]);
    if (signal.aborted) return;

    if (account) {
      syncUser(account);
      const avatar = qs('.site-header .avatar', root);
      applyUserAvatar(avatar, account);
      const username = account.username || '';
      setText(qs('.site-header .username', root), flowStore.get('hideUsername') ? maskName(username) : `@${username}`);
      const first = String(account.full_name || username).trim().split(/\s+/)[0] || '';
      setText(qs('.site-header .greeting', root), first ? `${greeting()}, ${first}` : greeting());

      const investments = asList(investData);
      // Margin open = profit already earned from hold/auto products.
      const marginProfit = investments.reduce((sum, inv) => {
        const method = String(inv.profit_method || '').toLowerCase();
        if (method !== 'hold' && method !== 'auto') return sum;
        return sum + toNumber(inv.total_claimed_profit);
      }, 0);
      // Dipakai posisi = total nominal of every product already purchased.
      const usedPosition = investments.reduce((sum, inv) => sum + toNumber(inv.total_amount), 0);

      const rows = qsa('.balance-content > .balance-row', root);
      if (rows[0]) setText(qs('.row-value', rows[0]), signedRupiah(account.balance_deposit ?? 0));
      if (rows[1]) setText(qs('.row-value', rows[1]), signedRupiah(marginProfit));
      if (rows[2]) setText(qs('.row-value', rows[2]), rupiah(usedPosition));
      if (rows[3]) setText(qs('.row-value', rows[3]), rupiah(account.balance ?? 0));

      // Total keseluruhan = jumlah 4 baris di atas (isi ulang + margin open +
      // dipakai posisi + tersedia); balance_hold tidak ditampilkan ke user.
      const total = toNumber(account.balance_deposit) + marginProfit + usedPosition + toNumber(account.balance);
      setText(qs('.main-amount', root), rupiah(total));
      const sub = qs('.main-subtitle span', root);
      if (sub) {
        const income = toNumber(today?.total_income ?? 0);
        sub.textContent = `${signedRupiah(income)} hari ini`;
        sub.classList.toggle('text-green', income >= 0);
        sub.classList.toggle('text-red', income < 0);
      }
    }

    state.articles = asList(newsData);
    state.categories = asList(catData);
    if (!state.categories.length && state.articles.length) {
      const seen = new Set();
      for (const n of state.articles) {
        const name = n.category_name;
        if (name && !seen.has(name)) {
          seen.add(name);
          state.categories.push({ name });
        }
      }
    }
    setupTabs(state.categories);
    renderArticles();
    if (state.articles[0]) {
      const snippet = qs('.article-snippet .snippet-text', root);
      if (snippet) snippet.textContent = state.articles[0].title || '';
    }

    state.products = asList(productData);
    const initialFeatured = pickFeaturedProduct(state.products);
    if (initialFeatured) {
      showFeaturedAt(Math.max(0, state.products.indexOf(initialFeatured)));
      startFeaturedRotation();
    }

    const mission = pickUnfinishedMission(asList(missionData));
    if (mission) {
      setText(qs('.challenge-card .challenge-title', root), mission.title || 'Tantangan harian');
      const desc = qs('.challenge-card .challenge-desc', root);
      if (desc) desc.textContent = mission.description || mission.title || '';
    }
  })();

  return {
    handlers: {
      picked(el) {
        if (!el.classList.contains('tab')) return;
        const label = (el.querySelector('span')?.textContent || el.textContent || '').trim();
        state.activeTab = label || 'Semua';
        const indicator = tabsEl ? qs('.tab-indicator', tabsEl) : null;
        if (indicator && !el.contains(indicator)) el.appendChild(indicator);
        renderArticles();
      },
    },
    cleanup() {
      stopFeaturedRotation();
      offs.forEach((fn) => fn());
    },
  };
}

// ---------------------------------------------------------------------------
// Komoditi (market list)
// ---------------------------------------------------------------------------

const STOCK_MAX = 900;

const productCategory = (p) => String((p && p.golongan) || '').trim() || 'Lainnya';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Deterministic pseudo-random generator so each product gets a stable
// fallback 7-day walk when the backend chart API has no series.
function seededRandom(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function syntheticSeries(product, count = 14, volatility = 0.03, salt = '') {
  const price = toNumber(product && product.price);
  if (!(price > 0)) return [];
  const key = `${(product && product.id) || ''}:${(product && product.name) || ''}${salt ? `:${salt}` : ''}`;
  let seed = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    seed ^= key.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  const rand = seededRandom(seed);
  const raw = [];
  let v = 100;
  for (let i = 0; i < count; i += 1) {
    v *= 1 + (rand() - 0.48) * volatility;
    raw.push(v);
  }
  const last = raw[raw.length - 1] || 1;
  return raw.map((n) => (n / last) * price);
}

// Draw a compact candlestick chart (same 176x70 look as the static mock) into
// a card's `.chart-container`, hiding the placeholder image.
function drawCardChart(container, series, product) {
  if (!container) return;
  const pts = (series || []).filter((n) => n > 0);
  const data = pts.length >= 2 ? pts : syntheticSeries(product);
  if (data.length < 2) return;
  const img = qs('img', container);
  if (img) img.style.display = 'none';
  let svg = qs('svg.chart-svg', container);
  if (!svg) {
    svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'chart-svg');
    svg.setAttribute('viewBox', '0 0 176 70');
    svg.setAttribute('preserveAspectRatio', 'none');
    container.insertBefore(svg, container.firstChild);
  }
  svg.innerHTML = '';
  const W = 176;
  const H = 70;
  [17.5, 35, 52.5].forEach((y) => {
    const grid = document.createElementNS(SVG_NS, 'line');
    grid.setAttribute('x1', '0');
    grid.setAttribute('x2', String(W));
    grid.setAttribute('y1', String(y));
    grid.setAttribute('y2', String(y));
    grid.setAttribute('stroke', '#F1F5F9');
    grid.setAttribute('stroke-width', '1');
    svg.appendChild(grid);
  });
  const padY = 8;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || max * 0.02 || 1;
  const yOf = (v) => padY + (1 - (v - min) / span) * (H - padY * 2);
  const slot = W / data.length;
  const bodyW = Math.max(3, Math.min(7, slot * 0.5));
  data.forEach((close, i) => {
    const open = i === 0 ? close : data[i - 1];
    const color = close >= open ? '#16A34A' : '#DC2626';
    const cx = slot * (i + 0.5);
    const top = Math.max(open, close);
    const bot = Math.min(open, close);
    const wick = document.createElementNS(SVG_NS, 'line');
    wick.setAttribute('x1', cx.toFixed(1));
    wick.setAttribute('x2', cx.toFixed(1));
    wick.setAttribute('y1', yOf(top + span * 0.08).toFixed(1));
    wick.setAttribute('y2', yOf(bot - span * 0.08).toFixed(1));
    wick.setAttribute('stroke', color);
    wick.setAttribute('stroke-width', '1.2');
    const yTop = yOf(top);
    const yBot = yOf(bot);
    const body = document.createElementNS(SVG_NS, 'rect');
    body.setAttribute('x', (cx - bodyW / 2).toFixed(1));
    body.setAttribute('y', yTop.toFixed(1));
    body.setAttribute('width', bodyW.toFixed(1));
    body.setAttribute('height', Math.max(1.5, yBot - yTop).toFixed(1));
    body.setAttribute('rx', '1');
    body.setAttribute('fill', color);
    svg.appendChild(wick);
    svg.appendChild(body);
  });
}

export function bindKomoditi(root, ctx) {
  const state = { products: [], active: null, charts: new Map() };
  const section = qs('.instruments-section', root);
  const cardTpl = qs('.instrument-card', section || root);
  const pillsEl = qs('.category-pills', root);
  const pillTpl = qs('.pill', pillsEl || root);
  const offs = [];

  const fetchChart = async (p) => {
    const key = String(p.id);
    const entry = state.charts.get(key);
    if (!entry || entry.status !== 'idle') return;
    entry.status = 'loading';
    const data = await safe(() => api.get(`/api/products/${p.id}/chart/?days=7`, { signal: ctx.signal }), null, 'komoditi:chart');
    if (ctx.signal.aborted) return;
    entry.series = asList(data && data.series)
      .map((d) => toNumber(d.price_usd ?? d.price ?? d.value))
      .filter((n) => n > 0);
    entry.status = 'done';
    if (entry.series.length < 2) return;
    qsa('.instrument-card', section || root).forEach((card) => {
      if (card.dataset.productId !== key) return;
      drawCardChart(qs('.chart-container', card), entry.series, p);
    });
  };

  const renderCards = () => {
    if (!section || !cardTpl) return;
    const items = state.products.filter((p) => productCategory(p) === state.active);
    renderClones(section, cardTpl, items, (node, p) => {
      const price = toNumber(p.price);
      const pr = profitRange(p);
      node.dataset.productId = String(p.id);
      setText(qs('.icon-box', node), shortName(p.name));
      setText(qs('.name', node), p.name || '-');
      setText(qs('.ticker', node), p.specifications || p.golongan || '-');
      setText(qs('.desc', node), `${p.golongan || 'Komoditi'} · ${p.duration || 0} hari`);
      setText(qs('.price', node), rupiah(price));
      const change = qs('.change', node);
      if (change) {
        change.textContent = pr.headline;
        change.classList.toggle('positive', pr.pctMax >= 0);
        change.classList.toggle('negative', pr.pctMax < 0);
      }
      const chartBox = qs('.chart-container', node);
      if (chartBox) {
        const key = String(p.id);
        if (!state.charts.has(key)) state.charts.set(key, { status: 'idle', series: [] });
        const entry = state.charts.get(key);
        drawCardChart(chartBox, entry.series, p);
        fetchChart(p);
      }
      setText(qs('.chart-label', node), 'Pergerakan 7 hari');
      const stats = [
        ['Modal', rupiah(price)],
        ['Potensi profit', pr.min === pr.max ? signedRupiah(pr.max) : `${signedRupiah(pr.min)} - ${signedRupiah(pr.max)}`],
        ['Durasi', `${p.duration || 0} hari`],
      ];
      qsa('.stat-row', node).forEach((row, i) => {
        if (!stats[i]) {
          row.classList.add('sntr-hidden');
          return;
        }
        setText(qs('.stat-label', row), stats[i][0]);
        setText(qs('.stat-value', row), stats[i][1]);
      });
      const stock = Math.max(0, toNumber(p.stock));
      const stockEnabled = Boolean(p.stock_enabled);
      const soldOut = stockEnabled && stock <= 0;
      const availPct = stockEnabled
        ? Math.max(0, Math.min(100, Math.round((stock / STOCK_MAX) * 100)))
        : 100;
      const boughtPct = 100 - availPct;
      const labels = qs('.sentiment-labels', node);
      if (labels) {
        labels.innerHTML = '';
        const l1 = document.createElement('span');
        l1.textContent = 'Ketersediaan stok';
        const l2 = document.createElement('span');
        const g = document.createElement('span');
        g.className = 'text-green';
        g.textContent = `${boughtPct}% terbeli`;
        const r = document.createElement('span');
        r.className = 'text-red';
        r.textContent = `${availPct}% tersedia`;
        l2.appendChild(g);
        l2.appendChild(document.createTextNode(' · '));
        l2.appendChild(r);
        labels.appendChild(l1);
        labels.appendChild(l2);
      }
      const fill = qs('.sentiment-fill', node);
      if (fill) fill.style.width = `${boughtPct}%`;
      setText(qs('.info-box p', node), p.description || '');
      const action = qs('.btn-action', node);
      if (action) {
        action.textContent = soldOut ? 'Periode ini belum tersedia' : 'Lihat instrumen';
        action.disabled = soldOut;
        action.classList.toggle('is-unavailable', soldOut);
      }
    }, { emptyText: 'Belum ada instrumen untuk kategori ini.' });
  };

  const setupPills = () => {
    if (!pillsEl || !pillTpl) return;
    // Keep the backend product order (oldest product id first) so the
    // category of the first product sits in front instead of A-Z.
    const keyOf = (p) => {
      const id = toNumber(p && p.id);
      const ts = Date.parse((p && p.created_at) || '') || 0;
      return { id: id > 0 ? id : Infinity, ts };
    };
    const ordered = state.products.slice().sort((a, b) => {
      const ka = keyOf(a);
      const kb = keyOf(b);
      if (ka.id !== kb.id) return ka.id - kb.id;
      return ka.ts - kb.ts;
    });
    const counts = new Map();
    for (const p of ordered) {
      const g = productCategory(p);
      counts.set(g, (counts.get(g) || 0) + 1);
    }
    const items = [...counts.entries()].map(([label, count]) => ({ label, count }));
    if (!items.some((item) => item.label === state.active)) {
      state.active = items.length ? items[0].label : null;
    }
    renderClones(pillsEl, pillTpl, items, (node, item) => {
      node.classList.toggle('active', item.label === state.active);
      node.dataset.category = item.label;
      const label = qs('.pill-name', node);
      const count = qs('.pill-count', node);
      if (label) label.textContent = item.label;
      if (count) count.textContent = `${item.count} penawaran`;
    });
  };

  if (section) {
    offs.push(on(section, 'click', '.instrument-card', (e, el) => {
      const id = Number(el.dataset.productId || 0);
      const p = state.products.find((x) => Number(x.id) === id);
      if (p) selectProduct(p);
    }));
  }

  (async () => {
    const { signal } = ctx;
    const [account, products, investData] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'komoditi:account'),
      safe(() => fetchAll('/api/products/', { signal }), [], 'komoditi:products'),
      safe(() => fetchAll('/api/investments/', { signal }), null, 'komoditi:investments'),
    ]);
    if (signal.aborted) return;
    const vals = qsa('.wallet-card .balance-value', root);
    if (account) {
      syncUser(account);
      // Saldo tersedia = withdrawable balance; saldo isi ulang = deposit balance.
      if (vals[0]) vals[0].textContent = rupiah(account.balance ?? 0);
      if (vals[2]) vals[2].textContent = rupiah(account.balance_deposit ?? 0);
    }
    if (investData !== null) {
      const active = asList(investData).filter((inv) => String(inv.status || '').toUpperCase() === 'ACTIVE');
      // Dipakai di posisi = total nominal of ACTIVE products only.
      const activeInvested = active.reduce((sum, inv) => sum + toNumber(inv.total_amount), 0);
      if (vals[1]) vals[1].textContent = rupiah(activeInvested);
      // Posisi saya saat ini = number of ACTIVE products.
      if (vals[3]) vals[3].textContent = `${active.length} komoditi`;
    }
    state.products = products;
    setupPills();
    renderCards();
  })();

  return {
    handlers: {
      picked(el) {
        if (!el.classList.contains('pill')) return;
        const labelEl = qs('.pill-name', el) || el;
        const label = (el.dataset.category || labelEl.textContent || '').trim();
        if (!label) return;
        state.active = label;
        renderCards();
      },
    },
    cleanup() {
      offs.forEach((fn) => fn());
    },
  };
}

// ---------------------------------------------------------------------------
// Landing (featured commodities)
// ---------------------------------------------------------------------------

const LANDING_CARD_COUNT = 4;
const LANDING_DEFAULT_ICON = '/images/02e301af1f1502824912a164bb7cd8d9502c7a2a.png';
// /api/products/ requires a signed-in session, so guests get this snapshot of
// the live catalogue picks (the same 4 instruments pickLandingProducts selects).
const LANDING_GUEST_PRODUCTS = [
  { id: 211, name: 'GC1!', specifications: 'Gold Futures', golongan: 'Futures', price: 1500000, profit_type: 'fixed', profit_rate: 600000, duration: 3 },
  { id: 209, name: 'SIL1!', specifications: 'Micro Silver Futures', golongan: 'Futures', price: 400000, profit_type: 'fixed', profit_rate: 165000, duration: 3 },
  { id: 213, name: 'CL1!', specifications: 'Light Crude Oil Futures', golongan: 'Futures', price: 5000000, profit_type: 'fixed', profit_rate: 2165000, duration: 3 },
  { id: 212, name: 'HG1!', specifications: 'Copper Futures', golongan: 'Futures', price: 2600000, profit_type: 'fixed', profit_rate: 1008000, duration: 3 },
];
// Marketing grid highlights the classic commodity themes in order; anything
// unmatched is filled from the live catalogue so the grid is always real data.
const LANDING_PICKS = [
  /gold|emas|xau/i,
  /silver|perak|xag/i,
  /crude|oil|minyak|wti|brent/i,
  /gas|copper|tembaga/i,
];

function pickLandingProducts(products) {
  const list = Array.isArray(products) ? products : [];
  const picked = [];
  for (const re of LANDING_PICKS) {
    if (picked.length >= LANDING_CARD_COUNT) break;
    const hit = list.find(
      (p) => !picked.includes(p) && re.test(`${p.name || ''} ${p.specifications || ''} ${p.golongan || ''}`),
    );
    if (hit) picked.push(hit);
  }
  for (const p of list) {
    if (picked.length >= LANDING_CARD_COUNT) break;
    if (!picked.includes(p)) picked.push(p);
  }
  return picked.slice(0, LANDING_CARD_COUNT);
}

// 127x34 area chart matching the landing card mock, drawn from the live
// series (or the deterministic price-based fallback when the API has none).
function drawLandingChart(container, series, gradId) {
  if (!container) return;
  const pts = (series || []).filter((n) => n > 0);
  if (pts.length < 2) return;
  let svg = qs('svg.comm-chart-svg', container);
  if (!svg) {
    svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'comm-chart-svg');
    svg.setAttribute('viewBox', '0 0 127 34');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    container.appendChild(svg);
  }
  svg.innerHTML = '';
  const W = 127;
  const H = 34;
  const padTop = 4;
  const padBottom = 4;
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const span = max - min || max * 0.02 || 1;
  const xOf = (i) => (i / (pts.length - 1)) * W;
  const yOf = (v) => padTop + (1 - (v - min) / span) * (H - padTop - padBottom);
  const coords = pts.map((v, i) => `${xOf(i).toFixed(2)} ${yOf(v).toFixed(2)}`);
  const lineD = `M${coords.join(' L')}`;
  const areaD = `${lineD} L${W} ${H} L0 ${H} Z`;

  const defs = document.createElementNS(SVG_NS, 'defs');
  const grad = document.createElementNS(SVG_NS, 'linearGradient');
  grad.setAttribute('id', gradId);
  grad.setAttribute('x1', '0');
  grad.setAttribute('y1', String(padTop));
  grad.setAttribute('x2', '0');
  grad.setAttribute('y2', String(H));
  grad.setAttribute('gradientUnits', 'userSpaceOnUse');
  const stopTop = document.createElementNS(SVG_NS, 'stop');
  stopTop.setAttribute('stop-color', '#2563EB');
  stopTop.setAttribute('stop-opacity', '0.28');
  const stopBottom = document.createElementNS(SVG_NS, 'stop');
  stopBottom.setAttribute('offset', '1');
  stopBottom.setAttribute('stop-color', '#2563EB');
  stopBottom.setAttribute('stop-opacity', '0');
  grad.appendChild(stopTop);
  grad.appendChild(stopBottom);
  defs.appendChild(grad);
  svg.appendChild(defs);

  const area = document.createElementNS(SVG_NS, 'path');
  area.setAttribute('d', areaD);
  area.setAttribute('fill', `url(#${gradId})`);
  const line = document.createElementNS(SVG_NS, 'path');
  line.setAttribute('d', lineD);
  line.setAttribute('stroke', '#2563EB');
  line.setAttribute('stroke-width', '2');
  line.setAttribute('stroke-linecap', 'round');
  line.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(area);
  svg.appendChild(line);
}

async function loadLandingChart(product, node, chartBox, gradId, signal) {
  try {
    const data = await api.get(`/api/products/${product.id}/chart/?days=7`, { signal, auth: 'optional' });
    if (signal.aborted || !node.isConnected) return;
    const series = asList(data && data.series)
      .map((d) => toNumber(d.price_usd ?? d.price ?? d.value))
      .filter((n) => n > 0);
    if (series.length >= 2) drawLandingChart(chartBox, series, gradId);
  } catch {
    /* chart is optional: the fallback drawn from the product stays. */
  }
}

// Rebuilds #section-commodities. Signed-in users get live products from
// /api/products/; guests get the public snapshot so the section renders
// without auth (the product endpoint itself requires a session).
export function hydrateLandingCommodities(root, ctx) {
  const grid = qs('#section-commodities .commodity-grid', root);
  if (!grid) return null;
  const tpl = qs('.commodity-card', grid);
  if (!tpl) return null;
  let products = [];
  const offs = [
    on(grid, 'click', '.commodity-card', (e, el) => {
      const id = Number(el.dataset.productId || 0);
      const p = products.find((x) => Number(x.id) === id);
      if (p) selectProduct(p);
    }),
  ];
  const cleanup = () => offs.forEach((fn) => fn());
  const emptyText = 'Belum ada komoditi tersedia.';
  const render = (list, withLiveChart) => {
    products = Array.isArray(list) ? list : [];
    renderClones(
      grid,
      tpl,
      products,
      (node, p) => {
        const name = p.name || 'Komoditi';
        node.dataset.productId = String(p.id);
        const icon = qs('.comm-icon', node);
        if (icon) {
          const src = mediaUrl(p.image);
          icon.alt = name;
          icon.onerror = () => {
            icon.onerror = null;
            icon.src = LANDING_DEFAULT_ICON;
          };
          icon.src = src || LANDING_DEFAULT_ICON;
        }
        setText(qs('.comm-symbol', node), name);
        setText(qs('.comm-currency', node), p.specifications || p.golongan || 'Komoditi');
        const chartBox = qs('.comm-chart-container', node);
        if (chartBox) {
          const safeId = String(p.id).replace(/[^A-Za-z0-9_-]/g, '') || Math.random().toString(36).slice(2, 8);
          const gradId = `commChartGrad${safeId}`;
          drawLandingChart(chartBox, syntheticSeries(p), gradId);
          if (withLiveChart) loadLandingChart(p, node, chartBox, gradId, ctx.signal);
        }
      },
      { emptyText },
    );
  };
  if (!isLoggedIn()) {
    render(LANDING_GUEST_PRODUCTS, false);
    return cleanup;
  }
  (async () => {
    const { signal } = ctx;
    const data = await safe(
      () => api.get('/api/products/', { signal, auth: 'optional' }),
      null,
      'landing:products',
    );
    if (signal.aborted) return;
    render(pickLandingProducts(asList(data)), true);
  })();
  return cleanup;
}

// ---------------------------------------------------------------------------
// Detail komoditi
// ---------------------------------------------------------------------------

const CHART_TIME_DAYS = { '1J': 7, '1H': 7, '1M': 30, '1B': 90, '1T': 90, Semua: 90 };
// The chart API only knows the legacy crypto symbols and answers 400 for the
// newer commodity products, so each time tab gets a deterministic fallback
// walk (last point pinned to the product price). '1H' shares the same 14-point
// walk as the komoditi card sparkline so both views match.
const CHART_SYNTH_PROFILE = {
  '1J': { points: 12, vol: 0.008, salt: '1J' },
  '1H': { points: 14, vol: 0.03, salt: '' },
  '1M': { points: 28, vol: 0.045, salt: '1M' },
  '1B': { points: 32, vol: 0.07, salt: '1B' },
  '1T': { points: 44, vol: 0.12, salt: '1T' },
  Semua: { points: 56, vol: 0.18, salt: 'Semua' },
};
const CUSTOM_FIELD_COUNT = 10;
// Backend seed rows can still carry placeholder copy ("Lorem 1", ...); skip
// them so dummy text never reaches the detail grid.
const CUSTOM_FIELD_DUMMY_RE = /(\blorem\b|\bipsum\b|\bdolor sit\b|\bconsectetur\b|\badipiscing\b|@lorem|lorem26|lorem\.id|nama produk|tempat gambar|tempat banner|kategori [123]\b)/i;

// Rows for the detail grid beyond the fixed Modal/Bot items come from the
// backend custom fields (custom_field_N_title / custom_field_N_content).
// Strip bidi marks / odd spaces and keep titles sentence-cased so labels like
// "Mode Eksekusi" line up with the Figma labels ("Mode eksekusi").
function tidyFieldText(raw) {
  return String(raw ?? '')
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[\u00a0\u2000-\u200b\u202f\u205f\u2060\ufeff]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tidyFieldLabel(raw) {
  const s = tidyFieldText(raw);
  if (!s) return '';
  return s
    .split(' ')
    .map((w, i) => {
      if (i === 0) return w.charAt(0).toUpperCase() + w.slice(1);
      return /^[A-Z][a-z]+$/.test(w) ? w.toLowerCase() : w;
    })
    .join(' ');
}

function productCustomFields(p) {
  const rows = [];
  for (let i = 1; i <= CUSTOM_FIELD_COUNT; i += 1) {
    const title = tidyFieldLabel(p[`custom_field_${i}_title`]);
    const content = tidyFieldText(p[`custom_field_${i}_content`]);
    if (!title && !content) continue;
    if (CUSTOM_FIELD_DUMMY_RE.test(title) || CUSTOM_FIELD_DUMMY_RE.test(content)) continue;
    rows.push({ label: title || `Info ${i}`, value: content || '-' });
  }
  return rows;
}

export function bindDetailKomoditi(root, ctx) {
  const state = { product: null, series: [], days: 7, timeLabel: '1H', seq: 0 };
  const saved = flowStore.get('selectedProduct') || null;
  const activeBtn = qs('.time-btn.active', root) || qs('.time-btn', root);
  if (activeBtn) {
    state.timeLabel = (activeBtn.textContent || '').trim() || state.timeLabel;
    state.days = CHART_TIME_DAYS[state.timeLabel] || state.days;
  }

  const chartPoints = () => state.series
    .map((d) => toNumber(d.price_usd ?? d.price ?? d.value))
    .filter((n) => n > 0);

  const drawChart = () => {
    const els = qs('.chart-elements', root);
    const p = state.product;
    if (!els || !p) return;
    // Hide the static candlestick mock only; grid lines, price pin line and
    // the green badge stay visible and get repositioned below.
    qsa('img.chart-candle', els).forEach((img) => { img.style.display = 'none'; });

    const W = 266.67;
    const topLine = 32.78;
    const botLine = 152.78;
    const price = toNumber(p.price);
    let pts = chartPoints();
    if (pts.length >= 2) {
      // Backend series (USD) -> rescale so the latest point = product price.
      const last = pts[pts.length - 1];
      const scale = last > 0 ? price / last : 1;
      pts = pts.map((n) => n * scale);
    } else {
      const profile = CHART_SYNTH_PROFILE[state.timeLabel] || CHART_SYNTH_PROFILE['1H'];
      pts = syntheticSeries(p, profile.points, profile.vol, profile.salt);
    }
    if (pts.length < 2) return;

    let max = Math.max(...pts);
    let min = Math.min(...pts);
    if (max <= min) {
      const bump = max * 0.01 || 1;
      min -= bump;
      max += bump;
    }
    const padX = 4;
    const yOf = (v) => topLine + (1 - (v - min) / (max - min)) * (botLine - topLine);
    const xOf = (i) => padX + (i / (pts.length - 1)) * (W - padX * 2);

    let svg = qs('svg.sntr-chart-svg', els);
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'sntr-chart-svg');
      svg.setAttribute('viewBox', `0 0 ${W} 190`);
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:190px;overflow:visible;`;
      els.insertBefore(svg, els.firstChild);
    }
    svg.innerHTML = '';
    const ns = 'http://www.w3.org/2000/svg';
    const slot = (W - padX * 2) / pts.length;
    const bodyW = Math.max(1.4, Math.min(5, slot * 0.55));
    pts.forEach((close, i) => {
      const open = i === 0 ? close : pts[i - 1];
      const color = close >= open ? '#16A34A' : '#DC2626';
      const cx = xOf(i);
      const yTop = yOf(Math.max(open, close));
      const yBot = yOf(Math.min(open, close));
      const wick = document.createElementNS(ns, 'line');
      wick.setAttribute('x1', cx.toFixed(1));
      wick.setAttribute('x2', cx.toFixed(1));
      wick.setAttribute('y1', Math.max(0, yTop - 2).toFixed(1));
      wick.setAttribute('y2', Math.min(190, yBot + 2).toFixed(1));
      wick.setAttribute('stroke', color);
      wick.setAttribute('stroke-width', '1');
      const body = document.createElementNS(ns, 'rect');
      body.setAttribute('x', (cx - bodyW / 2).toFixed(1));
      body.setAttribute('y', yTop.toFixed(1));
      body.setAttribute('width', bodyW.toFixed(1));
      body.setAttribute('height', Math.max(1.2, yBot - yTop).toFixed(1));
      body.setAttribute('rx', '0.6');
      body.setAttribute('fill', color);
      svg.appendChild(wick);
      svg.appendChild(body);
    });

    // Keep the dashed current-price line and the green badge on the latest
    // price level inside the grid.
    const priceY = yOf(pts[pts.length - 1]);
    const priceLine = qs('img.chart-price-line', els);
    if (priceLine) {
      priceLine.style.display = '';
      priceLine.style.top = `${(priceY - 0.44).toFixed(2)}px`;
    }
    const badge = qs('img.chart-price-badge', els);
    if (badge) {
      badge.style.display = '';
      badge.style.top = `${(priceY - 8).toFixed(2)}px`;
    }
    const curLabel = qs('.current-price-label', els);
    if (curLabel) {
      curLabel.style.display = '';
      curLabel.style.top = `${(priceY - 4.84).toFixed(2)}px`;
    }

    qsa('.y-label', els).forEach((lab, i) => {
      lab.textContent = numberID(max - ((max - min) * i) / 3);
    });
    setText(curLabel, numberID(price));
  };

  const render = () => {
    const p = state.product;
    if (!p) return;
    const price = toNumber(p.price);
    const pr = profitRange(p);
    const spec = p.specifications || 'Komoditi';
    const gol = p.golongan || '';

    setText(qs('.asset-icon', root), shortName(p.name));
    setText(qs('.asset-title h1', root), p.name || '-');
    setText(qs('.asset-title p', root), gol ? `${spec} · ${gol}` : spec);
    setText(qs('.main-price', root), rupiah(price));
    const badge = qs('.price-row .badge', root);
    if (badge) {
      badge.textContent = pr.headline;
      badge.classList.toggle('positive', pr.pctMax >= 0);
      badge.classList.toggle('negative', pr.pctMax < 0);
    }
    setText(qs('.daily-gain', root), `+${rupiah(pr.max)} net gains per day`);
    setText(qs('.action-price', root), rupiah(price));

    const grid = qs('.details-grid', root);
    const gridTpl = grid ? qs('.detail-item', grid) : null;
    if (grid && gridTpl) {
      const rows = [
        { label: 'Modal aktivasi', value: rupiah(price) },
        { label: 'Bot tersedia', value: p.stock_enabled ? numberID(p.stock ?? 0) : 'Tersedia' },
        ...productCustomFields(p),
      ];
      renderClones(grid, gridTpl, rows, (node, row) => {
        setText(qs('.detail-label', node), row.label);
        setText(qs('.detail-value', node), row.value);
      });
    }

    setText(qs('#section-about .section-title', root), `Tentang ${p.name || 'Komoditi'}`);
    setText(qs('#section-about .about-panel p', root), p.description || '');
  };

  const loadChart = async (days, label = state.timeLabel) => {
    const p = state.product;
    if (!p) return;
    state.days = days;
    state.timeLabel = label;
    const seq = ++state.seq;
    // Draw the fallback (or previous) series immediately so a tab switch
    // reacts at once, then swap in backend data when the API returns one.
    state.series = [];
    drawChart();
    const data = await safe(() => api.get(`/api/products/${p.id}/chart/?days=${days}`, { signal: ctx.signal }), null, 'detail:chart');
    if (ctx.signal.aborted || seq !== state.seq) return;
    const series = asList(data && data.series);
    if (series.length < 2) return;
    state.series = series;
    drawChart();
  };

  (async () => {
    const { signal } = ctx;
    const id = Number(flowStore.get('selectedProductId') || (saved && saved.id) || ctx.query.get('id') || 0);
    let product = null;
    if (id) {
      product = await safe(() => api.get(`/api/products/${id}/`, { signal }), null, 'detail:product');
    }
    if (!product) {
      const list = await safe(() => api.get('/api/products/', { signal }), [], 'detail:list');
      const first = asList(list)[0] || null;
      if (first) {
        // The list serializer omits custom_field_*; pull the detail payload so
        // the Rincian harga grid is complete on direct opens as well.
        product = (await safe(() => api.get(`/api/products/${first.id}/`, { signal }), null, 'detail:product')) || first;
      }
    }
    if (signal.aborted || !product) return;
    state.product = product;
    flowStore.set('selectedProduct', productPayload(product));
    flowStore.set('selectedProductId', product.id);
    render();
    loadChart(state.days, state.timeLabel);
  })();

  return {
    handlers: {
      picked(el) {
        if (!el.classList.contains('time-btn')) return;
        const label = (el.textContent || '').trim();
        const days = CHART_TIME_DAYS[label] || 7;
        loadChart(days, label);
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Konfirmasi pembayaran (purchase confirmation)
// ---------------------------------------------------------------------------

export function bindKonfirmasiPembayaran(root, ctx) {
  let product = flowStore.get('selectedProduct') || null;
  let account = null;

  // Stepper hanya tampilan: jumlah pembelian per nota selalu 1.
  const update = () => {
    const p = product;
    if (!p) return;
    const price = toNumber(p.price);
    const pr = profitRange(p);

    setText(qs('.nominal-value', root), rupiah(price));
    setText(qs('.percentage-pill', root), pr.headline);
    setText(qs('.step-value', root), '1');
    setText(qs('.helper-text', root), 'Minimal 1 pembelian dalam satu nota');

    const days = Math.max(1, toNumber(p.duration));
    const pillText = (min, max) => {
      const a = rupiah(min);
      const b = rupiah(max);
      return a === b ? a : `${a} - ${b}`;
    };
    const gainVals = qsa('.gains-card .gain-value-pill', root);
    if (gainVals[0]) gainVals[0].textContent = pillText(pr.min, pr.max);
    if (gainVals[1]) gainVals[1].textContent = pillText(pr.min * days, pr.max * days);

    const rows = qsa('.details-card .detail-row', root);
    if (rows[0]) setText(qs('.detail-val', rows[0]), rupiah(price));
    if (rows[1]) setText(qs('.detail-val', rows[1]), '1');
    if (rows[2]) setText(qs('.detail-val', rows[2]), rupiah(price));

    if (account) {
      const source = String(p.balance_source || 'balance').toLowerCase();
      const available = source === 'balance_deposit' ? account.balance_deposit : account.balance;
      setText(qs('.bottom-bar .balance-val', root), rupiah(available ?? 0));
    }
  };

  const renderHeader = () => {
    const p = product;
    if (!p) return;
    const spec = p.specifications || 'Komoditi';
    const gol = p.golongan || '';
    setText(qs('.icon-badge', root), shortName(p.name));
    setText(qs('.title-container .title', root), `Transaksi ${p.name || ''}`.trim());
    setText(qs('.title-container .subtitle', root), gol ? `${spec} · ${gol}` : spec);
  };

  (async () => {
    const { signal } = ctx;
    const pid = Number((product && product.id) || flowStore.get('selectedProductId') || 0);
    const [detail, acc] = await Promise.all([
      pid ? safe(() => api.get(`/api/products/${pid}/`, { signal }), null, 'konfirmasi:product') : Promise.resolve(null),
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'konfirmasi:account'),
    ]);
    if (signal.aborted) return;
    if (detail) {
      product = { ...(product || {}), ...productPayload(detail) };
      flowStore.set('selectedProduct', product);
    }
    account = acc;
    if (!product) {
      ctx.showToast('Pilih instrumen terlebih dahulu');
      ctx.go('/komoditi');
      return;
    }
    renderHeader();
    update();
  })();
}

// ---------------------------------------------------------------------------
// Komoditas saya (v1 & v2 share the same data flow)
// ---------------------------------------------------------------------------

function setLegendTextV2(item, text) {
  if (!item) return;
  [...item.childNodes].forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) n.remove();
  });
  item.appendChild(document.createTextNode(text));
}

function renderDistribution(root, variant, active) {
  const groups = new Map();
  for (const inv of active) {
    const key = inv.product_golongan || 'Lainnya';
    groups.set(key, (groups.get(key) || 0) + toNumber(inv.total_amount));
  }
  const entries = [...groups.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const total = entries.reduce((sum, e) => sum + e[1], 0) || 1;
  if (variant === 'v1') {
    const card = qs('.distribution-card', root);
    const bar = card ? qs('.progress-bar', card) : null;
    const legendRow = card ? qs('.legend-row', card) : null;
    let emptyEl = card ? qs('.distribution-empty', card) : null;
    if (!entries.length) {
      if (bar) bar.style.display = 'none';
      if (legendRow) legendRow.style.display = 'none';
      if (card && !emptyEl) {
        emptyEl = document.createElement('div');
        emptyEl.className = 'distribution-empty';
        emptyEl.textContent = 'Belum ada data transaksi';
        card.appendChild(emptyEl);
      }
      return;
    }
    if (bar) bar.style.display = '';
    if (legendRow) legendRow.style.display = '';
    if (emptyEl) emptyEl.remove();
    const segs = qsa('.distribution-card .progress-segment', root);
    const legs = qsa('.distribution-card .legend-item', root);
    segs.forEach((seg, i) => {
      if (entries[i]) {
        seg.style.display = '';
        seg.style.flex = String(Math.max(0.2, (entries[i][1] / total) * 3));
      } else {
        seg.style.display = 'none';
      }
    });
    legs.forEach((item, i) => {
      if (entries[i]) {
        item.style.display = '';
        setText(qs('.legend-text', item), entries[i][0]);
      } else {
        item.style.display = 'none';
      }
    });
  } else {
    const card = qs('.sebaran-card', root);
    const bar = card ? qs('.progress-bar', card) : null;
    const legend = card ? qs('.legend', card) : null;
    let emptyEl = card ? qs('.distribution-empty', card) : null;
    if (!entries.length) {
      if (bar) bar.style.display = 'none';
      if (legend) legend.style.display = 'none';
      if (card && !emptyEl) {
        emptyEl = document.createElement('div');
        emptyEl.className = 'distribution-empty';
        emptyEl.textContent = 'Belum ada data transaksi';
        card.appendChild(emptyEl);
      }
      return;
    }
    if (bar) bar.style.display = '';
    if (legend) legend.style.display = '';
    if (emptyEl) emptyEl.remove();
    const segs = qsa('.sebaran-card .progress-bar > div', root);
    const legs = qsa('.sebaran-card .legend-item', root);
    segs.forEach((seg, i) => {
      if (entries[i]) {
        seg.style.display = '';
        seg.style.width = `${Math.max(4, Math.round((entries[i][1] / total) * 100))}%`;
      } else {
        seg.style.display = 'none';
      }
    });
    legs.forEach((item, i) => {
      if (entries[i]) {
        item.style.display = '';
        setLegendTextV2(item, entries[i][0]);
      } else {
        item.style.display = 'none';
      }
    });
  }
}

function bindKomoditasSaya(root, ctx, variant) {
  const state = { all: [], tab: 'active' };
  const offs = [];

  const activeList = () => state.all.filter((inv) => String(inv.status || '').toUpperCase() === 'ACTIVE');
  const closedList = () => state.all.filter((inv) => String(inv.status || '').toUpperCase() !== 'ACTIVE');

  const renderSummary = () => {
    const active = activeList();
    const closed = closedList();
    const totalValue = active.reduce((sum, inv) => sum + toNumber(inv.total_amount), 0);
    const realized = state.all.reduce((sum, inv) => sum + toNumber(inv.total_claimed_profit), 0);
    if (variant === 'v1') {
      setText(qs('.main-stats-card .stat-value-large', root), rupiah(totalValue));
      setText(qs('.main-stats-card .stat-value-green', root), signedRupiah(realized));
      setText(qs('.main-stats-card .stat-value-dark', root), `${active.length} komoditi`);
    } else {
      setText(qs('.summary-card .text-2xl', root), rupiah(totalValue));
      setText(qs('.summary-card .text-green-600', root), signedRupiah(realized));
      setText(qs('.summary-card .text-slate-900.font-bold.text-base.mt-1', root), `${active.length} komoditi`);
    }
    renderDistribution(root, variant, active);
    return { active, closed };
  };

  const renderTabs = (counts) => {
    const defs = [
      { key: 'active', label: 'Posisi terbuka', count: counts.active.length },
      { key: 'closed', label: 'Sudah ditutup', count: counts.closed.length },
    ];
    if (variant === 'v1') {
      const wrap = qs('.tabs-container', root);
      const tpl = qs('.tab-item', wrap || root);
      if (!wrap || !tpl) return;
      renderClones(wrap, tpl, defs, (node, d) => {
        const on_ = d.key === state.tab;
        node.classList.toggle('active', on_);
        node.classList.toggle('inactive', false);
        setText(qs('.tab-text', node), d.label);
        const badge = qs('.tab-badge', node);
        if (badge) {
          badge.textContent = String(d.count);
          badge.classList.toggle('active-badge', on_);
          badge.classList.toggle('inactive-badge', !on_);
        }
      });
    } else {
      const wrap = qs('#section-tabs .glass-card', root);
      const tpl = qs('.tab', wrap || root);
      if (!wrap || !tpl) return;
      renderClones(wrap, tpl, defs, (node, d) => {
        const on_ = d.key === state.tab;
        node.classList.toggle('active', on_);
        const spans = qsa('span', node);
        if (spans[0]) {
          spans[0].textContent = d.label;
          spans[0].className = on_ ? 'text-white text-base' : 'text-slate-500 text-base';
        }
        if (spans[1]) {
          spans[1].textContent = String(d.count);
          spans[1].className = on_ ? 'badge bg-white-18 text-white' : 'badge bg-white-70 text-slate-500';
        }
      });
    }
  };

  const cardMapV1 = (node, inv) => {
    const claimed = toNumber(inv.total_claimed_profit);
    const amount = toNumber(inv.total_amount);
    const potential = toNumber(inv.total_potential_profit);
    const projected = amount + potential;
    const progress = potential > 0 ? Math.min(1, claimed / potential) : 0;
    node.dataset.investmentId = String(inv.id);
    setText(qs('.icon-text', node), shortName(inv.product_name));
    setText(qs('.product-name', node), inv.product_name || '-');
    setText(qs('.tag-buy', node), 'Beli');
    setText(qs('.product-desc', node), `${inv.product_specification || inv.product_name || ''} · ${inv.product_golongan || ''}`);
    setText(qs('.price-val', node), signedRupiah(claimed));
    setText(qs('.price-pct', node), pct(amount ? (claimed / amount) * 100 : 0, { signed: false }));
    const labels = qsa('.slider-labels span', node);
    if (labels[0]) labels[0].textContent = `Batas minimal ${numberID(amount)}`;
    if (labels[1]) labels[1].textContent = `Batas maksimal ${numberID(projected)}`;
    const pos = `${Math.round(progress * 100)}%`;
    const thumb = qs('.slider-thumb', node);
    if (thumb) thumb.style.left = pos;
    const line = qs('.slider-thumb-line', node);
    if (line) line.style.left = pos;
    const values = [
      rupiah(amount),
      rupiah(projected),
      String(inv.status || '').toUpperCase() === 'ACTIVE' ? `${inv.remaining_days ?? 0} hari` : '-',
      inv.product_name || '-',
      rupiah(amount),
      inv.created_at ? dayMonthTime(inv.created_at) : '-',
    ];
    qsa('.grid-item', node).forEach((item, i) => {
      if (values[i] !== undefined) setText(qs('.grid-val', item), values[i]);
    });
  };

  const statusText = (inv) => {
    const st = String(inv.status || '').toUpperCase();
    if (st === 'COMPLETED') return 'Ambil untung tercapai';
    if (st === 'CANCELLED') return 'Dibatalkan';
    if (st === 'EXPIRED') return 'Kedaluwarsa';
    return 'Sedang berjalan';
  };

  const cardMapV2 = (node, inv) => {
    const claimed = toNumber(inv.total_claimed_profit);
    const amount = toNumber(inv.total_amount);
    const potential = toNumber(inv.total_potential_profit);
    const projected = amount + potential;
    const closed = String(inv.status || '').toUpperCase() !== 'ACTIVE';
    node.dataset.investmentId = String(inv.id);

    setText(qs('.w-10 span', node), shortName(inv.product_name));
    const nameEl = qs('.text-slate-900.font-bold.text-lg', node);
    setText(nameEl, inv.product_name || '-');
    const titleRow = nameEl ? nameEl.parentElement : null;
    const statusBadge = titleRow ? qsa('span', titleRow)[1] : null;
    if (statusBadge) statusBadge.textContent = closed ? 'Selesai' : 'Beli';
    setText(qs('.text-slate-400.text-sm.mt-0-5', node), `${inv.product_specification || inv.product_name || ''} · ${inv.product_golongan || ''}`);
    setText(qs('.text-green-600.font-bold.text-base', node), signedRupiah(claimed));
    const pctBadge = qs('.flex-col.items-end .text-green-700', node);
    if (pctBadge) pctBadge.textContent = pct(amount ? (claimed / amount) * 100 : 0, { signed: false });

    const values = [
      rupiah(amount),
      rupiah(projected),
      !closed ? `${inv.remaining_days ?? 0} hari` : '-',
      inv.product_name || '-',
      rupiah(amount),
      closed ? dayMonthTime(inv.updated_at || inv.expires_at) : (inv.expires_at ? dayMonthTime(inv.expires_at) : '-'),
    ];
    qsa('.grid.grid-cols-3 > div', node).forEach((item, i) => {
      const spans = qsa('span', item);
      if (values[i] !== undefined && spans[1]) spans[1].textContent = values[i];
    });
    const footer = qs('.bg-slate-50 span', node);
    if (footer) footer.textContent = closed ? statusText(inv) : 'Sedang berjalan';
  };

  const renderCards = (lists) => {
    if (variant === 'v1') {
      const container = qs('#section-product-details', root);
      const tpl = qs('.product-card', container || root);
      const items = state.tab === 'closed' ? lists.closed : lists.active;
      renderClones(container, tpl, items, cardMapV1, {
        emptyText: state.tab === 'closed' ? 'Belum ada posisi yang ditutup.' : 'Belum ada posisi terbuka. Yuk mulai transaksi di menu Instrumen.',
      });
    } else {
      const container = qs('#section-product', root);
      const tpl = qs('.product-card', container || root);
      const items = state.tab === 'closed' ? lists.closed : lists.active;
      renderClones(container, tpl, items, cardMapV2, {
        emptyText: state.tab === 'closed' ? 'Belum ada posisi yang ditutup.' : 'Belum ada posisi terbuka. Yuk mulai transaksi di menu Instrumen.',
      });
    }
  };

  const renderAll = () => {
    const lists = renderSummary();
    renderTabs(lists);
    renderCards(lists);
  };

  offs.push(on(root, 'click', '.product-card', (e, el) => {
    const invId = Number(el.dataset.investmentId || 0);
    const inv = state.all.find((x) => Number(x.id) === invId);
    if (!inv) return;
    flowStore.set('selectedProduct', productPayload({
      id: inv.product || inv.product_id,
      name: inv.product_name,
      price: inv.product_price,
      image: inv.product_image,
      specifications: inv.product_specification,
      golongan: inv.product_golongan,
      duration: inv.duration_days,
      purchase_limit: 1,
      profit_type: inv.profit_type,
      profit_rate: inv.profit_rate,
      profit_random_min: inv.profit_random_min,
      profit_random_max: inv.profit_random_max,
      profit_method: inv.profit_method,
    }));
    flowStore.set('selectedProductId', inv.product || inv.product_id);
  }));

  const load = async () => {
    const list = await safe(() => fetchAll('/api/investments/', { signal: ctx.signal }), [], `${variant}:investments`);
    if (ctx.signal.aborted) return;
    state.all = asList(list);
    renderAll();
  };
  load();

  return {
    handlers: {
      picked(el) {
        if (!el.classList.contains('tab-item') && !el.classList.contains('tab')) return;
        const label = (el.textContent || '').toLowerCase();
        state.tab = label.includes('ditutup') ? 'closed' : 'active';
        renderAll();
      },
    },
    cleanup() {
      offs.forEach((fn) => fn());
    },
  };
}

export function bindKomoditasSaya1(root, ctx) {
  return bindKomoditasSaya(root, ctx, 'v1');
}

export function bindKomoditasSaya2(root, ctx) {
  return bindKomoditasSaya(root, ctx, 'v2');
}

// ---------------------------------------------------------------------------
// Notifikasi
// ---------------------------------------------------------------------------

// Icons follow the card order in NotifikasiPage.jsx:
// 0 bonus/mission, 1 review, 2 top-up, 3 withdrawal.
const NOTIF_ICON = { MISSION: 0, REVIEW: 1, DEPOSIT: 2, WITHDRAW: 3 };
const NOTIF_TXN_TYPES = new Set(['MISSIONS', 'DEPOSIT', 'WITHDRAW']);

function txnNotification(tx) {
  const type = String(tx.type || '').toUpperCase();
  const status = String(tx.status || '').toUpperCase();
  if (!NOTIF_TXN_TYPES.has(type)) return null;
  if (status !== 'COMPLETED' && status !== 'SUCCESS') return null;
  const amount = rupiah(tx.amount || 0);
  if (type === 'MISSIONS') {
    return {
      icon: NOTIF_ICON.MISSION,
      title: 'Bonus tantangan masuk!',
      desc: `Kamu dapat +${amount} saldo dari tantangan harian.`,
    };
  }
  if (type === 'DEPOSIT') {
    return {
      icon: NOTIF_ICON.DEPOSIT,
      title: 'Isi ulang kamu sudah masuk!',
      desc: `Saldo isi ulang kamu sekarang sudah bertambah +${amount}.`,
    };
  }
  return {
    icon: NOTIF_ICON.WITHDRAW,
    title: 'Penarikan kamu sudah berhasil!',
    desc: 'Ayo lihat penarikanmu hari ini, lalu buat ulasan baik dan dapatkan bonus dari setiap ulasan yang kamu buat.',
  };
}

function reviewNotification(review, mine) {
  if (!review || review.is_approved === false || review.is_hidden === true) return null;
  const who = String(review.user_display_name || '').trim().toLowerCase();
  if (!who || !mine.has(who)) return null;
  return {
    icon: NOTIF_ICON.REVIEW,
    title: 'Review Anda sudah disetujui!',
    desc: 'Lihat postingan ulasan Anda yang sudah disetujui sekarang.',
    time: review.updated_at || review.created_at || '',
  };
}

export function bindNotifikasi(root, ctx) {
  const main = qs('.notifications-main', root);
  const groupTpl = qs('.date-group', main || root);
  const cardTpl = qs('.notification-card', main || root);
  const groupTemplate = groupTpl ? groupTpl.cloneNode(true) : null;
  const cardTemplate = cardTpl ? cardTpl.cloneNode(true) : null;
  if (!main || !groupTemplate || !cardTemplate) return null;
  // Keep each mock card's icon so notifications can show a matching icon per type.
  const iconTemplates = qsa('.notification-card .card-icon', main).map((node) => node.cloneNode(true));

  (async () => {
    const [trxData, reviewData] = await Promise.all([
      safe(() => fetchAll('/api/transactions/', { signal: ctx.signal }), null, 'notifikasi:transactions'),
      safe(() => api.get('/api/reviews/', { signal: ctx.signal, auth: 'optional' }), null, 'notifikasi:reviews'),
    ]);
    if (ctx.signal.aborted) return;

    const items = [];
    for (const tx of asList(trxData)) {
      const info = txnNotification(tx);
      const key = dateKeyOf(tx.created_at);
      if (info && key) items.push({ ...info, time: tx.created_at, key });
    }
    const me = getUser() || {};
    const mine = new Set(
      [me.full_name, me.username].map((v) => String(v || '').trim().toLowerCase()).filter(Boolean),
    );
    if (mine.size) {
      for (const review of asList(reviewData)) {
        const info = reviewNotification(review, mine);
        const key = info ? dateKeyOf(info.time) : '';
        if (info && key) items.push({ ...info, key });
      }
    }
    items.sort((a, b) => (parseDate(b.time)?.getTime() || 0) - (parseDate(a.time)?.getTime() || 0));

    main.innerHTML = '';
    if (!items.length) {
      main.classList.add('is-empty');
      const empty = document.createElement('div');
      empty.className = 'sntr-empty';
      empty.textContent = 'Belum ada notifikasi';
      main.appendChild(empty);
      return;
    }
    main.classList.remove('is-empty');

    const groups = new Map();
    for (const item of items) {
      if (!groups.has(item.key)) groups.set(item.key, []);
      groups.get(item.key).push(item);
    }
    const todayKey = dateKeyOf(new Date());
    const yesterdayKey = shiftDateKey(todayKey, -1);
    for (const [key, dayItems] of groups.entries()) {
      const group = groupTemplate.cloneNode(true);
      const header = qs('.date-header', group);
      if (header) {
        let label = formatDateShort(`${key}T12:00:00+07:00`).toUpperCase();
        if (key === todayKey) label = 'HARI INI';
        else if (key === yesterdayKey) label = 'KEMARIN';
        header.textContent = label;
      }
      const listEl = qs('.notification-list', group);
      if (listEl) {
        listEl.innerHTML = '';
        for (const item of dayItems) {
          const card = cardTemplate.cloneNode(true);
          const isToday = key === todayKey;
          card.classList.toggle('unread', isToday);
          const dot = qs('.unread-dot', card);
          if (!isToday && dot) dot.remove();
          const iconTpl = iconTemplates[item.icon] || iconTemplates[0];
          const iconEl = qs('.card-icon', card);
          if (iconTpl && iconEl) iconEl.replaceWith(iconTpl.cloneNode(true));
          setText(qs('.card-title', card), item.title);
          setText(qs('.card-desc', card), item.desc);
          setText(qs('.card-time', card), relativeTime(item.time));
          listEl.appendChild(card);
        }
      }
      main.appendChild(group);
    }
  })();

  return null;
}

function dateKeyOf(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}
