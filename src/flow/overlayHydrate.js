// Populates overlay/notification content with live data from the backend
// (support links, attendance claim, mission claim, roulette result, user name).
import { api } from '../lib/api.js';
import { flowStore } from '../lib/store.js';
import { signedRupiah } from '../lib/format.js';
import { setText } from '../lib/dom.js';
import { getUser } from '../lib/session.js';

let linksMemory = null;

export async function loadSupportLinks(force = false) {
  if (!force && linksMemory) return linksMemory;
  const cached = flowStore.get('supportLinks');
  if (!force && Array.isArray(cached) && cached.length) {
    linksMemory = cached;
    return cached;
  }
  try {
    const data = await api.get('/api/support/links/', { auth: 'optional' });
    const list = Array.isArray(data) ? data : data?.results || [];
    linksMemory = list;
    flowStore.set('supportLinks', list);
    return list;
  } catch {
    return linksMemory || [];
  }
}

export function findSupportLink(links, kind) {
  const list = (links || []).filter((l) => l && l.is_active !== false);
  const platform = (l) => String(l.platform || '').toLowerCase();
  const title = (l) => String(l.title || '').toLowerCase();
  if (kind === 'whatsapp') {
    return list.find((l) => platform(l) === 'whatsapp' || title(l).includes('whatsapp')) || null;
  }
  if (kind === 'channel') {
    return (
      list.find((l) => title(l).includes('saluran') || title(l).includes('channel')) ||
      list.find((l) => platform(l) === 'telegram') ||
      null
    );
  }
  // Direct telegram / customer support chat
  return (
    list.find((l) => platform(l) === 'other') ||
    list.find((l) => title(l).includes('layanan') || title(l).includes('bantuan') || title(l).includes('admin')) ||
    list.find((l) => platform(l) === 'telegram') ||
    null
  );
}

// Make an anchor navigate externally while bypassing the global flow click rules.
export function wireExternalAnchor(anchor, url, subtitle) {
  if (!anchor || !url) return;
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  const sub = anchor.querySelector('.link-subtitle, small, .subtitle');
  if (sub && subtitle) sub.textContent = subtitle;
  if (!anchor.dataset.sntrExternal) {
    anchor.dataset.sntrExternal = '1';
    anchor.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }
}

async function hydrateSupportLinks(root) {
  const links = await loadSupportLinks();
  if (!links.length) return;

  root.querySelectorAll('.links-list a.link-card').forEach((a) => {
    const title = (a.querySelector('.link-title')?.textContent || '').toLowerCase();
    let kind = 'telegram';
    if (title.includes('whatsapp')) kind = 'whatsapp';
    else if (title.includes('saluran')) kind = 'channel';
    const link = findSupportLink(links, kind);
    if (link) wireExternalAnchor(a, link.url, link.description || link.title);
  });

  const map = [
    ['a.sb.wa', 'whatsapp'],
    ['a.sb.tg', 'telegram'],
    ['a.sb.ch', 'channel'],
  ];
  for (const [selector, kind] of map) {
    const link = findSupportLink(links, kind);
    if (link) wireExternalAnchor(root.querySelector(selector), link.url, link.description || link.title);
  }
}

export async function hydrateOverlay(overlay, root) {
  if (!root) return;

  if (overlay === 'login-berhasil') {
    const user = getUser();
    const nameEl = root.querySelector('.modal-description strong');
    if (nameEl) nameEl.textContent = user?.username || user?.full_name || 'Pengguna';
  }

  if (overlay === 'register-gagal') {
    const message = flowStore.get('registerError');
    const desc = root.querySelector('.modal-description');
    if (desc && message) desc.textContent = message;
  }

  if (overlay === 'absen-berhasil') {
    const result = flowStore.get('lastAttendanceClaim');
    if (result) {
      setText(root.querySelector('.modal-amount'), signedRupiah(result.claimed_amount ?? 0));
      const desc = root.querySelector('.modal-desc');
      if (desc) {
        const streak = result.streak || 1;
        desc.innerHTML = `Kamu sudah absen ${Number(streak)} hari berturut-turut.<br>Bonus sudah masuk ya.`;
      }
    }
  }

  if (overlay === 'tantangan-sukses') {
    const result = flowStore.get('lastClaimedMission');
    if (result) {
      setText(root.querySelector('.success-amount'), signedRupiah(result.reward ?? 0));
      const title = root.querySelector('.success-title');
      if (title) {
        title.textContent = result.title ? `Hadiah ${result.title} berhasil diklaim` : 'Hadiah berhasil diklaim';
      }
    }
  }

  if (overlay === 'lucky-draw') {
    const result = flowStore.get('rouletteResult');
    if (result) {
      setText(root.querySelector('.title'), result.prize_name || 'Hadiah');
      const desc = root.querySelector('.description');
      if (desc) {
        const type = String(result.prize_type || '').toUpperCase();
        const isCash = type === 'BALANCE' || type === 'BALANCE_DEPOSIT';
        desc.innerHTML = isCash
          ? 'Hadiah sudah ditambahkan ke saldo akun kamu.'
          : 'Hadiah akan dikirim ke alamat pengiriman<br>kamu dalam 30 hari kerja.';
      }
      const badge = root.querySelector('.info-badge');
      if (badge) {
        const left = Number(result.tickets_after ?? 0);
        badge.textContent = `Sisa ${left} tiket putar`;
      }
    }
  }

  if (overlay === 'popup-beranda' || overlay === 'popup-login') {
    await hydrateSupportLinks(root);
  }
}

export function waitForOverlayRoot(host, overlay, signal) {
  return new Promise((resolve) => {
    const selector = '.overlay-content .overlay-page, .overlay-content .popup-login-anim';
    const find = () => (host ? host.querySelector(selector) : document.querySelector(selector));
    const existing = find();
    if (existing) {
      resolve(existing);
      return;
    }
    const timer = window.setTimeout(() => {
      observer.disconnect();
      resolve(null);
    }, 3000);
    const observer = new MutationObserver(() => {
      const el = find();
      if (el) {
        window.clearTimeout(timer);
        observer.disconnect();
        resolve(el);
      }
    });
    observer.observe(host || document.body, { childList: true, subtree: true });
    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          window.clearTimeout(timer);
          observer.disconnect();
          resolve(null);
        },
        { once: true },
      );
    }
    // overlay id is only used by callers for logging; keep reference to avoid lint noise
    void overlay;
  });
}
