// Content page bindings: FAQ, help center, chat, contact, reviews, news and
// the riwayat (history) pages. Every page pulls live data from the backend.
import { api, buildQuery } from '../../lib/api.js';
import { qs, qsa, esc } from '../../lib/dom.js';
import { getUser, isLoggedIn } from '../../lib/session.js';
import { avatarDataUri } from '../../lib/avatar.js';
import { flowStore, flowScratch } from '../../lib/store.js';
import { findSupportLink } from '../overlayHydrate.js';
import {
  toNumber,
  numberID,
  rupiah,
  signedRupiah,
  pct,
  formatDateShort,
  formatDayName,
  timeHM,
  timeHMS,
  timeWIB,
  dateKey,
  dateGroupLabel,
  relativeTime,
  monthShort,
  monthShortUpper,
  jakartaParts,
  mediaUrl,
  localPhone,
  initials,
  parseDate,
  shiftDateKey,
  maskAccount,
  maskTrxId,
  stampYMDHMS,
} from '../../lib/format.js';
import { asList, fetchAll, safe, setText, renderClones, emptyNode, withPage, toastErr } from './shared.js';
import { hydrateLandingCommodities } from './market.js';

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

function pad2(n) {
  return String(n).padStart(2, '0');
}

// Replace leftover "Lorem" brand placeholders in mock copy with the real brand.
function brandCopy(root) {
  if (!root || !document.createTreeWalker) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentNode;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE') return NodeFilter.FILTER_REJECT;
      return /\bLorem\b/.test(node.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    node.nodeValue = String(node.nodeValue || '').replace(/\bLorem\b/g, 'Sentra');
  });
}

function compactRupiah(v) {
  const n = Math.abs(toNumber(v));
  if (n >= 1e9) return `Rp ${numberID(n / 1e9, n % 1e9 === 0 ? 0 : 1)} M`;
  if (n >= 1e6) return `Rp ${numberID(n / 1e6, n % 1e6 === 0 ? 0 : 1)} jt`;
  if (n >= 1e3) return `Rp ${numberID(n / 1e3, 0)} rb`;
  return rupiah(n);
}

function readTime(body) {
  const words = String(body || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function usernameDisplay(name) {
  const raw = String(name || '').trim();
  if (!raw) return '@pengguna';
  if (/\s/.test(raw)) return raw;
  return `@${raw}`;
}

// Paint the review author avatar on the 32px circle. Own reviews prefer the
// uploaded profile photo; everyone else gets the deterministic illustrated
// avatar derived from the reviewer's display name.
function avatarBadge(el, name, opts = {}) {
  if (!el) return;
  const seed = opts.seed === undefined || opts.seed === null ? name : opts.seed;
  const generated = avatarDataUri(seed);
  const uploaded = mediaUrl(opts.photo);
  const token = String((Number(el.dataset.avatarToken) || 0) + 1);
  el.dataset.avatarToken = token;
  const paint = (url) => {
    el.textContent = '';
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    el.style.backgroundRepeat = 'no-repeat';
  };
  paint(uploaded || generated);
  // Uploaded photos can fail to load; fall back to the generated avatar.
  if (uploaded && uploaded !== generated) {
    const probe = new Image();
    probe.onerror = () => {
      if (el.dataset.avatarToken !== token) return;
      paint(generated);
    };
    probe.src = uploaded;
  }
}

function groupByDate(items, getDate) {
  const map = new Map();
  for (const item of items) {
    const stamp = getDate(item);
    const key = dateKey(stamp) || 'unknown';
    let g = map.get(key);
    if (!g) {
      g = { key, label: key === 'unknown' ? 'Lainnya' : dateGroupLabel(stamp), items: [] };
      map.set(key, g);
    }
    g.items.push(item);
  }
  return [...map.values()];
}

function sortDesc(items, getDate) {
  return items.slice().sort((a, b) => {
    const ta = parseDate(getDate(a));
    const tb = parseDate(getDate(b));
    return (tb ? tb.getTime() : 0) - (ta ? ta.getTime() : 0);
  });
}

function splitReviewText(raw) {
  const text = String(raw || '').replace(/\r\n?/g, '\n');
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return { title: '', body: '' };
  if (lines.length === 1) return { title: '', body: lines[0] };
  return { title: lines[0], body: lines.slice(1).join('\n') };
}

function isVoidStatus(status) {
  return ['REJECTED', 'CANCELLED', 'FAILED', 'EXPIRED'].includes(String(status || '').toUpperCase());
}

function txTitle(tx) {
  const type = String(tx.type || '').toUpperCase();
  const desc = String(tx.description || '');
  switch (type) {
    case 'MISSIONS':
      return 'Bonus tantangan';
    case 'BONUS':
      return /roulette|lucky|putar/i.test(desc) ? 'Hadiah lucky draw' : 'Bonus';
    case 'ATTENDANCE':
      return 'Bonus kehadiran';
    case 'INTEREST':
      return 'Hasil komoditi';
    case 'PURCHASE_COMMISSION':
    case 'PROFIT_COMMISSION':
      return 'Komisi referral';
    case 'DEPOSIT':
      return 'Isi saldo';
    case 'WITHDRAW':
      return 'Tarik dana';
    case 'CASHBACK':
    case 'CASHBACK_DEPOSIT':
      return 'Cashback';
    case 'VOUCHER':
      return tx.voucher_code ? `Voucher ${tx.voucher_code}` : 'Voucher';
    case 'REDEEM':
      return 'Penukaran hadiah';
    case 'SWAP':
      return 'Tukar emas';
    case 'RETURN':
    case 'REJECT':
    case 'HOLD_RELEASE':
      return 'Saldo dikembalikan';
    case 'CREDIT':
      return 'Saldo bertambah';
    case 'DEBIT':
      return 'Saldo digunakan';
    case 'TRANSFER':
      return 'Transfer saldo';
    case 'INVESTMENTS':
      return 'Pembelian komoditi';
    default:
      return 'Transaksi';
  }
}

function txDesc(tx) {
  const type = String(tx.type || '').toUpperCase();
  const raw = String(tx.description || '').trim();
  if (!raw) return txTitle(tx);
  if (type === 'MISSIONS') {
    return raw.replace(/^mission reward:\s*/i, '').replace(/\s*\(x\d+\)\s*$/i, '');
  }
  if (type === 'BONUS') {
    if (/roulette prize/i.test(raw)) return `Hadiah putaran lucky draw: ${raw.replace(/^roulette prize:\s*/i, '')}`;
    return raw;
  }
  if (type === 'REDEEM') {
    return raw
      .replace(/^roulette prize redemption:\s*/i, 'Penukaran ')
      .replace(/\s*\((\d+)\s*points\)\s*$/i, ' · $1 poin');
  }
  if (type === 'ATTENDANCE') return 'Klaim absen harian';
  if (type === 'WITHDRAW') return 'Pengajuan penarikan saldo';
  if (type === 'PURCHASE_COMMISSION' || type === 'PROFIT_COMMISSION') {
    const m = /rebate\s+L(\d+)/i.exec(raw);
    return m ? `Komisi level ${m[1]}` : raw;
  }
  if (type === 'INTEREST') {
    return raw
      .replace(/^Automatic profit from\s+/i, 'Profit otomatis dari ')
      .replace(/^Profit claim from\s+/i, 'Klaim profit dari ')
      .replace(/^Hold profit \(accrual\) from\s+/i, 'Profit hold dari ')
      .replace(/\s+investment$/i, '');
  }
  if (type === 'CASHBACK' || type === 'CASHBACK_DEPOSIT') {
    return raw.replace(/\s+from\s+/i, ' dari ');
  }
  return raw;
}

function gatewayOf(t) {
  const m = /^Deposit via\s+([^(]+?)(?:\s*\(|$)/i.exec(String(t.description || '').trim());
  if (m && m[1]) return m[1].trim();
  const wallet = String(t.wallet_type || '').toUpperCase();
  if (!wallet || wallet === 'BALANCE_DEPOSIT') return 'Deposit';
  return wallet.replace(/_/g, ' ');
}

function minutesLabel(total) {
  const mins = ((Math.round(total) % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(mins / 60))}.${pad2(mins % 60)}`;
}

function formatDuration(start, end) {
  const a = parseDate(start);
  const b = parseDate(end);
  if (!a || !b) return '-';
  const mins = Math.max(0, Math.round((b.getTime() - a.getTime()) / 60000));
  return `${Math.floor(mins / 60)}j ${pad2(mins % 60)}m`;
}

// Label jam siklus profit dengan tanggal singkat: "Buka · 24 Des, 09:12:00".
function cycleTimeLabel(prefix, value) {
  const p = jakartaParts(value);
  const t = timeHMS(value);
  if (!p || !t) return `${prefix} · ${t || '-'}`;
  return `${prefix} · ${p.day} ${monthShort(value)}, ${t}`;
}

function telegramHandle(url) {
  const m = /(?:t\.me|telegram\.me)\/([A-Za-z0-9_]+)/i.exec(String(url || ''));
  return m && m[1] ? `@${m[1]}` : '';
}

function wireExternal(anchor, url, subtitle) {
  if (!anchor || !url) return;
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  const sub = anchor.querySelector('.item-subtitle, .link-subtitle, small, .subtitle');
  if (sub && subtitle) sub.textContent = subtitle;
  if (!anchor.dataset.sntrExternal) {
    anchor.dataset.sntrExternal = '1';
    anchor.addEventListener('click', (e) => e.stopPropagation());
  }
}

function wireTel(anchor, phone) {
  if (!anchor || !phone) return;
  anchor.href = `tel:${localPhone(phone)}`;
  if (!anchor.dataset.sntrExternal) {
    anchor.dataset.sntrExternal = '1';
    anchor.addEventListener('click', (e) => e.stopPropagation());
  }
}

function articleBlocks(body) {
  const text = String(body || '').replace(/\r\n?/g, '\n').trim();
  if (!text) return [];
  return text
    .split(/\n\s*\n+/)
    .map((b) => b.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function isQuoteBlock(text) {
  const s = String(text || '').trim();
  if (!s) return false;
  if (s.startsWith('>')) return true;
  if (/^["“”'‘’]/.test(s) && /["“”'‘’]$/.test(s)) return true;
  return false;
}

function stripQuotes(text) {
  return String(text || '')
    .replace(/^>\s?/gm, '')
    .trim()
    .replace(/^["“”'‘’]+/, '')
    .replace(/["“”'‘’]+$/, '')
    .trim();
}

function pickSplit(text, target) {
  if (text.length <= target) return text.length;
  const slice = text.slice(0, target);
  const space = slice.lastIndexOf(' ');
  return space > target * 0.5 ? space : target;
}

function renderNewsHero(container, news) {
  if (!container) return;
  const url = mediaUrl(news && news.image);
  const placeholder = qs('.placeholder-content, .image-placeholder', container);
  let cover = qs('.sntr-news-cover', container);
  if (!url) {
    if (cover) cover.remove();
    if (placeholder) placeholder.classList.remove('sntr-hidden');
    return;
  }
  if (!cover) {
    cover = document.createElement('img');
    cover.className = 'sntr-news-cover';
    cover.style.position = 'absolute';
    cover.style.inset = '0';
    cover.style.width = '100%';
    cover.style.height = '100%';
    cover.style.objectFit = 'cover';
    cover.style.zIndex = '0';
    cover.style.display = 'block';
    container.insertBefore(cover, container.firstChild);
  }
  cover.src = url;
  cover.alt = (news && news.title) || 'Gambar artikel';
  cover.onerror = () => {
    cover.remove();
    if (placeholder) placeholder.classList.remove('sntr-hidden');
  };
  if (placeholder) placeholder.classList.add('sntr-hidden');
}

async function resolveSelectedNews(ctx) {
  const stored = flowStore.get('selectedNews');
  const storedId = flowStore.get('selectedNewsId');
  if (stored && typeof stored === 'object') {
    if (stored.body) return stored;
    const id = stored.id || storedId;
    if (id) {
      const fresh = await safe(() => api.get(`/api/news/${id}/`, { signal: ctx.signal, auth: 'optional' }), null, 'news:detail');
      if (fresh && typeof fresh === 'object') return fresh;
    }
    return stored;
  }
  if (storedId) {
    const fresh = await safe(() => api.get(`/api/news/${storedId}/`, { signal: ctx.signal, auth: 'optional' }), null, 'news:detail');
    if (fresh && typeof fresh === 'object') return fresh;
  }
  const list = await safe(() => fetchAll('/api/news/', { signal: ctx.signal, maxPages: 1, auth: 'optional' }), [], 'news:fallback');
  if (Array.isArray(list) && list.length) {
    return list.find((n) => n && n.body) || list[0] || null;
  }
  return null;
}

function fillReviewCard(node, r, sel) {
  const name = String(r.user_display_name || '').trim() || 'pengguna';
  const me = reviewIsMine(r) ? getUser() || {} : null;
  avatarBadge(qs(sel.avatar, node), name, me ? { seed: me, photo: me.avatar } : {});
  setText(qs(sel.username, node), usernameDisplay(name));
  setText(qs(sel.time, node), relativeTime(r.created_at) || formatDateShort(r.created_at) || '');
  const rating = Math.min(5, Math.max(0, Math.round(Number(r.rating) || 0)));
  qsa(sel.stars, node).forEach((img, i) => {
    img.style.opacity = i < rating ? '1' : '0.25';
  });
  const { title, body } = splitReviewText(r.text);
  const textEl = qs(sel.text, node);
  if (textEl) {
    const content = body || String(r.text || '');
    textEl.textContent = content;
    if (content.includes('\n')) textEl.style.whiteSpace = 'pre-line';
  }
  // Title tag (ReviewPage wraps it in .review-tags, TulisReview puts .tag inline)
  const tagsWrap = qs('.review-tags', node);
  let tag = qs('.tag', node);
  if (title) {
    if (!tag) {
      tag = document.createElement('span');
      tag.className = 'tag';
      const host = tagsWrap || qs('.review-content', node) || qs('.review-body', node);
      if (host) host.appendChild(tag);
    }
    if (tag) tag.textContent = title;
  } else if (tagsWrap) {
    tagsWrap.remove();
  } else if (tag) {
    tag.remove();
  }
  const photosEl = qs(sel.photos, node);
  if (photosEl) {
    const images = Array.isArray(r.images) ? r.images.filter(Boolean) : [];
    const boxTpl = qs(sel.photoSlot, photosEl);
    if (!images.length) {
      photosEl.remove();
    } else if (boxTpl) {
      renderClones(photosEl, boxTpl, images, (box, item) => {
        box.textContent = '';
        const url = mediaUrl(item.image || item.url);
        if (!url) {
          box.remove();
          return;
        }
        const img = document.createElement('img');
        img.src = url;
        img.alt = 'Foto ulasan';
        img.loading = 'lazy';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '12px';
        img.onerror = () => {
          img.remove();
          box.remove();
        };
        box.appendChild(img);
      });
    }
  }
}

function reviewIsMine(r) {
  const me = getUser() || {};
  const names = new Set(
    [me.full_name, me.username].map((v) => String(v || '').trim().toLowerCase()).filter(Boolean),
  );
  if (!names.size) return false;
  return names.has(String(r.user_display_name || '').trim().toLowerCase());
}

// Satu halaman daftar ulasan menampilkan maksimal 25 ulasan; sisanya
// disembunyikan tanpa pagination.
const REVIEW_LIST_LIMIT = 25;

// ---------------------------------------------------------------------------
// FAQ / Pusat Bantuan
// ---------------------------------------------------------------------------

async function hydrateFaqList(root, ctx) {
  const container = qs('.faq-list', root);
  if (!container) return;
  const tpl = qs('.faq-item', container);
  if (!tpl) return;
  const data = await safe(() => api.get('/api/support/faqs/', { signal: ctx.signal, auth: 'optional' }), null, 'faq:list');
  if (ctx.signal.aborted || data === null) return;
  const items = Array.isArray(data) ? data : asList(data);
  renderClones(
    container,
    tpl,
    items,
    (node, item, i) => {
      setText(qs('.faq-number', node), pad2(i + 1));
      setText(qs('.faq-question', node), item.question || '');
      setText(qs('.faq-answer', node), item.answer || '');
    },
    { emptyText: 'Belum ada pertanyaan umum.' },
  );
}

export function bindFaq(root, ctx) {
  brandCopy(root);
  hydrateFaqList(root, ctx);
  return null;
}

export function bindPusatBantuan(root, ctx) {
  brandCopy(root);
  hydrateFaqList(root, ctx);
  return null;
}

// FAQ section on the public landing page: only the "Tentang" category, top 5 items.
async function hydrateLandingFaq(root, ctx) {
  const container = qs('#section-faq .faq-list', root);
  if (!container) return;
  const tpl = qs('.faq-card', container);
  if (!tpl) return;
  const data = await safe(() => api.get('/api/support/faqs/', { signal: ctx.signal, auth: 'optional' }), null, 'landing:faq');
  if (ctx.signal.aborted || data === null) return;
  const items = (Array.isArray(data) ? data : asList(data))
    .filter((item) => String(item.category || '').trim().toLowerCase() === 'tentang')
    .slice(0, 5);
  renderClones(
    container,
    tpl,
    items,
    (node, item, i) => {
      node.classList.toggle('expanded', i === 0);
      setText(qs('.faq-question', node), item.question || '');
      setText(qs('.faq-answer', node), item.answer || '');
    },
    { emptyText: 'Belum ada pertanyaan umum.' },
  );
}

export function bindLanding(root, ctx) {
  hydrateLandingFaq(root, ctx);
  return hydrateLandingCommodities(root, ctx);
}

// ---------------------------------------------------------------------------
// Chat bantuan
// ---------------------------------------------------------------------------

// Random CS display names so the agent shown on ChatBantuanPage varies per visit.
const CS_NAMES = [
  'Rina', 'Dewi', 'Sari', 'Putri', 'Ayu', 'Nadia', 'Intan', 'Maya',
  'Fitri', 'Citra', 'Wulan', 'Rizky', 'Fajar', 'Budi', 'Andi', 'Dimas',
];

export function bindChatBantuan(root, ctx) {
  brandCopy(root);
  const area = qs('.chat-area', root);
  if (!area) return null;
  const csName = CS_NAMES[Math.floor(Math.random() * CS_NAMES.length)];
  setText(qs('.agent-name', root), `${csName} · CS Sentra`);
  // Only the header avatar lives outside .chat-area; touching the avatar alts
  // inside the message list would alter the block before the skeleton snapshot
  // and leave the mock conversation visible while messages load.
  const headerAvatar = qs('.agent-avatar', root);
  if (headerAvatar) headerAvatar.alt = csName;
  const agentRowTpl = qs('.message-row.agent', area)?.cloneNode(true) || null;
  const userRowTpl = qs('.message-row.user', area)?.cloneNode(true) || null;
  const seen = new Set();
  let lastId = 0;
  let pollId = 0;
  let stopped = false;

  const makeRow = (isAdmin) => {
    const tpl = isAdmin ? agentRowTpl : userRowTpl;
    if (tpl) {
      const row = tpl.cloneNode(true);
      if (isAdmin) {
        const img = qs('.message-avatar', row);
        if (img) img.alt = csName;
      }
      return row;
    }
    const row = document.createElement('div');
    row.className = `message-row ${isAdmin ? 'agent' : 'user'}`;
    if (isAdmin) {
      const img = document.createElement('img');
      img.className = 'message-avatar';
      img.src = '/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png';
      img.alt = csName;
      row.appendChild(img);
    }
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${isAdmin ? 'agent-bubble' : 'user-bubble'}`;
    const p = document.createElement('p');
    p.className = 'message-text';
    const t = document.createElement('span');
    t.className = 'message-time';
    bubble.append(p, t);
    row.appendChild(bubble);
    return row;
  };

  const appendMessage = (msg, { scroll = true } = {}) => {
    if (!msg || typeof msg !== 'object') return false;
    const id = Number(msg.id);
    if (id && seen.has(id)) return false;
    if (id) {
      seen.add(id);
      if (id > lastId) lastId = id;
    }
    const isAdmin = String(msg.sender_type || '').toUpperCase() === 'ADMIN';
    const row = makeRow(isAdmin);
    setText(qs('.message-text', row), msg.message || '');
    setText(qs('.message-time', row), timeHM(msg.created_at || new Date()) || 'Sekarang');
    area.appendChild(row);
    if (scroll) {
      area.scrollTop = area.scrollHeight;
      requestAnimationFrame(() => {
        area.scrollTop = area.scrollHeight;
      });
    }
    return true;
  };

  const makeAgentNotice = (text) => {
    const row = makeRow(true);
    setText(qs('.message-text', row), text);
    setText(qs('.message-time', row), timeHM(new Date()));
    return row;
  };

  const loadMessages = async (sinceId) => {
    const path = sinceId
      ? `/api/support/chat/messages/?since_id=${encodeURIComponent(sinceId)}`
      : '/api/support/chat/messages/';
    const data = await safe(() => api.get(path, { signal: ctx.signal }), null, 'chat:list');
    if (stopped || ctx.signal.aborted || data === null) return null;
    return asList(data)
      .filter((m) => m && typeof m === 'object')
      .sort((a, b) => Number(a.id || 0) - Number(b.id || 0));
  };

  const boot = async () => {
    if (!isLoggedIn()) {
      area.innerHTML = '';
      area.appendChild(makeAgentNotice('Silakan masuk terlebih dahulu untuk chat dengan CS.'));
      return;
    }
    const first = await loadMessages(0);
    if (first === null || stopped || ctx.signal.aborted) return;
    area.innerHTML = '';
    if (first.length) {
      first.forEach((m) => appendMessage(m, { scroll: false }));
      area.scrollTop = area.scrollHeight;
    } else {
      const user = getUser() || {};
      const rawName = String(user.full_name || user.username || '').trim().split(/\s+/)[0] || '';
      const hello = rawName ? `Halo ${rawName}!` : 'Halo!';
      area.appendChild(makeAgentNotice(`${hello} Saya ${csName} dari tim CS Sentra. Ada yang bisa saya bantu?`));
    }
    pollId = window.setInterval(async () => {
      if (stopped || ctx.signal.aborted || document.hidden) return;
      const fresh = await loadMessages(lastId);
      if (fresh && fresh.length) fresh.forEach((m) => appendMessage(m, { scroll: true }));
    }, 4000);
  };

  boot();

  return {
    handlers: {
      chatSent(res) {
        if (res && typeof res === 'object') {
          appendMessage(res);
          return true;
        }
        return false;
      },
    },
    cleanup() {
      stopped = true;
      if (pollId) window.clearInterval(pollId);
    },
  };
}

// ---------------------------------------------------------------------------
// Kontak bantuan & hubungi kami
// ---------------------------------------------------------------------------

export function bindKontakBantuan(root, ctx) {
  (async () => {
    const data = await safe(
      () => api.get('/api/support/links/', { signal: ctx.signal, auth: 'optional' }),
      null,
      'kontak:links',
    );
    if (!data || ctx.signal.aborted) return;
    const links = asList(data);
    const csTelegram = findSupportLink(links, 'telegram');
    const waLink = findSupportLink(links, 'whatsapp');
    const channelLink = findSupportLink(links, 'channel');

    // Sync label + href with the support link managed in admin. When admin
    // leaves description empty, use the @handle from the URL (Telegram) or
    // keep the label already on the page (e.g. WhatsApp channel).
    const syncExternal = (anchor, link) => {
      if (!anchor || !link || !link.url) return;
      const current = qs('.item-subtitle', anchor)?.textContent || '';
      const label = link.description || telegramHandle(link.url) || current;
      wireExternal(anchor, link.url, label);
    };

    qsa('#section-contact .list-item', root).forEach((a) => {
      const title = String(qs('.item-title', a)?.textContent || '').toLowerCase();
      if (title.includes('telegram')) {
        syncExternal(a, csTelegram);
      } else if (title.includes('telepon')) {
        const subtitle = qs('.item-subtitle', a)?.textContent || '';
        wireTel(a, /\d/.test(subtitle) ? subtitle : '021 2903 5132');
      }
    });

    qsa('#section-channels .list-item', root).forEach((a) => {
      const title = String(qs('.item-title', a)?.textContent || '').toLowerCase();
      if (title.includes('whatsapp')) {
        syncExternal(a, waLink);
      } else if (title.includes('telegram')) {
        syncExternal(a, channelLink);
      }
    });
  })();
  return null;
}

export function bindHubungiKami(root, ctx) {
  brandCopy(root);
  const form = qs('.contact-form', root);
  const textarea = qs('.form-textarea', root);
  const countEl = qs('.textarea-wrapper .char-count', root);
  const user = getUser() || {};

  if (form) {
    const nameInput = qs('input[type="text"]', form);
    const emailInput = qs('input[type="email"]', form);
    if (nameInput && !nameInput.value) nameInput.value = user.full_name || user.username || '';
    if (emailInput && !emailInput.value) emailInput.value = user.email || '';
  }

  let onInput = null;
  if (textarea) {
    textarea.maxLength = 1000;
    onInput = () => {
      if (countEl) countEl.textContent = `${Math.min(textarea.value.length, 1000)}/1000`;
    };
    textarea.addEventListener('input', onInput);
    onInput();
  }

  // The mock form has no backend endpoint: keep the page from reloading so the
  // flow rule toast ("Pesan berhasil dikirim") is the only feedback.
  const onSubmit = (e) => {
    e.preventDefault();
  };
  if (form) form.addEventListener('submit', onSubmit);

  const onRootClick = (e) => {
    const card = e.target && e.target.closest ? e.target.closest('.method-card') : null;
    if (!card || !root.contains(card)) return;
    const title = String(qs('.method-title', card)?.textContent || '').toLowerCase();
    if (title.includes('live chat')) {
      e.preventDefault();
      ctx.go('/bantuan/chat');
    } else if (title.includes('pusat bantuan')) {
      e.preventDefault();
      ctx.go('/profil/pusat-bantuan');
    }
  };
  root.addEventListener('click', onRootClick);

  return () => {
    root.removeEventListener('click', onRootClick);
    if (form) form.removeEventListener('submit', onSubmit);
    if (textarea && onInput) textarea.removeEventListener('input', onInput);
  };
}

// ---------------------------------------------------------------------------
// Laporkan masalah (issue pill check icon, textarea counter)
// ---------------------------------------------------------------------------

export function bindLaporkanMasalah(root) {
  brandCopy(root);
  const pills = qs('.pills-container', root);
  const textarea = qs('.textarea-box textarea', root);
  const countEl = qs('.textarea-box .char-count', root);

  let onInput = null;
  if (textarea) {
    textarea.maxLength = 1000;
    onInput = () => {
      if (countEl) countEl.textContent = `${Math.min(textarea.value.length, 1000)}/1000`;
    };
    textarea.addEventListener('input', onInput);
    onInput();
  }

  const onPillsClick = (e) => {
    const pill = e.target && e.target.closest ? e.target.closest('.pill') : null;
    if (!pill || !pills || !pills.contains(pill)) return;
    const icon = pills.querySelector('.pill img');
    if (icon && icon.parentElement !== pill) pill.insertBefore(icon, pill.firstChild);
  };
  if (pills) pills.addEventListener('click', onPillsClick);

  return () => {
    if (pills) pills.removeEventListener('click', onPillsClick);
    if (textarea && onInput) textarea.removeEventListener('input', onInput);
  };
}

// ---------------------------------------------------------------------------
// Review & Tulis review
// ---------------------------------------------------------------------------

export function bindReview(root, ctx) {
  brandCopy(root);
  const listEl = qs('.reviews-list', root) || qs('#section-reviews', root);
  if (!listEl) return null;
  const cardTpl = qs('.review-card', listEl)?.cloneNode(true) || null;
  if (!cardTpl) return null;

  const sel = {
    avatar: '.avatar',
    username: '.username',
    time: '.time',
    stars: '.stars img',
    text: '.review-text',
    photos: '.review-photos',
    photoSlot: '.photo-box',
  };
  const state = { reviews: [], tab: 'all' };

  const render = () => {
    const mine = state.reviews.filter(reviewIsMine);
    const items = state.tab === 'mine' ? mine : state.reviews;
    const badges = qsa('#section-tabs .tab-badge', root);
    if (badges[0]) badges[0].textContent = numberID(state.reviews.length);
    if (badges[1]) badges[1].textContent = numberID(mine.length);
    const emptyText =
      state.tab === 'mine'
        ? isLoggedIn()
          ? 'Kamu belum menulis ulasan.'
          : 'Silakan masuk untuk melihat ulasanmu.'
        : 'Belum ada ulasan.';
    renderClones(listEl, cardTpl, items, (node, r) => fillReviewCard(node, r, sel), { emptyText });
  };

  (async () => {
    const data = await safe(() => api.get('/api/reviews/', { signal: ctx.signal, auth: 'optional' }), null, 'review:list');
    if (ctx.signal.aborted || data === null) return;
    state.reviews = asList(data).slice(0, REVIEW_LIST_LIMIT);
    render();
  })();

  return {
    handlers: {
      picked(el) {
        if (!el || !el.closest || !el.closest('#section-tabs')) return;
        const label = String(qs('.tab-label', el)?.textContent || el.textContent || '').toLowerCase();
        state.tab = label.includes('saya') ? 'mine' : 'all';
        render();
      },
    },
  };
}

const REVIEW_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const REVIEW_EXTENSIONS = {
  'image/jpeg': ['jpg', 'jpeg'],
  'image/png': ['png'],
  'image/webp': ['webp'],
};
const REVIEW_MAX_BYTES = 1024 * 1024;

function reviewFileExt(file) {
  const name = String((file && file.name) || '').toLowerCase();
  const dot = name.lastIndexOf('.');
  return dot >= 0 ? name.slice(dot + 1) : '';
}

// Validasi berdasarkan MIME + ekstensi. File dengan MIME kosong/tak dikenal
// atau ekstensi selain JPG/JPEG/PNG/WEBP ditolak (atribut accept hanya saran).
export function isAllowedReviewImage(file) {
  if (!file || typeof file !== 'object') return false;
  const type = String(file.type || '').toLowerCase().trim();
  const exts = REVIEW_EXTENSIONS[type];
  return Array.isArray(exts) && exts.includes(reviewFileExt(file));
}

// Baca beberapa byte awal untuk memastikan isi file benar-benar gambar
// JPEG/PNG/WEBP, sehingga file format lain yang di-rename tidak ikut masuk.
async function sniffReviewImage(file) {
  try {
    const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
    if (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    ) {
      return 'image/png';
    }
    if (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    ) {
      return 'image/webp';
    }
  } catch {
    /* file tak terbaca dianggap tidak valid */
  }
  return '';
}

export function bindTulisReview(root, ctx) {
  brandCopy(root);
  const uploadRow = qs('.photo-upload-row', root);
  const addSlotTpl = uploadRow ? qs('.upload-slot.dashed', uploadRow)?.cloneNode(true) || null : null;
  const cardTpl = qs('#section-review-list .review-card', root)?.cloneNode(true) || null;
  const listEl = qs('#section-review-list', root);

  const scratchFiles = flowScratch.get('reviewFiles');
  const state = {
    reviews: [],
    tab: 'all',
    files: Array.isArray(scratchFiles) ? scratchFiles.filter((f) => isAllowedReviewImage(f)).slice(0, 5) : [],
    urls: [],
  };

  // --- Rating stars (read by actions.js review-submit via flowStore) ---
  const ratingBox = qs('.rating-input', root);
  const starImgs = ratingBox ? qsa('img', ratingBox) : [];
  const STAR_ON = '/images/66_109.svg';
  const STAR_OFF = '/images/66_117.svg';
  let rating = Number(flowStore.get('reviewRating'));
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) rating = 4;
  flowStore.set('reviewRating', rating);
  const paintRating = () => {
    starImgs.forEach((img, i) => {
      img.src = i < rating ? STAR_ON : STAR_OFF;
      img.style.cursor = 'pointer';
    });
  };
  const onRatingClick = (e) => {
    const img = e.target && e.target.closest ? e.target.closest('img') : null;
    if (!img || !ratingBox.contains(img)) return;
    const idx = starImgs.indexOf(img);
    if (idx < 0) return;
    rating = idx + 1;
    flowStore.set('reviewRating', rating);
    paintRating();
  };
  if (ratingBox) ratingBox.addEventListener('click', onRatingClick);
  paintRating();

  // --- Photo uploads (Files stored in flowScratch for actions.js review-submit) ---
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = [...REVIEW_TYPES, '.jpg', '.jpeg', '.png', '.webp'].join(',');
  fileInput.multiple = true;
  fileInput.style.display = 'none';
  root.appendChild(fileInput);

  const revokeUrls = () => {
    state.urls.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {
        /* ignore */
      }
    });
    state.urls = [];
  };

  const renderUploads = () => {
    if (!uploadRow) return;
    revokeUrls();
    uploadRow.innerHTML = '';
    state.files.forEach((file, idx) => {
      const slot = document.createElement('div');
      slot.className = 'upload-slot';
      slot.dataset.removeIndex = String(idx);
      slot.title = 'Ketuk untuk menghapus';
      const url = URL.createObjectURL(file);
      state.urls.push(url);
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'Foto ulasan';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.borderRadius = '11px';
      slot.appendChild(img);
      uploadRow.appendChild(slot);
    });
    if (state.files.length < 5 && addSlotTpl) {
      const add = addSlotTpl.cloneNode(true);
      add.className = 'upload-slot dashed';
      delete add.dataset.removeIndex;
      uploadRow.appendChild(add);
    }
  };

  const onUploadClick = (e) => {
    const slot = e.target && e.target.closest ? e.target.closest('.upload-slot') : null;
    if (!slot || !uploadRow.contains(slot)) return;
    // Capture phase: bypass the flow rule toast and handle add/remove ourselves.
    e.preventDefault();
    e.stopPropagation();
    const idx = slot.dataset.removeIndex;
    if (idx !== undefined) {
      const i = Number(idx);
      if (Number.isInteger(i) && i >= 0 && i < state.files.length) {
        state.files.splice(i, 1);
        flowScratch.set('reviewFiles', state.files.slice());
        renderUploads();
      }
      return;
    }
    fileInput.click();
  };
  if (uploadRow) uploadRow.addEventListener('click', onUploadClick, true);

  const onFilesPicked = async () => {
    const picked = [...(fileInput.files || [])];
    fileInput.value = '';
    if (!picked.length) return;
    const next = state.files.slice();
    for (const f of picked) {
      if (next.length >= 5) {
        ctx.showToast('Maksimal 5 foto ulasan');
        break;
      }
      // Hanya gambar (JPG/JPEG/PNG/WEBP): tolak format lain, MIME tak dikenal,
      // maupun file non-gambar yang ekstensinya diganti.
      const type = String(f.type || '').toLowerCase().trim();
      const allowed = isAllowedReviewImage(f) && (await sniffReviewImage(f)) === type;
      if (ctx.signal && ctx.signal.aborted) return;
      if (!allowed) {
        ctx.showToast('Format foto harus JPG, PNG, atau WEBP');
        continue;
      }
      if (f.size > REVIEW_MAX_BYTES) {
        ctx.showToast('Ukuran tiap foto maksimal 1 MB');
        continue;
      }
      next.push(f);
    }
    state.files = next;
    flowScratch.set('reviewFiles', state.files.slice());
    renderUploads();
  };
  fileInput.addEventListener('change', onFilesPicked);
  renderUploads();

  // --- Title & body inputs (data-review-field is required by review-submit) ---
  const titleInput = qs('.input-wrapper input', root);
  const titleCount = qs('.input-wrapper .char-count', root);
  if (titleInput) {
    titleInput.dataset.reviewField = 'title';
    titleInput.maxLength = 60;
    const syncTitle = () => {
      if (titleCount) titleCount.textContent = `${titleInput.value.length}/60`;
    };
    titleInput.addEventListener('input', syncTitle);
    syncTitle();
  }
  const textArea = qs('.textarea-wrapper textarea', root);
  const textCount = qs('.textarea-wrapper .char-count', root);
  if (textArea) {
    textArea.dataset.reviewField = 'text';
    textArea.maxLength = 500;
    const syncText = () => {
      if (textCount) textCount.textContent = `${textArea.value.length}/500`;
    };
    textArea.addEventListener('input', syncText);
    syncText();
  }

  // --- Live review list + stat tabs ---
  const sel = {
    avatar: '.user-avatar',
    username: '.username',
    time: '.time-badge',
    stars: '.rating-stars img',
    text: '.review-content p',
    photos: '.review-photos',
    photoSlot: '.photo-slot',
  };

  const renderReviews = () => {
    if (!listEl || !cardTpl) return;
    const mine = state.reviews.filter(reviewIsMine);
    const items = state.tab === 'mine' ? mine : state.reviews;
    const badges = qsa('#section-review-stats .stat-tab .badge', root);
    if (badges[0]) badges[0].textContent = numberID(state.reviews.length);
    if (badges[1]) badges[1].textContent = numberID(mine.length);
    const emptyText =
      state.tab === 'mine'
        ? isLoggedIn()
          ? 'Kamu belum menulis ulasan.'
          : 'Silakan masuk untuk melihat ulasanmu.'
        : 'Belum ada ulasan.';
    renderClones(listEl, cardTpl, items, (node, r) => fillReviewCard(node, r, sel), { emptyText });
  };

  (async () => {
    const data = await safe(() => api.get('/api/reviews/', { signal: ctx.signal, auth: 'optional' }), null, 'tulis-review:list');
    if (ctx.signal.aborted || data === null) return;
    state.reviews = asList(data).slice(0, REVIEW_LIST_LIMIT);
    renderReviews();
  })();

  return {
    handlers: {
      picked(el) {
        if (!el || !el.classList || !el.classList.contains('stat-tab')) return;
        const label = String(qs('span', el)?.textContent || el.textContent || '').toLowerCase();
        state.tab = label.includes('saya') ? 'mine' : 'all';
        renderReviews();
      },
    },
    cleanup() {
      revokeUrls();
      if (uploadRow) uploadRow.removeEventListener('click', onUploadClick, true);
      fileInput.removeEventListener('change', onFilesPicked);
      fileInput.remove();
      if (ratingBox) ratingBox.removeEventListener('click', onRatingClick);
    },
  };
}


// ---------------------------------------------------------------------------
// Daftar webinar (card synced with the schedule picked on /webinar)
// ---------------------------------------------------------------------------

export function bindDaftarWebinar(root) {
  const card = qs('.webinar-card', root);
  if (!card) return null;
  const selected = flowStore.get('selectedWebinar');
  if (!selected) {
    card.innerHTML = '';
    card.appendChild(emptyNode('Belum ada jadwal webinar.'));
    return null;
  }
  const meta = String(selected.meta || '');
  const parts = meta.split('·').map((s) => s.trim()).filter(Boolean);
  const detailMeta =
    parts.length === 3
      ? `${parts[0]}, ${parts[1]} · ${/^online\b/i.test(parts[2]) ? parts[2] : `Online via ${parts[2]}`}`
      : meta;
  setText(qs('.date-day', card), selected.day);
  setText(qs('.date-month', card), selected.month);
  setText(qs('.webinar-title', card), selected.title);
  setText(qs('.webinar-meta', card), detailMeta);
  return null;
}

// ---------------------------------------------------------------------------
// Berita (news list & detail)
// ---------------------------------------------------------------------------

export function bindBerita(root, ctx) {
  const tabsEl = qs('.tabs-container', root);
  const tabTpl = tabsEl ? qs('.tab', tabsEl)?.cloneNode(true) || null : null;
  const listEl = qs('.article-list', root);
  const articleTpl = listEl ? qs('.article-card', listEl)?.cloneNode(true) || null : null;
  const tagsEl = qs('.tags-grid', root);
  const tagTpl = tagsEl ? qs('.tag', tagsEl)?.cloneNode(true) || null : null;
  const emailInput = qs('.newsletter-input', root);
  const user = getUser();
  if (emailInput && !emailInput.value && user && user.email) emailInput.value = user.email;

  const state = { news: [], categories: [], active: '' };

  const setupTabs = () => {
    if (!tabsEl || !tabTpl) return;
    const defs = [{ label: 'Semua', slug: '' }]
      .concat(state.categories.map((c) => ({ label: c.name || c.slug || 'Kategori', slug: c.slug || '' })));
    renderClones(tabsEl, tabTpl, defs, (node, def, i) => {
      setText(qs('.tab-text', node), def.label);
      node.dataset.category = def.slug;
      node.classList.toggle('active', i === 0);
      const ind = qs('.tab-indicator', node);
      if (i !== 0 && ind) ind.remove();
      if (i === 0 && !ind) {
        const div = document.createElement('div');
        div.className = 'tab-indicator';
        node.appendChild(div);
      }
    });
  };

  const renderArticles = () => {
    if (!listEl || !articleTpl) return;
    let items = state.news;
    if (state.active) {
      const cat = state.categories.find((c) => String(c.slug || '') === state.active);
      if (cat && cat.id !== undefined && cat.id !== null) {
        items = items.filter((n) => String(n.category) === String(cat.id));
      } else {
        const name = String((cat && cat.name) || state.active).toLowerCase();
        items = items.filter((n) => String(n.category_name || '').toLowerCase() === name);
      }
    }
    renderClones(
      listEl,
      articleTpl,
      items,
      (node, n) => {
        const thumb = qs('.article-thumb', node);
        if (thumb) {
          const url = mediaUrl(n.image);
          thumb.onerror = null;
          if (url) {
            thumb.onerror = () => {
              thumb.onerror = null;
              thumb.removeAttribute('src');
            };
            thumb.src = url;
            thumb.alt = n.title || 'Gambar artikel';
          } else {
            thumb.removeAttribute('src');
            thumb.alt = '';
          }
        }
        setText(qs('.article-category', node), n.category_name || 'Berita');
        setText(qs('.article-title', node), n.title || '');
        setText(qs('.article-read-time', node), `${readTime(n.body)} menit baca`);
        node.dataset.newsId = String(n.id);
      },
      { emptyText: 'Belum ada artikel untuk kategori ini.' },
    );
  };

  const setupTopics = () => {
    if (!tagsEl || !tagTpl) return;
    const tags = state.categories.slice(0, 5).map((c) => c.name || c.slug || 'Topik');
    renderClones(
      tagsEl,
      tagTpl,
      tags,
      (node, label) => {
        node.textContent = `# ${label}`;
      },
      { emptyText: 'Belum ada topik populer.' },
    );
  };

  (async () => {
    const [newsData, catData] = await Promise.all([
      safe(() => fetchAll('/api/news/', { signal: ctx.signal, maxPages: 5, auth: 'optional' }), null, 'berita:news'),
      safe(() => api.get('/api/news-categories/', { signal: ctx.signal, auth: 'optional' }), null, 'berita:cats'),
    ]);
    if (ctx.signal.aborted) return;
    if (Array.isArray(newsData)) state.news = newsData;
    if (catData !== null) state.categories = asList(catData);
    if (!state.categories.length && state.news.length) {
      const seen = new Map();
      state.news.forEach((n) => {
        const name = n.category_name;
        if (name && !seen.has(name)) seen.set(name, { name, slug: '' });
      });
      state.categories = [...seen.values()];
    }
    setupTabs();
    renderArticles();
    setupTopics();
  })();

  // Persist the clicked article so the detail page can render it instantly.
  const onListClick = (e) => {
    if (!listEl) return;
    const card = e.target && e.target.closest ? e.target.closest('.article-card') : null;
    if (!card || !listEl.contains(card)) return;
    const news = state.news.find((n) => String(n.id) === String(card.dataset.newsId));
    if (news) {
      flowStore.set('selectedNews', news);
      flowStore.set('selectedNewsId', news.id);
    }
  };
  if (listEl) listEl.addEventListener('click', onListClick);

  return {
    handlers: {
      picked(el) {
        if (!el || !tabsEl || !tabsEl.contains(el) || !el.classList.contains('tab')) return;
        state.active = el.dataset.category || '';
        const indicator = qs('.tab-indicator', tabsEl);
        if (indicator && !el.contains(indicator)) el.appendChild(indicator);
        renderArticles();
      },
    },
    cleanup() {
      if (listEl) listEl.removeEventListener('click', onListClick);
    },
  };
}

export function bindDetailBerita(root, ctx) {
  (async () => {
    const news = await resolveSelectedNews(ctx);
    if (ctx.signal.aborted || !news) return;
    const banner = qs('.hero-banner', root);
    renderNewsHero(banner, news);
    setText(qs('.hero-text .category', root), String(news.category_name || 'Berita').toUpperCase());
    setText(qs('.hero-text .title', root), news.title || '');
    const meta = qsa('.meta-container .meta-item', root);
    const stamp = news.published_at || news.created_at || null;
    const p = jakartaParts(stamp);
    if (meta[0]) meta[0].textContent = p ? `${p.day} ${monthShortUpper(stamp)}` : '-';
    if (meta[1]) meta[1].textContent = `${readTime(news.body)} MENIT BACA`;

    const container = qs('.content-container', root);
    if (!container) return;
    const blocks = articleBlocks(news.body);
    if (!blocks.length) {
      container.classList.add('sntr-hidden');
      return;
    }
    const parts = [];
    const first = blocks[0];
    const firstChar = first.charAt(0).toUpperCase();
    const rest = first.slice(1);
    const splitIdx = pickSplit(rest, 56);
    const firstLine = rest.slice(0, splitIdx).trim();
    const remaining = rest.slice(splitIdx).trim();
    parts.push(
      `<div class="drop-cap-wrapper"><div class="drop-cap-first-line"><span class="drop-cap">${esc(firstChar)}</span><span class="first-line-text">${esc(firstLine)}</span></div>${remaining ? `<p class="rest-of-para">${esc(remaining)}</p>` : ''}</div>`,
    );
    blocks.slice(1).forEach((block) => {
      if (isQuoteBlock(block)) {
        parts.push(
          `<div class="blockquote-wrapper"><span class="quote-icon">“</span><p class="quote-text">${esc(stripQuotes(block))}</p></div>`,
        );
      } else {
        parts.push(`<p class="standard-para">${esc(block)}</p>`);
      }
    });
    container.innerHTML = parts.join('');
  })();
  return null;
}

export function bindDetailBeritaBeranda(root, ctx) {
  (async () => {
    const news = await resolveSelectedNews(ctx);
    if (ctx.signal.aborted || !news) return;
    const header = qs('.article-header', root);
    renderNewsHero(header, news);
    setText(qs('.header-content .category-tag', root), String(news.category_name || 'Berita').toUpperCase());
    setText(qs('.header-content .main-title', root), news.title || '');
    const article = qs('.article-body', root);
    if (!article) return;
    const blocks = articleBlocks(news.body);
    if (!blocks.length) {
      article.classList.add('sntr-hidden');
      return;
    }
    const parts = [];
    const first = blocks[0];
    const firstChar = first.charAt(0).toUpperCase();
    const rest = first.slice(1);
    const splitIdx = pickSplit(rest, 72);
    const firstLine = rest.slice(0, splitIdx).trim();
    const remaining = rest.slice(splitIdx).trim();
    parts.push(
      `<div class="intro-paragraph"><div class="drop-cap-wrapper"><span class="drop-cap">${esc(firstChar)}</span><span class="intro-text-inline">${esc(firstLine)}</span></div>${remaining ? `<p class="intro-text-block">${esc(remaining)}</p>` : ''}</div>`,
    );
    blocks.slice(1).forEach((block) => {
      if (isQuoteBlock(block)) {
        parts.push(
          `<div class="quote-section"><span class="quote-mark">“</span><p class="quote-text">${esc(stripQuotes(block))}</p></div>`,
        );
      } else {
        parts.push(`<p class="body-text">${esc(block)}</p>`);
      }
    });
    article.innerHTML = parts.join('');
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat pagination (20 transaksi per halaman, selaras 1 halaman API)
// ---------------------------------------------------------------------------

const RIWAYAT_PAGE_SIZE = 20;
// DRF PageNumberPagination memakai PAGE_SIZE tetap 20 (tanpa param page_size).
const RIWAYAT_API_PAGE_SIZE = 20;

// Static in-memory source so plain arrays and lazy server sources share the
// same async pager contract ({ total, init, loadRange }).
function arraySource(items) {
  const list = Array.isArray(items) ? items : [];
  return {
    total: list.length,
    loaded: true,
    init: async () => {},
    loadRange: async (start, end) => list.slice(start, end),
  };
}

// Lazy server-side source over one `/api/transactions/` query. Only the API
// pages covering the visible UI page are fetched, then cached in memory, so a
// user with thousands of rows never downloads rows they have not opened yet.
function createPagedList(path, { signal } = {}) {
  const pages = new Map();
  const inflight = new Map();
  let total = 0;
  let pageSize = RIWAYAT_API_PAGE_SIZE;
  let loaded = false;

  const fetchPage = (page) => {
    if (pages.has(page)) return Promise.resolve(pages.get(page));
    if (inflight.has(page)) return inflight.get(page);
    const req = api
      .get(withPage(path, page), { signal })
      .then((data) => {
        const rows = asList(data);
        if (page === 1) {
          total = data && typeof data.count === 'number' ? data.count : rows.length;
          if (rows.length > 0) pageSize = rows.length;
          loaded = true;
        }
        pages.set(page, rows);
        return rows;
      })
      .catch((err) => {
        // Requesting past the last page returns 404; treat it as an empty tail.
        if (err && err.status === 404 && page > 1) {
          pages.set(page, []);
          return [];
        }
        throw err;
      })
      .finally(() => {
        inflight.delete(page);
      });
    inflight.set(page, req);
    return req;
  };

  const init = async () => {
    if (loaded) return;
    await fetchPage(1);
  };

  return {
    get total() {
      return total;
    },
    get loaded() {
      return loaded;
    },
    init,
    async loadRange(start, end) {
      await init();
      const maxPage = Math.max(1, Math.ceil(total / pageSize));
      const firstPage = Math.floor(start / pageSize) + 1;
      const lastPage = Math.min(maxPage, Math.floor((Math.max(start, end) - 1) / pageSize) + 1);
      const wanted = [];
      for (let p = firstPage; p <= lastPage; p += 1) wanted.push(p);
      const chunks = await Promise.all(wanted.map((p) => fetchPage(p)));
      const base = (firstPage - 1) * pageSize;
      const rows = [];
      chunks.forEach((chunk) => rows.push(...(chunk || [])));
      return rows.slice(start - base, end - base);
    },
  };
}

// Lazily merge several descending streams into one descending stream. Each
// stream yields rows in `-created_at` order; ties keep the earlier stream
// first so the order matches the old stable sort over the concatenated lists.
function createMergedSource(streams, getTime) {
  const stamp = (item) => {
    const d = parseDate(getTime(item));
    return d ? d.getTime() : 0;
  };
  const states = streams.map((src) => ({
    src,
    cursor: 0,
    head: null,
    hasHead: false,
    exhausted: false,
    pending: null,
  }));
  const cache = [];
  let chain = Promise.resolve();

  const ensureHead = (state) => {
    if (state.hasHead || state.exhausted) return Promise.resolve();
    if (state.pending) return state.pending;
    if (state.cursor >= state.src.total) {
      state.exhausted = true;
      return Promise.resolve();
    }
    state.pending = state.src
      .loadRange(state.cursor, state.cursor + 1)
      .then((rows) => {
        if (!rows || !rows.length) {
          state.exhausted = true;
          return;
        }
        state.head = rows[0];
        state.hasHead = true;
      })
      .finally(() => {
        state.pending = null;
      });
    return state.pending;
  };

  const fill = (lastIndex) => {
    const run = async () => {
      while (cache.length <= lastIndex) {
        await Promise.all(states.map(ensureHead));
        let pick = null;
        let pickTime = -Infinity;
        for (const state of states) {
          if (!state.hasHead) continue;
          const t = stamp(state.head);
          if (pick === null || t > pickTime) {
            pick = state;
            pickTime = t;
          }
        }
        if (!pick) break;
        cache.push(pick.head);
        pick.head = null;
        pick.hasHead = false;
        pick.cursor += 1;
      }
    };
    chain = chain.then(run, run);
    return chain;
  };

  return {
    get total() {
      return states.reduce((acc, s) => acc + s.src.total, 0);
    },
    init: () => Promise.all(states.map((s) => (s.src.init ? s.src.init() : null))),
    async loadRange(start, end) {
      await fill(end - 1);
      return cache.slice(start, end);
    },
  };
}

// Render a riwayat list in pages of at most 20 transactions. Every item of the
// sorted list appears on exactly one page (no gap, no duplicate) and the pager
// bar (Sebelumnya / Berikutnya) is only shown when there is more than one page.
// `source` is a lazy paged/merged source or a plain array; page changes load
// only the rows needed for the requested page.
function paginateRiwayat(container, source, renderSlice, opts = {}) {
  const src = Array.isArray(source) ? arraySource(source) : source;
  const next = container.nextElementSibling;
  if (next && next.classList.contains('sntr-pager')) next.remove();

  const pager = document.createElement('div');
  pager.className = 'sntr-pager';
  pager.setAttribute('role', 'navigation');
  pager.setAttribute('aria-label', 'Navigasi halaman riwayat');
  pager.innerHTML = `
    <button type="button" class="sntr-pager-btn" data-pager="prev" aria-label="Halaman sebelumnya">‹ Sebelumnya</button>
    <span class="sntr-pager-info" aria-live="polite"></span>
    <button type="button" class="sntr-pager-btn" data-pager="next" aria-label="Halaman berikutnya">Berikutnya ›</button>
  `;
  container.insertAdjacentElement('afterend', pager);
  const prevBtn = qs('[data-pager="prev"]', pager);
  const nextBtn = qs('[data-pager="next"]', pager);
  const infoEl = qs('.sntr-pager-info', pager);
  let page = 1;
  let busy = false;
  let token = 0;
  let lastSlice = [];
  let lastTotal = 0;

  const totalPages = () => Math.max(1, Math.ceil(Math.max(0, Number(src.total) || 0) / RIWAYAT_PAGE_SIZE));

  const paint = () => {
    const pages = totalPages();
    if (pages <= 1) {
      pager.classList.add('sntr-hidden');
      return;
    }
    pager.classList.remove('sntr-hidden');
    const start = (page - 1) * RIWAYAT_PAGE_SIZE;
    const from = start + 1;
    const to = Math.min(lastTotal, start + lastSlice.length);
    infoEl.innerHTML = `Halaman <strong>${page}</strong> dari <strong>${pages}</strong><br />${numberID(from)}–${numberID(to)} dari ${numberID(lastTotal)} transaksi`;
    prevBtn.disabled = busy || page <= 1;
    nextBtn.disabled = busy || page >= pages;
  };

  const load = async (target, { scroll = false, initial = false } = {}) => {
    const pages = totalPages();
    if (target < 1 || target > pages) return;
    if (!initial && (busy || target === page)) return;
    const my = ++token;
    busy = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    if (!initial) infoEl.textContent = 'Memuat halaman...';
    const start = (target - 1) * RIWAYAT_PAGE_SIZE;
    try {
      const slice = await src.loadRange(start, start + RIWAYAT_PAGE_SIZE);
      if (my !== token) return;
      page = target;
      lastSlice = Array.isArray(slice) ? slice : [];
      lastTotal = Math.max(0, Number(src.total) || 0);
      busy = false;
      renderSlice(lastSlice);
      paint();
      if (scroll) {
        const top = container.getBoundingClientRect().top + window.scrollY - 16;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    } catch (err) {
      if (my !== token) return;
      busy = false;
      paint();
      if (!(err && err.name === 'AbortError')) {
        console.warn('[riwayat:pager]', err);
        if (typeof opts.onError === 'function') opts.onError(err);
      }
    }
  };

  const go = (target) => {
    if (busy || target === page || target < 1 || target > totalPages()) return;
    load(target, { scroll: true });
  };
  prevBtn.addEventListener('click', () => go(page - 1));
  nextBtn.addEventListener('click', () => go(page + 1));

  load(1, { initial: true });
}

// ---------------------------------------------------------------------------
// Riwayat: bonus
// ---------------------------------------------------------------------------

export function bindRiwayatBonus(root, ctx) {
  const totalEl = qs('.total-bonus-card .bonus-amount', root) || qs('.bonus-amount', root);
  const countEl = qs('.bonus-count', root);
  const container = qs('#section-history .container', root);
  const groupTpl = container ? qs('.history-group', container)?.cloneNode(true) || null : null;
  const itemTpl = groupTpl ? qs('.timeline-item', groupTpl)?.cloneNode(true) || null : null;
  if (!container || !groupTpl || !itemTpl) return null;

  (async () => {
    // Server-side filter + lazy pages: hanya halaman yang dibuka yang diambil.
    const list = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'MISSIONS', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    const statsP = safe(
      () => api.get('/api/auth/balance-statistics/all-time/', { signal: ctx.signal }),
      null,
      'riwayat-bonus:stats',
    );
    const listInitP = safe(() => list.init(), null, 'riwayat-bonus:list');

    // Daftar dirender begitu halaman pertama siap; total bonus menyusul sendiri.
    const renderList = async () => {
      await listInitP;
      if (ctx.signal.aborted || !list.loaded) return;
      if (countEl) countEl.innerHTML = `<strong>${numberID(list.total)}</strong> bonus diterima`;
      paginateRiwayat(
        container,
        list,
        (slice) => {
          const groups = groupByDate(slice, (t) => t.created_at);
          renderClones(
            container,
            groupTpl,
            groups,
            (gNode, g) => {
              setText(qs('.date-header', gNode), g.label);
              renderClones(
                gNode,
                itemTpl,
                g.items,
                (n, t) => {
                  setText(qs('.history-title', n), txTitle(t));
                  setText(qs('.history-desc', n), txDesc(t));
                  setText(qs('.history-time', n), timeWIB(t.created_at) || '-');
                  setText(qs('.history-amount', n), signedRupiah(toNumber(t.amount)));
                },
                { keep: 1 },
              );
            },
            { emptyText: 'Belum ada riwayat bonus' },
          );
        },
        { onError: (err) => toastErr(ctx, err, 'Gagal memuat halaman riwayat bonus.') },
      );
    };

    const renderTotal = async () => {
      const stats = await statsP;
      if (ctx.signal.aborted) return;
      let sum = stats && stats.missions_total !== undefined ? toNumber(stats.missions_total) : null;
      if (sum === null) {
        // Fallback bila endpoint statistik gagal: jumlahkan transaksi misi selesai.
        const all = await safe(
          () => fetchAll('/api/transactions/' + buildQuery({ type: 'MISSIONS', status: 'COMPLETED' }), { signal: ctx.signal }),
          null,
          'riwayat-bonus:fallback',
        );
        if (ctx.signal.aborted || all === null) return;
        sum = all.reduce((acc, t) => acc + toNumber(t.amount), 0);
      }
      setText(totalEl, signedRupiah(sum));
    };

    await Promise.all([renderList(), renderTotal()]);
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat: komoditi (investment positions & profit)
// ---------------------------------------------------------------------------

// Riwayat komoditi mencatat profit harian (siklus 24 jam), bukan durasi penuh
// investasi. Jendela waktu dibatasi ke siklus profit terakhir yang berakhir di
// klaim terakhir (atau klaim berikutnya bila belum pernah klaim).
function profitCycleWindow(inv) {
  const created = parseDate(inv.created_at);
  const endRaw =
    inv.last_claim_time || inv.next_claim_time_calculated || inv.next_claim_time || inv.expires_at || inv.updated_at;
  const end = parseDate(endRaw) || created;
  if (!created || !end) return { start: inv.created_at, end: endRaw };
  let cycleMs = 24 * 60 * 60 * 1000;
  if (String(inv.claim_reset_mode || '').toLowerCase() === 'after_purchase') {
    const resetHours = toNumber(inv.claim_reset_hours);
    if (resetHours > 0) cycleMs = resetHours * 60 * 60 * 1000;
  }
  const startMs = Math.max(created.getTime(), end.getTime() - cycleMs);
  return { start: new Date(startMs), end };
}

// ID posisi tampilan untuk riwayat komoditi. Sengaja tidak memakai trx_id /
// transaction_id asli dari backend agar tidak ada jejak nomor transaksi admin;
// formatnya TR-YYMMDD#### dan deterministik per investasi (stabil tiap render).
function fakePositionId(inv) {
  const p = jakartaParts(inv.created_at);
  const datePart = p ? `${pad2(p.year % 100)}${pad2(p.month)}${pad2(p.day)}` : '000000';
  const key = `${inv.id ?? ''}:${inv.created_at ?? ''}:${inv.product ?? inv.product_name ?? ''}`;
  let seed = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    seed ^= key.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  let x = seed >>> 0;
  x ^= x << 13;
  x >>>= 0;
  x ^= x >>> 17;
  x ^= x << 5;
  x >>>= 0;
  return `TR-${datePart}${String(x % 10000).padStart(4, '0')}`;
}

function fillKomoditiItem(node, inv) {
  const name = inv.product_name || 'Komoditi';
  setText(qs('.hc-icon', node), initials(name));
  const info = qs('.hc-info', node);
  if (info && info.children[0]) info.children[0].textContent = name;
  const cat = qs('.hc-category', node);
  if (cat) {
    setText(qs('.text-sm', cat), inv.product_golongan || 'Komoditi');
    const methodBadge = qs('.badge', cat);
    if (methodBadge) methodBadge.textContent = 'Automatic executed';
  }
  const profit = toNumber(inv.total_claimed_profit ?? inv.total_claimed_amount ?? 0);
  const amountWrap = qs('.hc-amount', node);
  if (amountWrap) {
    const valEl = amountWrap.children[0];
    if (valEl) {
      valEl.textContent = signedRupiah(profit);
      valEl.classList.toggle('text-green', profit >= 0);
    }
    const pctBadge = qs('.badge', amountWrap);
    if (pctBadge) {
      const base = toNumber(inv.total_amount);
      pctBadge.textContent = pct(base > 0 ? (profit / base) * 100 : toNumber(inv.profit_rate));
    }
  }
  const timeBlocks = qsa('.hc-time-block', node);
  const cycle = profitCycleWindow(inv);
  if (timeBlocks[0]) {
    const divs = qsa('div', timeBlocks[0]);
    // Jam masuk profit kemarin = awal siklus profit 24 jam (tanggal + jam:menit:detik).
    if (divs[0]) divs[0].textContent = cycleTimeLabel('Buka', cycle.start);
    // Nilai sisi "Buka" = modal produk (harga satuan instrumen), bukan total lot.
    const modal = inv.product_price ?? inv.total_amount;
    if (divs[1]) divs[1].textContent = numberID(modal);
  }
  if (timeBlocks[1]) {
    const divs = qsa('div', timeBlocks[1]);
    // Jam masuk profit hari ini = akhir siklus profit (klaim terakhir / klaim berikutnya).
    if (divs[0]) divs[0].textContent = cycleTimeLabel('Tutup', cycle.end);
    // Nilai sisi "Tutup" = profit yang sudah didapat (sama dengan angka profit di header kartu).
    if (divs[1]) divs[1].textContent = numberID(profit);
  }
  setText(qs('.hc-duration span', node), formatDuration(cycle.start, cycle.end));
  setText(
    qs('.hc-bottom', node),
    `Lot ${numberID(inv.quantity, 2)} · ID posisi ${fakePositionId(inv)} · Automatic executed`,
  );
}

export function bindRiwayatKomoditi(root, ctx) {
  const summaryAmount = qs('.summary-top .summary-titles h2', root);
  const summaryBadge = qs('.summary-top .badge', root);
  const chartEl = qs('.chart-container', root);
  const statEls = qsa('.summary-stats .stat-item', root);
  const historyEl = qs('.history-section', root);
  const groupTpl = historyEl ? qs('.history-group', historyEl)?.cloneNode(true) || null : null;
  const itemTpl = groupTpl ? qs('.timeline-item', groupTpl)?.cloneNode(true) || null : null;
  if (!historyEl) return null;

  (async () => {
    const interest = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'INTEREST', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    const today = dateKey(new Date());
    const chartStart = shiftDateKey(today, -6);
    // Semua request dimulai paralel. Riwayat posisi dirender begitu
    // /api/investments/ siap; ringkasan & grafik menyusul tanpa menahan daftar.
    const invP = safe(() => api.get('/api/investments/', { signal: ctx.signal }), null, 'riwayat-komoditi:investments');
    const statsP = safe(
      () => api.get('/api/auth/balance-statistics/all-time/', { signal: ctx.signal }),
      null,
      'riwayat-komoditi:stats',
    );
    const interestP = safe(() => interest.init(), null, 'riwayat-komoditi:interest');
    const windowP = safe(
      () =>
        fetchAll(
          '/api/transactions/' + buildQuery({ type: 'INTEREST', status: 'COMPLETED', start_date: chartStart }),
          { signal: ctx.signal },
        ),
      null,
      'riwayat-komoditi:interest-window',
    );

    const renderHistory = async () => {
      const invData = await invP;
      if (ctx.signal.aborted || invData === null) return;
      if (!groupTpl || !itemTpl) return;
      const list = sortDesc(asList(invData), (inv) => inv.created_at || inv.expires_at);
      paginateRiwayat(
        historyEl,
        list,
        (slice) => {
          const groups = groupByDate(slice, (inv) => inv.created_at || inv.expires_at);
          renderClones(
            historyEl,
            groupTpl,
            groups,
            (gNode, g) => {
              setText(qs('.group-header h3', gNode), g.label);
              const groupSum = g.items.reduce(
                (acc, inv) => acc + toNumber(inv.total_claimed_profit ?? inv.total_claimed_amount ?? 0),
                0,
              );
              setText(qs('.group-header span', gNode), signedRupiah(groupSum));
              const timeline = qs('.timeline', gNode);
              if (timeline) renderClones(timeline, itemTpl, g.items, fillKomoditiItem, { keep: 1 });
            },
            { emptyText: 'Belum ada riwayat hasil komoditi' },
          );
        },
        { onError: (err) => toastErr(ctx, err, 'Gagal memuat halaman riwayat komoditi.') },
      );
    };

    const renderSummary = async () => {
      const [invData, stats] = await Promise.all([invP, statsP]);
      const interestOk = await interestP.then(() => interest.loaded);
      if (ctx.signal.aborted || (invData === null && !interestOk)) return;
      const investments = asList(invData);
      const interestCount = interestOk ? interest.total : 0;
      let totalProfit;
      if (interestCount === 0) {
        // Sama seperti sebelumnya: tanpa transaksi INTEREST, pakai total klaim investasi.
        totalProfit = investments.reduce(
          (acc, inv) => acc + toNumber(inv.total_claimed_profit ?? inv.total_claimed_amount ?? 0),
          0,
        );
      } else if (stats && stats.interest_total !== undefined) {
        totalProfit = toNumber(stats.interest_total);
      } else {
        // Fallback bila statistik gagal: jumlahkan transaksi INTEREST selesai.
        const all = await safe(
          () => fetchAll('/api/transactions/' + buildQuery({ type: 'INTEREST', status: 'COMPLETED' }), { signal: ctx.signal }),
          null,
          'riwayat-komoditi:interest-fallback',
        );
        if (ctx.signal.aborted || all === null) return;
        totalProfit = all.reduce((acc, t) => acc + toNumber(t.amount), 0);
      }
      setText(summaryAmount, signedRupiah(totalProfit));
      const totalInvested = investments.reduce((acc, inv) => acc + toNumber(inv.total_amount), 0);
      if (summaryBadge) {
        if (totalInvested > 0) {
          summaryBadge.classList.remove('sntr-hidden');
          summaryBadge.textContent = pct((totalProfit / totalInvested) * 100);
        } else {
          summaryBadge.classList.add('sntr-hidden');
        }
      }

      const activePositions = investments.filter((inv) => String(inv.status || '').toUpperCase() === 'ACTIVE').length;
      const profitTxCount =
        interestCount > 0
          ? interestCount
          : investments.reduce((acc, inv) => acc + Number(inv.claims_count || 0), 0);
      const labels = ['Transaksi Profit', 'Produk Aktif', 'Total Profit'];
      const values = [numberID(profitTxCount), numberID(activePositions), rupiah(totalProfit)];
      statEls.slice(0, 3).forEach((item, i) => {
        const spans = qsa('span', item);
        if (spans[0]) spans[0].textContent = labels[i];
        if (spans[1]) spans[1].textContent = values[i];
      });
    };

    const renderChart = async () => {
      const windowData = await windowP;
      if (ctx.signal.aborted || !chartEl) return;
      const daily = new Map();
      (windowData || []).forEach((t) => {
        const k = dateKey(t.created_at);
        if (k) daily.set(k, (daily.get(k) || 0) + toNumber(t.amount));
      });
      const days = [];
      for (let i = 6; i >= 0; i -= 1) {
        const k = shiftDateKey(today, -i);
        const stamp = `${k}T12:00:00+07:00`;
        days.push({ key: k, sum: daily.get(k) || 0, day: k.slice(8, 10), month: monthShort(stamp) });
      }
      if (!days.some((d) => d.sum > 0)) {
        chartEl.style.display = 'none';
        chartEl.innerHTML = '';
      } else {
        const max = Math.max(...days.map((d) => d.sum), 0);
        chartEl.style.display = '';
        chartEl.innerHTML = days
          .map((d) => {
            const h = d.sum > 0 ? Math.max(4, Math.round((d.sum / max) * 64)) : 4;
            const cls = d.sum > 0 ? 'bg-gradient-green' : 'bg-gradient-blue';
            return `<div class="chart-col"><div class="chart-bar ${cls}" style="height:${h}px"></div><div class="chart-label"><span class="day">${esc(d.day)}</span><span class="month">${esc(d.month)}</span></div></div>`;
          })
          .join('');
      }
    };

    await Promise.all([renderHistory(), renderSummary(), renderChart()]);
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat: isi saldo (deposits)
// ---------------------------------------------------------------------------

export function bindRiwayatIsiSaldo(root, ctx) {
  const totalEl = qs('.summary-amount', root);
  const descEl = qs('.summary-desc', root);
  const chartEl = qs('.summary-chart', root);
  const historyEl = qs('.history-container', root);
  const groupTpl = historyEl ? qs('.history-group', historyEl)?.cloneNode(true) || null : null;
  const itemTpl = groupTpl ? qs('.history-item', groupTpl)?.cloneNode(true) || null : null;
  if (!historyEl) return null;

  (async () => {
    const list = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'DEPOSIT', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    const today = dateKey(new Date());
    const chartStart = shiftDateKey(today, -5);
    // Semua request dimulai paralel; daftar dirender begitu halaman pertama
    // siap, ringkasan & grafik menyusul tanpa menahan daftar.
    const statsP = safe(
      () => api.get('/api/auth/balance-statistics/all-time/', { signal: ctx.signal }),
      null,
      'riwayat-isi-saldo:stats',
    );
    const listInitP = safe(() => list.init(), null, 'riwayat-isi-saldo:list');
    const windowP = safe(
      () =>
        fetchAll(
          '/api/transactions/' + buildQuery({ type: 'DEPOSIT', status: 'COMPLETED', start_date: chartStart }),
          { signal: ctx.signal },
        ),
      null,
      'riwayat-isi-saldo:chart',
    );

    const renderList = async () => {
      await listInitP;
      if (ctx.signal.aborted || !list.loaded) return;
      if (!groupTpl || !itemTpl) return;
      historyEl.classList.remove('sntr-hidden');
      paginateRiwayat(
        historyEl,
        list,
        (slice) => {
          const groups = groupByDate(slice, (t) => t.created_at);
          renderClones(
            historyEl,
            groupTpl,
            groups,
            (gNode, g) => {
              setText(qs('.history-date', gNode), g.label);
              const listNode = qs('.history-list', gNode);
              if (!listNode) return;
              renderClones(
                listNode,
                itemTpl,
                g.items,
                (node, t) => {
                  setText(qs('.history-amount', node), signedRupiah(toNumber(t.amount)));
                  setText(
                    qs('.history-details', node),
                    `${gatewayOf(t)} · ${timeWIB(t.created_at) || '-'} · ID ${maskTrxId(t.trx_id)}`,
                  );
                  const img = qs('.history-icon img', node);
                  if (img) {
                    img.style.opacity = '1';
                    img.alt = 'Success';
                  }
                },
                { keep: 1 },
              );
            },
            { emptyText: 'Belum ada riwayat isi saldo' },
          );
        },
        { onError: (err) => toastErr(ctx, err, 'Gagal memuat halaman riwayat isi saldo.') },
      );
    };

    const renderSummary = async () => {
      const stats = await statsP;
      if (ctx.signal.aborted) return;
      let total;
      let count;
      if (stats && stats.total_deposit_completed !== undefined) {
        total = toNumber(stats.total_deposit_completed);
        if (stats.total_deposit_count !== undefined) {
          count = Number(stats.total_deposit_count);
        } else {
          await listInitP;
          count = list.loaded ? list.total : 0;
        }
      } else {
        const all = await safe(
          () => fetchAll('/api/transactions/' + buildQuery({ type: 'DEPOSIT', status: 'COMPLETED' }), { signal: ctx.signal }),
          null,
          'riwayat-isi-saldo:fallback',
        );
        if (ctx.signal.aborted || all === null) return;
        total = all.reduce((acc, t) => acc + toNumber(t.amount), 0);
        count = all.length;
      }
      const avg = count ? total / count : 0;
      setText(totalEl, rupiah(total));
      setText(descEl, `${numberID(count)} transaksi · rata-rata ${compactRupiah(avg)}`);
    };

    const renderChart = async () => {
      const windowData = await windowP;
      if (ctx.signal.aborted || !chartEl) return;
      const daily = new Map();
      (windowData || []).forEach((t) => {
        const k = dateKey(t.created_at);
        if (k) daily.set(k, (daily.get(k) || 0) + Math.abs(toNumber(t.amount)));
      });
      const days = [];
      for (let i = 5; i >= 0; i -= 1) {
        const k = shiftDateKey(today, -i);
        const stamp = `${k}T12:00:00+07:00`;
        const p = jakartaParts(stamp);
        days.push({ sum: daily.get(k) || 0, label: p ? `${p.day} ${monthShort(stamp)}` : '' });
      }
      const max = Math.max(...days.map((d) => d.sum), 0);
      chartEl.classList.remove('sntr-hidden');
      chartEl.innerHTML = days
        .map((d) => {
          const filled = max > 0 && d.sum > 0;
          const h = filled ? Math.round((d.sum / max) * 54) + 5 : 5;
          const bg = filled
            ? 'linear-gradient(180deg,#4ade80 0%,#16a34a 100%)'
            : 'rgba(148,163,184,0.3)';
          return `<div class="chart-bar-group"><div class="chart-bar" style="height:${h}px;background:${bg}"></div><span class="chart-date">${esc(d.label)}</span></div>`;
        })
        .join('');
    };

    await Promise.all([renderList(), renderSummary(), renderChart()]);
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat: kehadiran (attendance)
// ---------------------------------------------------------------------------

export function bindRiwayatKehadiran(root, ctx) {
  const timeEl = qs('.info-time', root);
  const rangeEl = qs('.info-range', root);
  const clockEl = qs('.clock-graphic', root);
  const statEls = qsa('.summary-divider .stat-item', root);
  const historyEl = qs('#section-history .history-container', root);
  const groupTpl = historyEl ? qs('.day-group', historyEl)?.cloneNode(true) || null : null;
  const rowTpl = groupTpl ? qs('.timeline-row', groupTpl)?.cloneNode(true) || null : null;
  if (!historyEl) return null;

  (async () => {
    // Semua request dimulai paralel. Daftar absen dirender begitu log siap;
    // ringkasan statistik menyusul sendiri tanpa menahan daftar.
    const logsP = safe(() => fetchAll('/api/attendance/logs/', { signal: ctx.signal }), null, 'riwayat-kehadiran:logs');
    const streakP = safe(
      () => api.get('/api/attendance/logs/streak/', { signal: ctx.signal }),
      null,
      'riwayat-kehadiran:streak',
    );
    // Nomor "Absen hari ke-N" bersifat kumulatif: tidak pernah kembali ke hari
    // ke-1 walau ada hari yang terlewat. Log terbaru mendapat nomor total
    // kehadiran, log sebelumnya berkurang satu per satu.
    let sortedLogs = null;
    let logIndex = null;
    let knownCount = null;
    let dayTotal = 0;
    const dayTotalFor = () => Math.max(sortedLogs ? sortedLogs.length : 0, knownCount || 0);
    const dayNumberOf = (log) => {
      if (!logIndex || !logIndex.has(log)) return dayTotal;
      return dayTotal - logIndex.get(log);
    };
    const refreshDayTitles = () => {
      qsa('.timeline-row', historyEl).forEach((row) => {
        const log = row.__sntrLog;
        if (!log) return;
        setText(qs('.history-title', row), `Absen hari ke-${numberID(dayNumberOf(log))}`);
      });
    };

    const renderLogs = async () => {
      const logsData = await logsP;
      if (ctx.signal.aborted) return;
      if (logsData === null) {
        // Log gagal dimuat: tampilkan status kosong pada jam/rentang bila
        // statistik tersedia; bila keduanya gagal biarkan skeleton settle.
        const streakData = await streakP;
        if (ctx.signal.aborted || streakData === null) return;
        setText(timeEl, '-');
        if (clockEl) clockEl.classList.remove('is-ready');
        if (rangeEl) rangeEl.textContent = 'Belum ada data absen';
        return;
      }
      const logs = sortDesc(logsData || [], (l) => l.created_at || (l.date ? `${l.date}T12:00:00+07:00` : null));
      sortedLogs = logs;
      logIndex = new Map();
      logs.forEach((log, idx) => logIndex.set(log, idx));
      dayTotal = dayTotalFor();

      const logDay = (l) => (l.date ? String(l.date).slice(0, 10) : dateKey(l.created_at) || '');
      const yesterdayKey = shiftDateKey(dateKey(new Date()), -1);
      const baseLog =
        logs.find((l) => logDay(l) === yesterdayKey) ||
        logs.find((l) => logDay(l) && logDay(l) < yesterdayKey) ||
        null;
      const baseParts = baseLog ? jakartaParts(baseLog.created_at) : null;
      if (baseParts) {
        setText(timeEl, minutesLabel(baseParts.hour * 60 + baseParts.minute));
        if (clockEl) {
          const hourDeg = ((baseParts.hour % 12) + baseParts.minute / 60) * 30;
          clockEl.style.setProperty('--hour-deg', `${hourDeg}deg`);
          clockEl.style.setProperty('--minute-deg', `${baseParts.minute * 6}deg`);
          clockEl.classList.add('is-ready');
        }
      } else {
        setText(timeEl, '-');
        if (clockEl) clockEl.classList.remove('is-ready');
      }

      const minutes = logs
        .map((l) => {
          const p = jakartaParts(l.created_at);
          return p ? p.hour * 60 + p.minute : null;
        })
        .filter((m) => m !== null);
      if (minutes.length) {
        const min = Math.min(...minutes);
        const max = Math.max(...minutes);
        if (rangeEl) rangeEl.innerHTML = `Paling pagi ${esc(minutesLabel(min))}<br />Paling siang ${esc(minutesLabel(max))}`;
      } else if (rangeEl) {
        rangeEl.textContent = 'Belum ada data absen';
      }

      if (groupTpl && rowTpl) {
        paginateRiwayat(historyEl, logs, (slice) => {
          const groups = groupByDate(slice, (l) => (l.date ? `${l.date}T12:00:00+07:00` : l.created_at));
          renderClones(
            historyEl,
            groupTpl,
            groups,
            (gNode, g) => {
              setText(qs('.day-title', gNode), g.label);
              renderClones(
                gNode,
                rowTpl,
                g.items,
                (row, log) => {
                  row.__sntrLog = log;
                  const dayStamp = log.date ? `${log.date}T12:00:00+07:00` : log.created_at;
                  setText(qs('.history-title', row), `Absen hari ke-${numberID(dayNumberOf(log))}`);
                  setText(qs('.history-date', row), formatDayName(dayStamp) || '-');
                  setText(qs('.history-time', row), log.created_at ? `Check-in ${timeHM(log.created_at)} WIB` : '-');
                  setText(qs('.history-bonus', row), signedRupiah(toNumber(log.amount)));
                },
                { keep: 1 },
              );
            },
            { emptyText: 'Belum ada riwayat kehadiran' },
          );
        });
      }
    };

    const renderStats = async () => {
      const streakData = await streakP;
      if (ctx.signal.aborted) return;
      if (streakData === null) {
        // Statistik gagal: tunggu log untuk fallback hitung dari daftar.
        const logsData = await logsP;
        if (ctx.signal.aborted || logsData === null) return;
      }
      const logs = sortedLogs || [];
      const streak = streakData || {};
      const totalAmount =
        streak.total_claimed_amount !== undefined
          ? toNumber(streak.total_claimed_amount)
          : logs.reduce((acc, l) => acc + toNumber(l.amount), 0);
      const totalCount = streak.total_claim_count !== undefined ? Number(streak.total_claim_count) : logs.length;
      knownCount = totalCount;
      const nextTotal = dayTotalFor();
      if (sortedLogs && nextTotal !== dayTotal) {
        dayTotal = nextTotal;
        refreshDayTitles();
      }
      const values = [rupiah(totalAmount), `${numberID(totalCount)} hari`, `${numberID(streak.streak ?? 0)} hari`];
      statEls.slice(0, 3).forEach((item, i) => {
        const val = qs('.stat-value', item);
        if (val) val.textContent = values[i];
      });
    };

    await Promise.all([renderLogs(), renderStats()]);
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat: lainnya (admin credit, lucky draw, product purchase, WD refund)
// ---------------------------------------------------------------------------

function roulettePrizeName(trx) {
  const m = /^Roulette prize(?: redemption)?:\s*(.+?)(?:\s*\(\d+\s*points\))?\s*$/i.exec(
    String(trx.description || '').trim(),
  );
  return m ? m[1] : '';
}

function purchaseName(trx) {
  if (trx.product_name) return String(trx.product_name);
  const m = /^Purchase\s+(.+?)(?:\s*\(x\d+\))?\s*$/i.exec(String(trx.description || '').trim());
  return m ? m[1] : '';
}

// Display copy/sign rules for the four categories shown on this page.
function lainnyaCopy(trx) {
  const type = String(trx.type || '').toUpperCase();
  const amount = Math.abs(toNumber(trx.amount));
  if (type === 'CREDIT') {
    return {
      title: 'Sentra menambahkan',
      desc: 'Kamu mendapatkan saldo tambahan dari Sentra sebesar,',
      negative: false,
      hideAmount: false,
    };
  }
  if (type === 'REJECT') {
    return {
      title: 'Saldo bertambah',
      desc: 'Saldo dikembalikan dari penarikan yang dibatalkan,',
      negative: false,
      hideAmount: false,
    };
  }
  if (type === 'INVESTMENTS') {
    const name = purchaseName(trx);
    return {
      title: 'Saldo digunakan',
      desc: name ? `Mengaktifkan instrumen ${name} sebesar,` : 'Mengaktifkan instrumen sebesar,',
      negative: true,
      hideAmount: false,
    };
  }
  if (type === 'REDEEM') {
    return {
      title: 'Penukaran hadiah',
      desc: txDesc(trx),
      negative: false,
      hideAmount: amount <= 0,
    };
  }
  const prize = roulettePrizeName(trx);
  return {
    title: 'Hadiah lucky draw',
    desc:
      amount > 0
        ? 'Melakukan putaran hadiah dan mendapatkan bonus tambahan'
        : `Melakukan putaran hadiah dan mendapatkan ${prize || 'hadiah'}`,
    negative: false,
    hideAmount: amount <= 0,
  };
}

export function bindRiwayatLainnya(root, ctx) {
  const summaryTitle = qs('.summary-title', root);
  const container = qs('#section-history .history-container', root);
  const groupTpl = container ? qs('.date-group', container)?.cloneNode(true) || null : null;
  const itemTpl = groupTpl ? qs('.transaction-item', groupTpl)?.cloneNode(true) || null : null;
  if (!container) return null;

  (async () => {
    // Tiga tipe tanpa filter deskripsi langsung di-page di server.
    const credits = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'CREDIT', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    const invests = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'INVESTMENTS', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    const refunds = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'REJECT', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    // BONUS/REDEEM tetap disaring di klien (hanya hadiah roulette) sehingga
    // diambil lengkap; fetchAll kini paralel dan sudah difilter status selesai.
    const [bonuses, redeems, creditOk, investOk, refundOk] = await Promise.all([
      safe(
        () => fetchAll('/api/transactions/' + buildQuery({ type: 'BONUS', status: 'COMPLETED' }), { signal: ctx.signal }),
        null,
        'riwayat-lainnya:bonus',
      ),
      safe(
        () => fetchAll('/api/transactions/' + buildQuery({ type: 'REDEEM', status: 'COMPLETED' }), { signal: ctx.signal }),
        null,
        'riwayat-lainnya:redeem',
      ),
      safe(() => credits.init(), null, 'riwayat-lainnya:credit').then(() => credits.loaded),
      safe(() => invests.init(), null, 'riwayat-lainnya:investments').then(() => invests.loaded),
      safe(() => refunds.init(), null, 'riwayat-lainnya:refund').then(() => refunds.loaded),
    ]);
    if (ctx.signal.aborted) return;
    if (!creditOk && !investOk && !refundOk && bonuses === null && redeems === null) return;
    const rouletteBonus = sortDesc(
      (bonuses || []).filter((t) => /^roulette prize:/i.test(String(t.description || '').trim())),
      (t) => t.created_at,
    );
    const rouletteRedeem = sortDesc(
      (redeems || []).filter((t) => /^roulette prize redemption:/i.test(String(t.description || '').trim())),
      (t) => t.created_at,
    );
    // Urutan stream menjaga prioritas tie-break yang sama dengan sortDesc stabil
    // atas gabungan [credits, bonus, redeem, invests, refunds].
    const list = createMergedSource(
      [
        creditOk ? credits : arraySource([]),
        arraySource(rouletteBonus),
        arraySource(rouletteRedeem),
        investOk ? invests : arraySource([]),
        refundOk ? refunds : arraySource([]),
      ],
      (t) => t.created_at,
    );
    setText(summaryTitle, `${numberID(list.total)} transaksi`);
    if (!groupTpl || !itemTpl) return;
    paginateRiwayat(
      container,
      list,
      (slice) => {
        const groups = groupByDate(slice, (t) => t.created_at);
        renderClones(
          container,
          groupTpl,
          groups,
          (gNode, g) => {
            setText(qs('.date-header', gNode), g.label);
            const listNode = qs('.transaction-list', gNode);
            if (!listNode) return;
            renderClones(
              listNode,
              itemTpl,
              g.items,
              (node, t) => {
                const copy = lainnyaCopy(t);
                setText(qs('.tx-title', node), copy.title);
                setText(qs('.tx-desc', node), copy.desc);
                setText(qs('.tx-time', node), timeWIB(t.created_at) || '-');
                const dot = qs('.timeline-dot', node);
                if (dot) {
                  dot.classList.toggle('dot-green', !copy.negative);
                  dot.classList.toggle('dot-red', copy.negative);
                }
                const amountEl = qs('.tx-amount', node);
                if (amountEl) {
                  if (copy.hideAmount) {
                    amountEl.classList.add('sntr-hidden');
                  } else {
                    amountEl.classList.remove('sntr-hidden');
                    amountEl.textContent = `${copy.negative ? '-' : '+'}${rupiah(Math.abs(toNumber(t.amount)))}`;
                    amountEl.classList.toggle('text-green', !copy.negative);
                    amountEl.classList.toggle('text-red', copy.negative);
                  }
                }
              },
              { keep: 1 },
            );
          },
          { emptyText: 'Belum ada riwayat transaksi' },
        );
      },
      { onError: (err) => toastErr(ctx, err, 'Gagal memuat halaman riwayat transaksi.') },
    );
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat: referral (commissions & downline stats)
// ---------------------------------------------------------------------------

function referralPhone(t) {
  if (t.upline_phone) return String(t.upline_phone);
  const m = /from\s+(\+?\d+)/i.exec(String(t.description || ''));
  return m ? m[1] : '';
}

function referralUser(t, namesByPhone) {
  const local = localPhone(referralPhone(t));
  const uname = (namesByPhone && local && namesByPhone.get(local)) || t.upline_username || '';
  if (uname) return `@${uname}`;
  return local ? `@${local}` : '@pengguna';
}

function referralMaskedPhone(phone) {
  const local = localPhone(phone);
  if (!local) return '';
  if (local.length <= 8) return local;
  return `${local.slice(0, 4)} **** ${local.slice(-4)}`;
}

function referralDesc(t) {
  const type = String(t.type || '').toUpperCase();
  const parts = [type === 'PROFIT_COMMISSION' ? 'Komisi profit' : 'Komisi pembelian'];
  if (t.commission_level !== null && t.commission_level !== undefined && t.commission_level !== '') {
    parts.push(`level ${t.commission_level}`);
  }
  if (t.product_name) parts.push(t.product_name);
  return parts.join(' · ');
}

export function bindRiwayatReferral(root, ctx) {
  const amountEl = qs('.summary-amount', root);
  const badgeEl = qs('.badge-positive', root);
  const chartEl = qs('.summary-chart', root);
  const statEls = qsa('.summary-stats .stat-item', root);
  const container = qs('#section-history .history-container', root);
  const groupTpl = container ? qs('.history-group', container)?.cloneNode(true) || null : null;
  const itemTpl = groupTpl ? qs('.timeline-item', groupTpl)?.cloneNode(true) || null : null;
  if (!container) return null;

  (async () => {
    const purchase = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'PURCHASE_COMMISSION', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    const profit = createPagedList(
      '/api/transactions/' + buildQuery({ type: 'PROFIT_COMMISSION', status: 'COMPLETED' }),
      { signal: ctx.signal },
    );
    // Jendela 6 bulan (mulai tanggal 1 bulan ke-5 mundur) untuk grafik, delta
    // hari ini/kemarin, dan total bulan berjalan.
    const nowP = jakartaParts(new Date()) || { year: 2026, month: 12 };
    let winMonth = nowP.month - 5;
    let winYear = nowP.year;
    while (winMonth <= 0) {
      winMonth += 12;
      winYear -= 1;
    }
    const windowStart = `${winYear}-${pad2(winMonth)}-01`;
    // Semua request dimulai paralel. Daftar komisi dirender begitu halaman
    // pertama tersedia; total, badge, grafik, dan statistik menyusul sendiri.
    const statsP = safe(
      () => api.get('/api/auth/balance-statistics/all-time/', { signal: ctx.signal }),
      null,
      'riwayat-referral:stats',
    );
    const purchaseWinP = safe(
      () =>
        fetchAll(
          '/api/transactions/' +
            buildQuery({ type: 'PURCHASE_COMMISSION', status: 'COMPLETED', start_date: windowStart }),
          { signal: ctx.signal },
        ),
      null,
      'riwayat-referral:purchase-window',
    );
    const profitWinP = safe(
      () =>
        fetchAll(
          '/api/transactions/' + buildQuery({ type: 'PROFIT_COMMISSION', status: 'COMPLETED', start_date: windowStart }),
          { signal: ctx.signal },
        ),
      null,
      'riwayat-referral:profit-window',
    );
    const downlineP = safe(
      () => api.get('/api/auth/downline-stats/', { signal: ctx.signal }),
      null,
      'riwayat-referral:downline',
    );
    const downlineListP = safe(
      () => api.get('/api/auth/downline-list/', { signal: ctx.signal }),
      null,
      'riwayat-referral:downline-list',
    );
    const purchaseInitP = safe(() => purchase.init(), null, 'riwayat-referral:purchase');
    const profitInitP = safe(() => profit.init(), null, 'riwayat-referral:profit');

    // Commission transactions only carry the member's phone; resolve names
    // from the downline list so each row can show @username + masked number.
    const namesByPhone = new Map();
    const setUserLabel = (node, t) => {
      const userEl = qs('.history-user', node);
      if (!userEl) return;
      const masked = referralMaskedPhone(referralPhone(t));
      userEl.innerHTML = `${esc(referralUser(t, namesByPhone))}${masked ? `<span class="history-phone">${esc(masked)}</span>` : ''}`;
    };

    const renderList = async () => {
      await Promise.all([purchaseInitP, profitInitP]);
      if (ctx.signal.aborted) return;
      const purchaseOk = purchase.loaded;
      const profitOk = profit.loaded;
      if (!purchaseOk && !profitOk) return;
      if (!groupTpl || !itemTpl) return;
      const list = createMergedSource(
        [purchaseOk ? purchase : arraySource([]), profitOk ? profit : arraySource([])],
        (t) => t.created_at,
      );
      paginateRiwayat(
        container,
        list,
        (slice) => {
          const groups = groupByDate(slice, (t) => t.created_at);
          renderClones(
            container,
            groupTpl,
            groups,
            (gNode, g) => {
              setText(qs('.history-date', gNode), g.label);
              const timeline = qs('.timeline', gNode);
              if (!timeline) return;
              renderClones(timeline, itemTpl, g.items, (node, t) => {
                node.__sntrTx = t;
                setUserLabel(node, t);
                setText(qs('.history-desc', node), referralDesc(t));
                setText(qs('.history-time', node), timeWIB(t.created_at) || '-');
                setText(qs('.history-amount', node), signedRupiah(toNumber(t.amount)));
              });
            },
            { emptyText: 'Belum ada riwayat referral' },
          );
        },
        { onError: (err) => toastErr(ctx, err, 'Gagal memuat halaman riwayat referral.') },
      );
    };

    const renderAmount = async () => {
      const stats = await statsP;
      if (ctx.signal.aborted) return;
      if (stats && stats.total_commission !== undefined) {
        setText(amountEl, signedRupiah(toNumber(stats.total_commission)));
        return;
      }
      // Fallback bila statistik gagal: jumlahkan komisi jendela 6 bulan.
      const [purchaseWin, profitWin] = await Promise.all([purchaseWinP, profitWinP]);
      if (ctx.signal.aborted || (purchaseWin === null && profitWin === null)) return;
      const windowRows = [...(purchaseWin || []), ...(profitWin || [])];
      const windowSum = windowRows.reduce((acc, t) => acc + toNumber(t.amount), 0);
      setText(amountEl, signedRupiah(windowSum));
    };

    const renderMonthly = async () => {
      const [purchaseWin, profitWin] = await Promise.all([purchaseWinP, profitWinP]);
      if (ctx.signal.aborted || (purchaseWin === null && profitWin === null)) return;
      const windowRows = [...(purchaseWin || []), ...(profitWin || [])];
      const today = dateKey(new Date());
      const yesterday = shiftDateKey(today, -1);
      const daySum = (key) =>
        windowRows.filter((t) => dateKey(t.created_at) === key).reduce((acc, t) => acc + toNumber(t.amount), 0);
      const todaySum = daySum(today);
      const yestSum = daySum(yesterday);
      let change = 0;
      if (yestSum > 0) change = ((todaySum - yestSum) / yestSum) * 100;
      else if (todaySum > 0) change = 100;
      if (badgeEl) {
        badgeEl.textContent = `${change >= 0 ? '+' : ''}${numberID(change, 0)}%`;
        badgeEl.classList.toggle('badge-negative', change < 0);
      }

      const monthPrefix = today.slice(0, 7);
      const monthSum = windowRows
        .filter((t) => dateKey(t.created_at).startsWith(monthPrefix))
        .reduce((acc, t) => acc + toNumber(t.amount), 0);
      const monthStat = statEls[0];
      if (monthStat) {
        const val = qs('.stat-value', monthStat);
        if (val) val.textContent = rupiah(monthSum);
      }

      if (chartEl) {
        const monthly = new Map();
        windowRows.forEach((t) => {
          const key = dateKey(t.created_at).slice(0, 7);
          if (key) monthly.set(key, (monthly.get(key) || 0) + toNumber(t.amount));
        });
        const months = [];
        for (let i = 5; i >= 0; i -= 1) {
          let m = nowP.month - i;
          let y = nowP.year;
          while (m <= 0) {
            m += 12;
            y -= 1;
          }
          const key = `${y}-${pad2(m)}`;
          months.push({ key, label: monthShort(`${key}-15T12:00:00+07:00`), sum: monthly.get(key) || 0 });
        }
        if (!months.some((m) => m.sum > 0)) {
          chartEl.style.display = 'none';
          chartEl.innerHTML = '';
        } else {
          const max = Math.max(...months.map((m) => m.sum));
          const xStart = 9.05;
          const xEnd = 336.95;
          const yTop = 14;
          const yBase = 56;
          const yFill = 66.5;
          const n = (v) => v.toFixed(2);
          const pts = months.map((m, i) => ({
            x: xStart + ((xEnd - xStart) * i) / (months.length - 1),
            y: yBase - (m.sum / max) * (yBase - yTop),
          }));
          const line = pts.map((p, i) => `${i ? 'L' : 'M'}${n(p.x)} ${n(p.y)}`).join('');
          const dots = pts
            .map((p, i) => {
              const last = i === pts.length - 1;
              return `<circle cx="${n(p.x)}" cy="${n(p.y)}" r="${last ? 4.5 : 2.83}" fill="${last ? '#16A34A' : '#ffffff'}" stroke="#16A34A" stroke-width="1.81"/>`;
            })
            .join('');
          chartEl.innerHTML = `
            <svg class="chart-img" viewBox="0 0 346 70" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik komisi referral 6 bulan terakhir">
              <defs><linearGradient id="rfChartArea" x1="${n(xStart)}" y1="${yTop}" x2="${n(xStart)}" y2="${yFill}" gradientUnits="userSpaceOnUse"><stop stop-color="#22C55E" stop-opacity="0.3"/><stop offset="1" stop-color="#22C55E" stop-opacity="0"/></linearGradient></defs>
              <path d="${line}L${n(xEnd)} ${yFill}L${n(xStart)} ${yFill}Z" fill="url(#rfChartArea)"/>
              <path d="${line}" stroke="#16A34A" stroke-width="1.99" stroke-linejoin="round"/>
              ${dots}
            </svg>
            <div class="chart-labels">${months.map((m) => `<span>${esc(m.label)}</span>`).join('')}</div>
          `;
        }
      }
    };

    const renderInvited = async () => {
      const downline = await downlineP;
      if (ctx.signal.aborted || downline === null) return;
      const levels = Array.isArray(downline.levels) ? downline.levels : [];
      const invited = levels.reduce((acc, l) => acc + Number(l.members_total || 0), 0);
      const stat = statEls[1];
      const val = stat ? qs('.stat-value', stat) : null;
      if (val) val.textContent = `${numberID(invited)} teman`;
    };

    const renderActive = async () => {
      const downlineList = await downlineListP;
      if (ctx.signal.aborted || downlineList === null) return;
      const members = downlineList && Array.isArray(downlineList.members) ? downlineList.members : [];
      members.forEach((m) => {
        const key = localPhone(m && m.phone);
        if (key && m.username) namesByPhone.set(key, m.username);
      });
      // Perbarui baris yang sudah tampil bila username baru tersedia.
      qsa('.timeline-item', container).forEach((node) => {
        if (node.__sntrTx) setUserLabel(node, node.__sntrTx);
      });
      // Aktif ikut definisi member aktif di GeneralSetting (AND/OR + flag) lewat
      // downline-list.is_active; members_active dari downline-stats hard-coded OR.
      const active = members.filter((m) => m && m.is_active).length;
      const stat = statEls[2];
      const val = stat ? qs('.stat-value', stat) : null;
      if (val) val.textContent = `${numberID(active)} teman`;
    };

    await Promise.all([renderList(), renderAmount(), renderMonthly(), renderInvited(), renderActive()]);
  })();
  return null;
}

// ---------------------------------------------------------------------------
// Riwayat: tarik dana (withdrawals)
// ---------------------------------------------------------------------------

function withdrawNet(t) {
  const status = String(t.status || '').toUpperCase();
  const amount = toNumber(t.amount);
  const hasNet = t.withdrawal_net_amount !== null && t.withdrawal_net_amount !== undefined;
  if (status === 'COMPLETED') return hasNet ? toNumber(t.withdrawal_net_amount) : amount;
  if (isVoidStatus(status)) return amount;
  if (hasNet) return toNumber(t.withdrawal_net_amount);
  const fee = toNumber(t.withdrawal_fee);
  return Math.max(0, amount - fee);
}

function fillWithdrawCard(node, t) {
  const status = String(t.status || '').toUpperCase();
  const bankName = t.bank_name || 'Bank';
  const mask = maskAccount(t.bank_account_number);
  const headerPs = qsa('.tc-header-info p', node);
  if (headerPs[0]) {
    const bankLabel = /^bank/i.test(bankName) ? bankName : `Bank ${bankName}`;
    headerPs[0].textContent = `${bankLabel}${mask ? ` ${mask}` : ''}`;
  }
  if (headerPs[1]) {
    // ID penarikan pakai format tanggal-waktu WIB: YYYYMMDDHHMMSS (tanpa awalan WD).
    const stamp = stampYMDHMS(t.created_at);
    const raw = String(t.trx_id || '').trim();
    const id = /^WD-\d{14}$/.test(raw) ? raw.slice(3) : (stamp || raw || '-');
    headerPs[1].textContent = `${timeHM(t.created_at) || '-'} WIB · ${id}`;
  }

  const amount = toNumber(t.amount);
  const net = withdrawNet(t);
  let label = 'Sedang diproses';
  let shown = net;
  if (status === 'PENDING') {
    label = 'Menunggu';
  } else if (status === 'COMPLETED') {
    label = 'Terkirim';
  } else if (isVoidStatus(status)) {
    label = 'Dikembalikan';
    shown = amount;
  }
  const bodyPs = qsa('.tc-body p', node);
  if (bodyPs[0]) bodyPs[0].textContent = label;
  if (bodyPs[1]) bodyPs[1].textContent = rupiah(shown);
  const fee =
    t.withdrawal_fee !== null && t.withdrawal_fee !== undefined
      ? toNumber(t.withdrawal_fee)
      : Math.max(0, amount - net);
  if (bodyPs[2]) bodyPs[2].textContent = `${rupiah(amount)} − biaya admin ${rupiah(fee)}`;

  const steps = qsa('.tracker-step', node);
  const lines = qsa('.tracker-line', node);
  steps.forEach((s) => s.classList.remove('active', 'error'));
  lines.forEach((l) => l.classList.remove('active'));
  const spans = qsa('.tracker-step span', node);
  if (spans[0]) spans[0].textContent = 'Menunggu';
  if (spans[1]) spans[1].textContent = 'Sedang diproses';
  if (spans[2]) spans[2].textContent = 'Terkirim';
  if (status === 'PENDING') {
    if (steps[0]) steps[0].classList.add('active');
  } else if (status === 'PROCESSING') {
    [steps[0], steps[1]].forEach((s) => s && s.classList.add('active'));
    if (lines[0]) lines[0].classList.add('active');
  } else if (status === 'COMPLETED') {
    steps.forEach((s) => s.classList.add('active'));
    lines.forEach((l) => l.classList.add('active'));
  } else if (isVoidStatus(status)) {
    [steps[0], steps[1]].forEach((s) => s && s.classList.add('active'));
    if (lines[0]) lines[0].classList.add('active');
    if (steps[2]) steps[2].classList.add('error');
    if (spans[2]) spans[2].textContent = 'Dikembalikan';
  }
}

export function bindRiwayatTarikDana(root, ctx) {
  const summaryTop = qs('.summary-top h2', root);
  const badgeEl = qs('.summary-stats .badge-green', root) || qs('.summary-stats span', root);
  const bottomItems = qsa('.summary-bottom-item', root);
  const chartEl = qs('.summary-chart', root);
  const container = qs('#section-transactions', root);
  const groupTpl = container ? qs('.transaction-group', container)?.cloneNode(true) || null : null;
  const cardTpl = groupTpl ? qs('.transaction-card', groupTpl)?.cloneNode(true) || null : null;
  if (!container) return null;

  (async () => {
    // Daftar: semua status, di-page lazily per 20 baris dari server.
    const list = createPagedList('/api/transactions/' + buildQuery({ type: 'WITHDRAW' }), { signal: ctx.signal });
    // Ringkasan hanya butuh transaksi selesai (jauh lebih sedikit dari total).
    // Keduanya dimulai paralel; daftar tampil tanpa menunggu ringkasan.
    const completedP = safe(
      () =>
        fetchAll('/api/transactions/' + buildQuery({ type: 'WITHDRAW', status: 'COMPLETED' }), {
          signal: ctx.signal,
        }),
      null,
      'riwayat-tarik-dana:completed',
    );
    const listInitP = safe(() => list.init(), null, 'riwayat-tarik-dana:list');

    const renderList = async () => {
      await listInitP;
      if (ctx.signal.aborted || !list.loaded) return;
      if (!groupTpl || !cardTpl) return;
      paginateRiwayat(
        container,
        list,
        (slice) => {
          const groups = groupByDate(slice, (t) => t.created_at);
          renderClones(
            container,
            groupTpl,
            groups,
            (gNode, g) => {
              setText(qs('.group-title', gNode), g.label);
              renderClones(gNode, cardTpl, g.items, fillWithdrawCard, { keep: 1 });
            },
            { emptyText: 'Belum ada riwayat tarik dana' },
          );
        },
        { onError: (err) => toastErr(ctx, err, 'Gagal memuat halaman riwayat tarik dana.') },
      );
    };

    const renderSummary = async () => {
      const completedData = await completedP;
      if (ctx.signal.aborted) return;
      let rows = completedData;
      if (rows === null) {
        // Fallback: ambil semua lalu saring selesai seperti perilaku lama.
        const all = await safe(
          () => fetchAll('/api/transactions/' + buildQuery({ type: 'WITHDRAW' }), { signal: ctx.signal }),
          null,
          'riwayat-tarik-dana:fallback',
        );
        if (ctx.signal.aborted || all === null) return;
        rows = all;
      }
      const completed = sortDesc(rows, (t) => t.created_at).filter(
        (t) => String(t.status || '').toUpperCase() === 'COMPLETED',
      );
      const totalCompleted = completed.reduce((acc, t) => acc + withdrawNet(t), 0);
      setText(summaryTop, rupiah(totalCompleted));

      const today = dateKey(new Date());
      const yesterday = shiftDateKey(today, -1);
      const netOn = (key) =>
        completed
          .filter((t) => dateKey(t.created_at) === key)
          .reduce((acc, t) => acc + withdrawNet(t), 0);
      const todaySum = netOn(today);
      const yestSum = netOn(yesterday);
      let change = 0;
      if (yestSum > 0) change = ((todaySum - yestSum) / yestSum) * 100;
      else if (todaySum > 0) change = 100;
      if (badgeEl) badgeEl.textContent = `${change >= 0 ? '+' : ''}${numberID(change, 0)}%`;

      const monthPrefix = today.slice(0, 7);
      const monthSum = completed
        .filter((t) => dateKey(t.created_at).startsWith(monthPrefix))
        .reduce((acc, t) => acc + withdrawNet(t), 0);
      if (bottomItems[0]) {
        const v = qs('.text-sm', bottomItems[0]);
        if (v) v.textContent = rupiah(monthSum);
      }
      if (bottomItems[1]) {
        const v = qs('.text-sm', bottomItems[1]);
        if (v) v.textContent = `${numberID(completed.length)} · ${numberID(completed.length)} terkirim`;
      }

      if (chartEl) {
        const monthly = new Map();
        completed.forEach((t) => {
          const key = dateKey(t.created_at).slice(0, 7);
          if (key) monthly.set(key, (monthly.get(key) || 0) + withdrawNet(t));
        });
        const nowP = jakartaParts(new Date()) || { year: 2026, month: 12 };
        const months = [];
        for (let i = 5; i >= 0; i -= 1) {
          let m = nowP.month - i;
          let y = nowP.year;
          while (m <= 0) {
            m += 12;
            y -= 1;
          }
          const key = `${y}-${pad2(m)}`;
          months.push({ key, label: monthShort(`${key}-15T12:00:00+07:00`), sum: monthly.get(key) || 0 });
        }
        if (!months.some((m) => m.sum > 0)) {
          chartEl.style.display = 'none';
          chartEl.innerHTML = '';
        } else {
          const max = Math.max(...months.map((m) => m.sum));
          const xStart = 8.84;
          const xEnd = 329.16;
          const yTop = 14;
          const yBase = 56;
          const yFill = 66.5;
          const n = (v) => v.toFixed(2);
          const pts = months.map((m, i) => ({
            x: xStart + ((xEnd - xStart) * i) / (months.length - 1),
            y: yBase - (m.sum / max) * (yBase - yTop),
          }));
          const line = pts.map((p, i) => `${i ? 'L' : 'M'}${n(p.x)} ${n(p.y)}`).join('');
          const dots = pts
            .map((p, i) => {
              const last = i === pts.length - 1;
              return `<circle cx="${n(p.x)}" cy="${n(p.y)}" r="${last ? 4.4 : 2.76}" fill="${last ? '#2563EB' : '#ffffff'}" stroke="#2563EB" stroke-width="1.81"/>`;
            })
            .join('');
          chartEl.innerHTML = `
            <svg class="chart-img" viewBox="0 0 338 70" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik tarik dana 6 bulan terakhir">
              <defs>
                <linearGradient id="tdChartArea" x1="${xStart}" y1="${yTop}" x2="${xStart}" y2="${yFill}" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#3B82F6" stop-opacity="0.3"/>
                  <stop offset="1" stop-color="#3B82F6" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="${line}L${n(xEnd)} ${yFill}L${n(xStart)} ${yFill}Z" fill="url(#tdChartArea)"/>
              <path d="${line}" stroke="#2563EB" stroke-width="1.99" stroke-linejoin="round"/>
              ${dots}
            </svg>
            <div class="chart-labels text-xs text-gray mt-8">${months.map((m) => `<span>${esc(m.label)}</span>`).join('')}</div>
          `;
        }
      }
    };

    await Promise.all([renderList(), renderSummary()]);
  })();
  return null;
}
