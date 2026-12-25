// Engagement bindings: absen-harian, tantangan, lucky-draw, detail-teman,
// detail-teman-lengkap, undangan-1/2/3.
import { api } from '../../lib/api.js';
import { qs, qsa, on, esc } from '../../lib/dom.js';
import { getUser } from '../../lib/session.js';
import { flowStore } from '../../lib/store.js';
import { referralLink, loadReferralBase } from '../../lib/referral.js';
import { qrDataUrl } from '../../lib/qr.js';
import {
  toNumber, numberID, rupiah, signedRupiah, digitsOf, localPhone,
  formatDateShort, timeColon, mediaUrl, monthLong, jakartaParts,
} from '../../lib/format.js';
import { safe, setText, syncUser, emptyNode, renderClones } from './shared.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const WEEKDAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function trimNum(n) {
  return numberID(n, 1).replace(/,0$/, '');
}

// Compact rupiah for tight hero/footer copy: 100000 -> "Rp 100rb".
function shortRupiah(v) {
  const n = Math.round(toNumber(v));
  if (n >= 1e9) return `Rp ${trimNum(n / 1e9)}M`;
  if (n >= 1e6) return `Rp ${trimNum(n / 1e6)}jt`;
  if (n >= 1e3) return `Rp ${trimNum(n / 1e3)}rb`;
  return `Rp ${numberID(n)}`;
}

// Replace mock brand mentions ("Lorem berhak ...") with the real brand while
// keeping inline markup intact.
function brandCopy(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (node.nodeValue && node.nodeValue.includes('Lorem')) {
      node.nodeValue = node.nodeValue.replace(/\bLorem\b/g, 'Sentra');
    }
    node = walker.nextNode();
  }
}

function maskMember(name) {
  const s = String(name || '').trim();
  if (!s) return '-';
  if (s.length <= 4) return `${s.slice(0, 1)}***`;
  return `${s.slice(0, 2)}****${s.slice(-2)}`;
}

function phoneMask(phone) {
  const d = digitsOf(phone);
  if (!d) return '-';
  if (d.length <= 8) return d;
  return `${d.slice(0, 4)} **** ${d.slice(-4)}`;
}

// Jumlah deposit (Isi Saldo) COMPLETED per anggota downline untuk level
// tertentu. Field completed_deposits hanya ada di downline-overview (20
// anggota per halaman), jadi semua halaman level diambil lalu di-map via
// nomor telepon yang dinormalisasi (localPhone).
const OVERVIEW_PAGE_CONCURRENCY = 4;

async function fetchDownlineDepositCounts(level, signal) {
  const counts = new Map();
  let totalPages = 1;
  const collect = (data) => {
    const levels = data && Array.isArray(data.levels) ? data.levels : [];
    levels.forEach((lv) => {
      const pg = lv && lv.members_pagination;
      if (pg && typeof pg.total_pages === 'number' && pg.total_pages > totalPages) {
        totalPages = pg.total_pages;
      }
      (lv && Array.isArray(lv.members) ? lv.members : []).forEach((m) => {
        if (!m) return;
        const raw = m.completed_deposits !== undefined && m.completed_deposits !== null
          ? m.completed_deposits
          : m.total_deposits;
        const qty = Math.max(0, Math.round(toNumber(raw)));
        const key = localPhone(m.phone);
        if (key) counts.set(key, qty);
        if (m.username) counts.set(`u:${m.username}`, qty);
      });
    });
  };
  const fetchPage = (page) => api.get(`/api/auth/downline-overview/?level=${level}&page=${page}`, { signal });
  collect(await fetchPage(1));
  if (totalPages > 1) {
    const queue = [];
    for (let p = 2; p <= totalPages; p += 1) queue.push(p);
    let cursor = 0;
    const worker = async () => {
      while (cursor < queue.length) {
        const page = queue[cursor];
        cursor += 1;
        collect(await fetchPage(page));
      }
    };
    const workers = Math.min(OVERVIEW_PAGE_CONCURRENCY, queue.length);
    await Promise.all(Array.from({ length: workers }, () => worker()));
  }
  return counts;
}

// ---------------------------------------------------------------------------
// Absen harian
// ---------------------------------------------------------------------------

export function bindAbsenHarian(root, ctx) {
  const { signal } = ctx;
  brandCopy(root);
  const nowP = jakartaParts(new Date()) || { year: 2026, month: 1, day: 1, weekday: 0 };
  const todayKeyStr = `${nowP.year}-${pad2(nowP.month)}-${pad2(nowP.day)}`;
  let viewYear = nowP.year;
  let viewMonth = nowP.month;
  const state = { streak: null, settings: null };
  let disabledMsg = '';

  const grid = qs('.calendar-grid', root);
  const weekdayHtml = grid ? qsa('.weekday', grid).map((n) => n.outerHTML).join('') : '';
  const btn = qs('.absen-btn', root);

  // Block the flow `absen-claim` when the API says today's claim is not allowed.
  const offBlock = on(
    root,
    'click',
    '.absen-btn',
    (e) => {
      if (!disabledMsg) return;
      e.preventDefault();
      e.stopPropagation();
      ctx.showToast(disabledMsg);
    },
    { capture: true },
  );

  function setBtnState(streak) {
    if (!btn) return;
    const label = qs('span', btn);
    disabledMsg = '';
    if (streak && streak.can_claim_today) {
      if (label) label.textContent = 'Absen Sekarang';
      btn.style.opacity = '';
      return;
    }
    btn.style.opacity = '0.6';
    if (streak && streak.program_completed) {
      disabledMsg = 'Program absen sudah selesai';
      if (label) label.textContent = 'Program selesai';
    } else if (streak && streak.has_claimed_today) {
      disabledMsg = 'Kamu sudah absen hari ini. Kembali lagi besok ya!';
      if (label) label.textContent = 'Sudah absen hari ini';
    } else if (streak) {
      disabledMsg = 'Kamu belum bisa absen saat ini';
      if (label) label.textContent = 'Belum bisa absen';
    }
  }

  function renderHero(streak, settings) {
    if (!streak) return;
    setText(qs('.hero-title', root), `${numberID(streak.streak || 0)} hari`);
    const cycleDays = Number(streak.cycle_days) || Number(settings && settings.daily_cycle_days) || 7;
    let bonus = 0;
    if (settings && settings.reward_type === 'daily' && settings.daily_rewards) {
      bonus = toNumber(settings.daily_rewards[String(cycleDays)]);
    }
    if (!bonus && settings) bonus = toNumber(settings.bonus_7_days);
    const bonusEl = qs('.hero-bonus', root);
    if (bonusEl) {
      bonusEl.textContent = bonus > 0
        ? `Bonus hari ke-${cycleDays}: +${shortRupiah(bonus)}`
        : `Selesaikan ${cycleDays} hari untuk bonus spesial`;
    }
    setBtnState(streak);
  }

  function footerHtml(streak, settings) {
    if (streak.program_completed) return 'Program absen sudah selesai. Terima kasih sudah rajin absen!';
    if (streak.has_claimed_today) return 'Kamu sudah absen hari ini. Kembali lagi besok ya!';
    if (!streak.can_claim_today) return 'Kamu belum bisa absen saat ini.';
    let amount = 0;
    let rangeText = '';
    if (settings) {
      if (settings.reward_type === 'daily' && settings.daily_rewards) {
        const dayNo = Number(streak.cycle_day) || 1;
        amount = toNumber(settings.daily_rewards[String(dayNo)]);
      } else if (settings.reward_type === 'fixed') {
        amount = toNumber(settings.fixed_amount);
      } else if (settings.reward_type === 'random') {
        const lo = toNumber(settings.min_amount);
        const hi = toNumber(settings.max_amount);
        if (lo > 0 || hi > 0) rangeText = `${shortRupiah(lo)} s/d ${shortRupiah(hi)}`;
      }
    }
    const reward = rangeText || (amount > 0 ? shortRupiah(amount) : '');
    return reward
      ? `Absen hari ini untuk lanjut absen beruntun dan dapat <span class="highlight-green">+${esc(reward)}.</span>`
      : 'Absen hari ini untuk menjaga absen beruntunmu.';
  }

  function renderCalendar(cal, streak) {
    if (!cal && !streak) return;
    const monthTitle = qs('.month-title', root);
    if (monthTitle) monthTitle.textContent = `${monthLong(`${viewYear}-${pad2(viewMonth)}-15`)} ${viewYear}`;
    const todayDate = qs('.today-date', root);
    if (todayDate) {
      todayDate.textContent = `Hari ini, ${WEEKDAYS[nowP.weekday || 0]} ${nowP.day} ${MONTHS_SHORT[nowP.month - 1]}`;
    }

    let attended = [];
    let missed = [];
    let attendedCount = 0;
    let missedCount = 0;
    if (cal) {
      attended = cal.attended_dates || [];
      missed = cal.missed_dates || [];
      attendedCount = Number(cal.attended_count ?? attended.length);
      missedCount = Number(cal.missed_count ?? missed.length);
    } else if (streak) {
      // Fallback when the calendar feature is disabled/broken but streak data exists.
      const prefix = `${viewYear}-${pad2(viewMonth)}-`;
      attended = (streak.program_claim_dates || []).filter((d) => String(d).startsWith(prefix));
      missed = (streak.missed_claim_dates || []).filter((d) => String(d).startsWith(prefix));
      attendedCount = attended.length;
      missedCount = missed.length;
    }

    const total = daysInMonth(viewYear, viewMonth);
    const isCurrent = viewYear === nowP.year && viewMonth === nowP.month;
    const isFuture = viewYear > nowP.year || (viewYear === nowP.year && viewMonth > nowP.month);
    let remaining;
    if (isCurrent) remaining = Math.max(0, total - nowP.day);
    else if (isFuture) remaining = total;
    else remaining = Math.max(0, total - attendedCount - missedCount);

    const counts = qsa('.legend-count', root);
    if (counts[0]) counts[0].textContent = numberID(attendedCount);
    if (counts[1]) counts[1].textContent = numberID(missedCount);
    if (counts[2]) counts[2].textContent = numberID(remaining);

    if (grid) {
      const attendedSet = new Set(attended.map(String));
      const missedSet = new Set(missed.map(String));
      const firstWeekday = new Date(Date.UTC(viewYear, viewMonth - 1, 1)).getUTCDay();
      const padCount = (firstWeekday + 6) % 7; // Monday-first grid
      const cells = [];
      for (let i = 0; i < padCount; i += 1) cells.push('<div class="day empty"></div>');
      for (let d = 1; d <= total; d += 1) {
        const key = `${viewYear}-${pad2(viewMonth)}-${pad2(d)}`;
        const isToday = key === todayKeyStr;
        const isAttended = attendedSet.has(key);
        const isMissed = !isAttended && missedSet.has(key);
        const cls = ['day'];
        let inner = `<span class="day-num">${d}</span>`;
        if (isAttended) {
          cls.push('hadir');
          inner += '<div class="day-indicator indicator-hadir"></div>';
        } else if (isMissed) {
          cls.push('terlewat');
          inner += '<div class="day-indicator indicator-terlewat"></div>';
        }
        if (isToday) {
          cls.push('today');
          inner += '<span class="today-label">Hari ini</span>';
        } else if (!isAttended && !isMissed && key > todayKeyStr) {
          cls.push('future');
        }
        cells.push(`<div class="${cls.join(' ')}">${inner}</div>`);
      }
      while (cells.length % 7 !== 0) cells.push('<div class="day empty"></div>');
      grid.innerHTML = weekdayHtml + cells.join('');
    }

    const footer = qs('.calendar-footer p', root);
    if (footer) footer.innerHTML = footerHtml(streak || { can_claim_today: false }, state.settings);
  }

  async function load() {
    const [streak, cal, settings] = await Promise.all([
      safe(() => api.get('/api/attendance/logs/streak/', { signal }), null, 'absen:streak'),
      safe(
        () => api.get(`/api/attendance/logs/calendar/?year=${viewYear}&month=${viewMonth}`, { signal }),
        null,
        'absen:calendar',
      ),
      safe(() => api.get('/api/attendance/settings/active/', { signal }), null, 'absen:settings'),
    ]);
    if (signal.aborted) return;
    if (settings) state.settings = settings;
    if (streak) state.streak = streak;
    renderHero(state.streak, state.settings);
    renderCalendar(cal, state.streak);
  }

  load();

  return {
    cleanup: () => offBlock(),
    handlers: {
      reload: async () => {
        await load();
        return state.streak;
      },
      calendarNav: (delta) => {
        const step = Number(delta) || 0;
        if (!step) return;
        let m = viewMonth + step;
        let y = viewYear;
        while (m < 1) {
          m += 12;
          y -= 1;
        }
        while (m > 12) {
          m -= 12;
          y += 1;
        }
        viewYear = y;
        viewMonth = m;
        load();
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Tantangan (missions)
// ---------------------------------------------------------------------------

const MISSION_UNIT = {
  referral: 'teman',
  active_downline: 'teman',
  purchase: 'pembelian',
  purchase_self: 'pembelian',
  service: 'layanan',
  service_self: 'layanan',
  deposit: 'deposit',
  deposit_self: 'isi ulang',
  withdrawal: 'penarikan',
};

function missionState(m) {
  if (m.status) return m.status;
  if (m.can_claim) return 'available';
  if (m.claimed) return 'claimed';
  return 'in_progress';
}

// Level tiap anggota downline dihitung dari referral_by_phone (induk tidak ada
// di daftar = level 1). Dipakai untuk memfilter misi active_downline sesuai
// referral_levels-nya, sama seperti backend _get_downlines.
function downlineLevelLookup(members) {
  const byPhone = new Map();
  members.forEach((m) => {
    const key = localPhone(m && m.phone);
    if (key) byPhone.set(key, m);
  });
  const levels = new WeakMap();
  const levelOf = (m, seen) => {
    if (!m) return 0;
    if (levels.has(m)) return levels.get(m);
    if (seen.has(m)) return 1;
    seen.add(m);
    const parentPhone = localPhone(m.referral_by_phone);
    const parent = parentPhone ? byPhone.get(parentPhone) : null;
    const lvl = parent && parent !== m ? levelOf(parent, seen) + 1 : 1;
    levels.set(m, lvl);
    return lvl;
  };
  members.forEach((m) => levelOf(m, new Set()));
  return (m) => levels.get(m) || 1;
}

export function bindTantangan(root, ctx) {
  const { signal } = ctx;
  brandCopy(root);
  const listEl = qs('#section-challenges .challenges-list', root);
  const segmentsEl = qs('#section-hero .progress-segments', root);
  const statsBoxes = qsa('#section-hero .hero-stats .stat-box', root);
  const labelSpans = qsa('#section-hero .progress-labels span', root);

  // Reuse icons from the static mock cards.
  const firstCard = listEl ? qs('.challenge-card', listEl) : null;
  const iconImg = firstCard ? qs('.card-icon-box img', firstCard)?.getAttribute('src') || '' : '';
  const badgeCheckImg = firstCard ? qs('.badge-gray img', firstCard)?.getAttribute('src') || '' : '';
  const actionCheckImg = firstCard ? qs('.status-box img', firstCard)?.getAttribute('src') || '' : '';
  const lockImg = listEl ? qs('.status-box-light img', listEl)?.getAttribute('src') || '' : '';

  function cardHtml(m) {
    const st = missionState(m);
    const done = st === 'claimed' || st === 'exhausted';
    const available = st === 'available';
    const req = Math.max(1, Number(m.requirement || 1));
    const progress = Math.max(0, Number(m.progress || 0));
    let shown = progress;
    if (m.is_repeatable) {
      const mod = progress % req;
      shown = progress > 0 && mod === 0 && (done || available) ? req : mod;
    }
    shown = Math.min(shown, req);
    const pct = Math.min(100, Math.round((shown / req) * 100));
    const fillCls = done ? 'fill-gray' : available ? 'fill-green' : 'fill-blue';
    const badgeCls = done ? 'badge-gray' : available ? 'badge-green' : 'badge-blue';
    let badgeInner;
    if (done) {
      badgeInner = `${badgeCheckImg ? `<img src="${esc(badgeCheckImg)}" alt="Check" />` : ''}<span class="text-xs text-secondary">Diklaim</span>`;
    } else if (available) {
      badgeInner = '<span class="text-xs font-medium text-white">Siap diklaim</span>';
    } else {
      badgeInner = '<span class="text-xs font-medium text-blue">Belum tercapai</span>';
    }

    let action;
    if (done) {
      const when = m.last_claimed_at ? formatDateShort(m.last_claimed_at) : '';
      action = `<div class="action-col status-box">${actionCheckImg ? `<img src="${esc(actionCheckImg)}" alt="Check" />` : ''}<div><div class="text-xs font-medium" style="color:#334155">Sudah diklaim</div><div class="text-xs text-secondary" style="font-size:10px">${esc(when)}</div></div></div>`;
    } else if (available) {
      action = `<div class="action-col"><button class="btn-claim" data-mission-id="${Number(m.id)}" data-mission-title="${esc(m.title || '')}" data-mission-reward="${Math.round(toNumber(m.reward))}"><span class="text-xs font-medium text-white">Klaim hadiah</span></button></div>`;
    } else {
      const remaining = Math.max(0, Number(m.remaining ?? Math.max(0, req - progress)));
      const unit = MISSION_UNIT[m.type] || 'lagi';
      action = `<div class="action-col status-box-light">${lockImg ? `<img src="${esc(lockImg)}" alt="Lock" />` : ''}<span class="text-xs text-secondary">Kurang ${numberID(remaining)} ${esc(unit)}</span></div>`;
    }

    return `<article class="challenge-card glass-panel${available ? ' card-ready' : ''}">
      <div class="card-header">
        <div class="card-icon-box" aria-hidden="true">${iconImg ? `<img src="${esc(iconImg)}" alt="" />` : ''}</div>
        <div class="card-content">
          <div class="badge ${badgeCls}">${badgeInner}</div>
          <h4 class="font-semibold text-sm text-primary mt-1">${esc(m.title || '')}</h4>
          <p class="text-xs text-secondary mt-1">${esc(m.description || '')}</p>
        </div>
      </div>
      <div class="card-progress">
        <div class="progress-track"><div class="progress-fill ${fillCls}" style="width:${pct}%"></div></div>
        <span class="text-xs text-secondary">${numberID(shown)}/${numberID(req)}</span>
      </div>
      <div class="card-divider"></div>
      <div class="card-footer">
        <div class="reward-col">
          <span class="text-xs text-secondary">Hadiah</span>
          <span class="font-semibold text-sm ${done ? 'text-secondary' : 'text-success'}">+${esc(rupiah(m.reward))}</span>
        </div>
        ${action}
      </div>
    </article>`;
  }

  function renderHero(missions, activeFriends) {
    if (statsBoxes[0]) {
      const val = statsBoxes[0].querySelector('span:last-child');
      if (val) val.textContent = `${numberID(activeFriends)} teman`;
    }
    if (statsBoxes[1]) {
      const val = statsBoxes[1].querySelector('span:last-child');
      let totalClaimed = 0;
      for (const m of missions) {
        const c = Number(m.claimed_count || 0);
        if (c > 0) totalClaimed += toNumber(m.reward) * c;
      }
      if (val) val.textContent = signedRupiah(totalClaimed);
    }
    const doneStates = ['claimed', 'exhausted'];
    const claimedCount = missions.filter((m) => doneStates.includes(missionState(m))).length;
    const readyCount = missions.filter((m) => missionState(m) === 'available').length;
    if (segmentsEl) {
      segmentsEl.innerHTML = '';
      missions.forEach((m) => {
        const st = missionState(m);
        const seg = document.createElement('div');
        const mod = st === 'available' ? 'segment-ready' : doneStates.includes(st) ? 'segment-completed' : 'segment-locked';
        seg.className = `segment ${mod}`;
        segmentsEl.appendChild(seg);
      });
    }
    if (labelSpans[0]) labelSpans[0].textContent = `${claimedCount} dari ${missions.length} tantangan diklaim`;
    if (labelSpans[1]) labelSpans[1].textContent = `${readyCount} siap diklaim`;
  }

  async function load() {
    // "Teman aktif" ikut definisi member aktif di GeneralSetting (AND/OR + flag).
    // downline-stats.members_active masih hard-coded OR di backend, sedangkan
    // downline-list.is_active sudah mengikuti setting tersebut.
    const [missionsData, downline] = await Promise.all([
      safe(() => api.get('/api/missions/', { signal }), null, 'tantangan:missions'),
      safe(() => api.get('/api/auth/downline-list/', { signal }), null, 'tantangan:downline-list'),
    ]);
    if (signal.aborted) return;
    const rawMissions = missionsData && Array.isArray(missionsData.results)
      ? missionsData.results
      : Array.isArray(missionsData)
        ? missionsData
        : [];
    const downlineMembers = downline && Array.isArray(downline.members) ? downline.members : [];
    // Progres misi active_downline dari backend hanya menghitung downline yang
    // punya investasi ACTIVE (mengabaikan definisi member aktif GeneralSetting),
    // jadi hitung ulang dari downline-list.is_active agar sama dengan "Teman
    // aktif" di hero dan halaman lain. can_claim/status tetap dari backend.
    const levelOf = downlineLevelLookup(downlineMembers);
    const activeInLevels = (mission) => {
      const raw = Array.isArray(mission.referral_levels) ? mission.referral_levels : [];
      const picked = raw.filter((l) => l === 1 || l === 2 || l === 3);
      const wanted = new Set(picked.length ? picked : [1]);
      return downlineMembers.filter((m) => m && m.is_active && wanted.has(levelOf(m))).length;
    };
    // Urutkan dari requirement terendah (paling mudah) di paling atas.
    const missions = rawMissions
      .slice()
      .sort((a, b) => {
        const reqDiff = Math.max(1, Number(a.requirement || 1)) - Math.max(1, Number(b.requirement || 1));
        if (reqDiff) return reqDiff;
        const rewardDiff = toNumber(a.reward) - toNumber(b.reward);
        if (rewardDiff) return rewardDiff;
        return Number(a.id || 0) - Number(b.id || 0);
      })
      .map((m) => {
        if (!m || m.type !== 'active_downline') return m;
        const progress = activeInLevels(m);
        const req = Math.max(1, Number(m.requirement || 1));
        const remaining = Math.max(0, req - (m.is_repeatable ? progress % req : progress));
        return { ...m, progress, remaining };
      });
    const activeFriends = downlineMembers.filter((m) => m && m.is_active).length;
    renderHero(missions, activeFriends);
    if (listEl) {
      if (!missions.length) {
        listEl.innerHTML = '';
        listEl.appendChild(emptyNode('Belum ada tantangan tersedia'));
      } else {
        listEl.innerHTML = missions.map(cardHtml).join('');
      }
    }
  }

  load();

  return {
    handlers: {
      reload: async () => {
        await load();
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Lucky Draw (roulette)
// ---------------------------------------------------------------------------

function roulettePrizeName(trx) {
  const m = /^Roulette prize(?: redemption)?:\s*(.+?)(?:\s*\(\d+\s*points\))?\s*$/i.exec(trx.description || '');
  return m ? m[1] : '';
}

export function bindLuckyDraw(root, ctx) {
  const { signal } = ctx;
  brandCopy(root);
  const historyList = qs('#section-history .history-list', root);
  const historyTpl = historyList ? qs('.history-item', historyList)?.cloneNode(true) : null;
  const gridItems = qsa('#section-gameboard .board-grid .grid-item:not(.center-item)', root);
  const centerBtn = qs('.center-item', root);
  const boardGrid = qs('#section-gameboard .board-grid', root);
  const RING_ORDER = [0, 1, 2, 4, 7, 6, 5, 3]; // clockwise around the center button
  let cellPrizes = [];
  let spinCtl = null;
  let inactiveMsg = '';

  function spinCellIndex(result) {
    const r = result || {};
    const prize = r.prize && typeof r.prize === 'object' ? r.prize : {};
    const pid = prize.id ?? r.prize_id ?? prize.prize_id;
    if (pid !== undefined && pid !== null) {
      const byId = cellPrizes.findIndex((p) => p && (p.id ?? p.prize_id) === pid);
      if (byId >= 0) return byId;
    }
    const name = String(r.prize_name || prize.name || prize.prize_name || '').trim().toLowerCase();
    if (name) {
      const byPrize = cellPrizes.findIndex((p) => p && String(p.name || '').trim().toLowerCase() === name);
      if (byPrize >= 0) return byPrize;
      const byText = gridItems.findIndex((el) => (qs('.item-text', el)?.textContent || '').trim().toLowerCase() === name);
      if (byText >= 0) return byText;
    }
    return gridItems.findIndex((el) => el.classList.contains('active-border'));
  }

  // Spins the highlight around the 8 prize cells right away (fast loop), then
  // decelerates and lands on the prize returned by the API before the popup opens.
  function beginSpin() {
    if (spinCtl || !gridItems.length) return null;
    const ring = RING_ORDER.map((i) => gridItems[i]).filter(Boolean);
    if (!ring.length) return null;
    const startedAt = performance.now();
    let cur = -1;
    let fastTimer = 0;
    let waitTimer = 0;
    let raf = 0;
    let cancelled = false;
    let settle = null;

    const paint = (n) => {
      if (cur >= 0 && ring[cur]) ring[cur].classList.remove('spin-active');
      cur = n;
      if (cur >= 0 && ring[cur]) ring[cur].classList.add('spin-active');
    };
    const teardown = () => {
      window.clearTimeout(fastTimer);
      window.clearTimeout(waitTimer);
      window.cancelAnimationFrame(raf);
      if (boardGrid) boardGrid.classList.remove('spinning');
      ring.forEach((el) => el.classList.remove('spin-active'));
      cur = -1;
      spinCtl = null;
    };

    if (boardGrid) boardGrid.classList.add('spinning');
    let interval = 60;
    let ticks = 0;
    const cycle = () => {
      if (cancelled) return;
      paint((cur + 1) % ring.length);
      ticks += 1;
      interval = Math.min(85, 60 + ticks * 0.7);
      fastTimer = window.setTimeout(cycle, interval);
    };
    cycle();

    const ctl = {
      land(result) {
        return new Promise((resolve) => {
          if (cancelled) {
            resolve();
            return;
          }
          settle = resolve;
          const beginSlow = () => {
            if (cancelled) {
              resolve();
              return;
            }
            window.clearTimeout(fastTimer);
            const ringPos = RING_ORDER.indexOf(spinCellIndex(result));
            const dest = ringPos >= 0 ? ringPos : 0;
            const start = Math.max(0, cur);
            const steps = ring.length * 2 + ((dest - start + ring.length) % ring.length);
            const dur = 1600;
            const t0 = performance.now();
            const stepTick = (now) => {
              if (cancelled) {
                resolve();
                return;
              }
              const p = Math.min(1, (now - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 2.2);
              const pos = (start + Math.round(eased * steps)) % ring.length;
              if (pos !== cur) paint(pos);
              if (p < 1) {
                raf = requestAnimationFrame(stepTick);
                return;
              }
              // Keep the winning cell highlighted once the wheel stops.
              const winEl = ring[cur];
              if (boardGrid) boardGrid.classList.remove('spinning');
              ring.forEach((el) => el.classList.remove('spin-active'));
              if (winEl) gridItems.forEach((el) => el.classList.toggle('active-border', el === winEl));
              cur = -1;
              spinCtl = null;
              resolve();
            };
            raf = requestAnimationFrame(stepTick);
          };
          const wait = Math.max(0, 900 - (performance.now() - startedAt));
          if (wait > 0) waitTimer = window.setTimeout(beginSlow, wait);
          else beginSlow();
        });
      },
      cancel() {
        cancelled = true;
        teardown();
        if (settle) settle();
      },
    };
    spinCtl = ctl;
    return ctl;
  }

  const offBlock = on(
    root,
    'click',
    '.center-item',
    (e) => {
      if (!inactiveMsg) return;
      e.preventDefault();
      e.stopPropagation();
      ctx.showToast(inactiveMsg);
    },
    { capture: true },
  );

  function renderStatus(status) {
    const active = status.is_active !== false;
    const tickets = Number(status.tickets || 0);
    const cost = Math.max(1, Number(status.ticket_cost || 1));
    inactiveMsg = active ? '' : 'Lucky Draw sedang tidak aktif';
    if (centerBtn) centerBtn.style.opacity = active ? '' : '0.6';
    setText(qs('.center-text-sub', root), active ? `Sisa ${numberID(tickets)}x` : 'Tidak aktif');

    const heroDesc = qs('#section-hero .hero-desc', root);
    if (heroDesc) {
      heroDesc.innerHTML = `Setiap putaran memakai <strong>${numberID(cost)} tiket</strong>.<br />Kumpulkan tiket dari undangan &amp; isi ulang.`;
    }
    setText(qs('#section-status .status-label', root), 'Tiket putar kamu');
    const statusVal = qs('#section-status .status-value', root);
    if (statusVal) statusVal.innerHTML = `<strong>${numberID(tickets)}</strong> tiket`;

    const prizes = Array.isArray(status.prizes) ? status.prizes : [];
    if (prizes.length && gridItems.length) {
      cellPrizes = gridItems.map((_, i) => (prizes.length >= gridItems.length ? prizes[i] : prizes[i % prizes.length]));
      gridItems.forEach((item, i) => {
        const prize = cellPrizes[i];
        if (!prize) return;
        const textEl = qs('.item-text', item);
        if (textEl) textEl.textContent = prize.name || '';
        const img = qs('.item-icon img', item);
        const src = mediaUrl(prize.image);
        if (img && src) img.src = src;
      });
    }
  }

  function renderHistory(items) {
    if (!historyList || !historyTpl) return;
    renderClones(
      historyList,
      historyTpl,
      items,
      (node, trx, i) => {
        node.classList.toggle('no-border', i === items.length - 1);
        const amount = toNumber(trx.amount);
        let title;
        if (trx.type === 'REDEEM') title = trx.redeem_prize_name || roulettePrizeName(trx) || 'Penukaran hadiah';
        else title = amount > 0 ? rupiah(amount) : roulettePrizeName(trx) || 'Hadiah';
        setText(qs('.h-title', node), title);
        const dt = trx.created_at ? `${formatDateShort(trx.created_at)}, ${timeColon(trx.created_at)}` : '';
        setText(qs('.h-date', node), dt);
        const statusEl = qs('.h-status', node);
        if (statusEl) {
          let text = 'Masuk ke saldo';
          let orange = false;
          if (trx.type === 'REDEEM') {
            text = 'Ditukar dengan poin';
            orange = true;
          } else if (amount <= 0) {
            text = 'Hadiah fisik';
            orange = true;
          } else if (trx.wallet_type === 'BALANCE_DEPOSIT') {
            text = 'Masuk ke saldo deposit';
          }
          statusEl.textContent = text;
          statusEl.classList.toggle('status-orange', orange);
          statusEl.classList.toggle('status-green', !orange);
        }
      },
      { emptyText: 'Belum ada riwayat hadiah' },
    );
  }

  async function load() {
    const status = await safe(() => api.get('/api/roulette/status/', { signal }), null, 'lucky:status');
    if (signal.aborted) return;
    if (status) renderStatus(status);
  }

  async function loadHistory() {
    const [bonus, redeem] = await Promise.all([
      safe(() => api.get('/api/transactions/?type=BONUS&page=1', { signal }), null, 'lucky:bonus'),
      safe(() => api.get('/api/transactions/?type=REDEEM&page=1', { signal }), null, 'lucky:redeem'),
    ]);
    if (signal.aborted) return;
    const listOf = (data) => (Array.isArray(data) ? data : Array.isArray(data && data.results) ? data.results : []);
    const bonusList = listOf(bonus).filter((trx) => String(trx.description || '').startsWith('Roulette prize:'));
    const redeemList = listOf(redeem).filter((trx) =>
      String(trx.description || '').startsWith('Roulette prize redemption:'),
    );
    const merged = [...bonusList, ...redeemList]
      .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
      .slice(0, 5);
    renderHistory(merged);
  }

  load();
  loadHistory();

  return {
    cleanup: () => {
      if (spinCtl) spinCtl.cancel();
      offBlock();
    },
    handlers: {
      reload: async () => {
        await Promise.all([load(), loadHistory()]);
      },
      spinStart: beginSpin,
    },
  };
}

// ---------------------------------------------------------------------------
// Detail teman
// ---------------------------------------------------------------------------

export function bindDetailTeman(root, ctx) {
  const { signal } = ctx;
  brandCopy(root);
  const user = getUser() || {};

  function applyCode(code) {
    const clean = String(code || '').trim();
    if (!clean) return;
    flowStore.set('referralCode', clean);
    flowStore.set('inviteLink', referralLink(clean));
    setText(qs('.referral-code', root), clean);
  }
  applyCode(user.referral_code);

  function renderStats(stats) {
    const levels = stats && Array.isArray(stats.levels) ? stats.levels : [];
    if (!levels.length) return;
    qsa('#section-levels .level-row', root).forEach((row) => {
      const m = /(\d+)/.exec(qs('.level-title', row)?.textContent || '');
      const lvl = m ? Number(m[1]) : 0;
      const stat = levels.find((it) => Number(it.level) === lvl);
      setText(qs('.level-count', row), numberID(stat ? stat.members_total || 0 : 0));
    });
    const grandTotal = levels.reduce((sum, it) => sum + Number(it.members_total || 0), 0);
    if (grandTotal > 0) {
      setText(qs('#section-invite .invite-title', root), `${numberID(grandTotal)} teman sudah bergabung`);
      const desc = qs('#section-invite .invite-desc', root);
      if (desc) desc.textContent = 'Terus bagikan kode undangan kamu agar lebih banyak teman yang bergabung.';
    }
  }

  (async () => {
    const [stats, account] = await Promise.all([
      safe(() => api.get('/api/auth/downline-stats/', { signal }), null, 'detail-teman:stats'),
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'detail-teman:account'),
      loadReferralBase(),
    ]);
    if (signal.aborted) return;
    if (account && typeof account === 'object') {
      syncUser(account);
      applyCode(account.referral_code || (getUser() || {}).referral_code || '');
    } else {
      applyCode((getUser() || {}).referral_code || user.referral_code || '');
    }
    if (stats) renderStats(stats);
  })();
}

// ---------------------------------------------------------------------------
// Detail teman lengkap (downline list)
// ---------------------------------------------------------------------------

export function bindDetailTemanLengkap(root, ctx) {
  const { signal } = ctx;
  brandCopy(root);
  let selectedLevel = 1;
  let selectedStatus = 'active';
  let levels = [];
  let levelMembers = [];
  let depositCounts = null;
  let membersReq = 0;

  const listEl = qs('#section-user-list .user-list-card', root);
  const itemTpl = listEl ? qs('.user-item', listEl)?.cloneNode(true) || null : null;
  const MEMBERS_PAGE_SIZE = 10;
  let currentPage = 1;

  const pagerEl = document.createElement('div');
  pagerEl.className = 'sntr-pager sntr-hidden';
  pagerEl.setAttribute('role', 'navigation');
  pagerEl.setAttribute('aria-label', 'Navigasi halaman teman');
  pagerEl.innerHTML = `
    <button type="button" class="sntr-pager-btn" data-pager="prev" aria-label="Halaman sebelumnya">‹ Sebelumnya</button>
    <span class="sntr-pager-info" aria-live="polite"></span>
    <button type="button" class="sntr-pager-btn" data-pager="next" aria-label="Halaman berikutnya">Berikutnya ›</button>
  `;
  const prevPageBtn = qs('[data-pager="prev"]', pagerEl);
  const nextPageBtn = qs('[data-pager="next"]', pagerEl);
  const pageInfoEl = qs('.sntr-pager-info', pagerEl);
  if (listEl) listEl.insertAdjacentElement('afterend', pagerEl);

  function levelStat(level) {
    return levels.find((it) => Number(it.level) === Number(level)) || null;
  }

  function isActive(m) {
    return Boolean(m && m.is_active);
  }

  function visibleMembers() {
    return levelMembers.filter((m) => (selectedStatus === 'inactive' ? !isActive(m) : isActive(m)));
  }

  function renderPager(total) {
    const totalPages = Math.max(1, Math.ceil(total / MEMBERS_PAGE_SIZE));
    if (totalPages <= 1) {
      pagerEl.classList.add('sntr-hidden');
      return;
    }
    pagerEl.classList.remove('sntr-hidden');
    const start = (currentPage - 1) * MEMBERS_PAGE_SIZE;
    const to = Math.min(total, start + MEMBERS_PAGE_SIZE);
    if (pageInfoEl) {
      pageInfoEl.innerHTML = `Halaman <strong>${currentPage}</strong> dari <strong>${totalPages}</strong><br />${numberID(start + 1)}–${numberID(to)} dari ${numberID(total)} teman`;
    }
    if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
    if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;
  }

  function renderLevelCounts() {
    qsa('#section-levels .level-row', root).forEach((row) => {
      const m = /(\d+)/.exec(qs('.level-title', row)?.textContent || '');
      const lvl = m ? Number(m[1]) : 0;
      const stat = levelStat(lvl);
      setText(qs('.level-count', row), numberID(stat ? stat.members_total || 0 : 0));
    });
  }

  // Badge counts and rendered rows come from the same downline-list payload.
  // downline-stats counts "active" with its own hard-coded rule while
  // downline-list follows the backend active-member setting (AND/OR + flags),
  // so stats-based badges could say "Aktif 2" while the list renders 0 cards.
  function renderFilterBadges(placeholder = '') {
    const active = levelMembers.filter(isActive).length;
    const counts = { active, inactive: levelMembers.length - active };
    qsa('#section-filters .filter-pill', root).forEach((pill) => {
      const label = (qs('.filter-text', pill)?.textContent || '').toLowerCase();
      const key = label.includes('belum') ? 'inactive' : 'active';
      setText(qs('.filter-badge', pill), placeholder || numberID(counts[key] || 0));
    });
  }

  function renderMembers() {
    if (!listEl || !itemTpl) return;
    const members = visibleMembers();
    const totalPages = Math.max(1, Math.ceil(members.length / MEMBERS_PAGE_SIZE));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const start = (currentPage - 1) * MEMBERS_PAGE_SIZE;
    const pageItems = members.slice(start, start + MEMBERS_PAGE_SIZE);
    renderClones(
      listEl,
      itemTpl,
      pageItems,
      (node, m) => {
        setText(qs('.user-name', node), maskMember(m.full_name || m.username));
        // Nominal kartu = total deposit (Isi Saldo) anggota, bukan total beli produk.
        const total = toNumber(m.total_deposit);
        const amountEl = qs('.user-amount', node);
        if (amountEl) {
          amountEl.textContent = rupiah(total);
          amountEl.classList.toggle('empty', total <= 0);
        }
        setText(qs('.user-phone', node), phoneMask(m.phone));
        const dt = m.registration_date
          ? `${formatDateShort(m.registration_date)}, ${timeColon(m.registration_date)}`
          : '-';
        setText(qs('.user-date', node), `Tanggal registrasi: ${dt}`);
        // "Kuantitas isi" = berapa kali anggota ini melakukan deposit (Isi
        // Saldo) yang COMPLETED, bukan jumlah investasi produk.
        let qty = depositCounts ? depositCounts.get(localPhone(m.phone)) : undefined;
        if (qty === undefined && depositCounts && m.username) {
          qty = depositCounts.get(`u:${m.username}`);
        }
        if (qty === undefined) {
          qty = toNumber(m.total_deposit) > 0 ? Math.max(0, Math.round(toNumber(m.total_investment))) : 0;
        }
        setText(qs('.user-qty', node), `Kuantitas isi: ${qty}x`);
        const active = Boolean(m.is_active);
        // Two status bars: first = completed deposit, second = product purchase.
        // Deposit + product = both dark, deposit only = one dark, nothing = both gray.
        const steps = [
          toNumber(m.total_deposit) > 0,
          toNumber(m.total_investment) > 0 || toNumber(m.total_investment_amount) > 0,
        ];
        qsa('.status-bar', node).forEach((bar, i) => {
          const dark = Boolean(steps[i]);
          bar.classList.toggle('dark', dark);
          bar.classList.toggle('light', !dark);
        });
        setText(qs('.status-text', node), active ? 'Sudah aktif' : 'Belum transaksi');
      },
      {
        emptyText:
          selectedStatus === 'inactive'
            ? 'Belum ada teman yang belum transaksi'
            : 'Belum ada teman yang aktif',
      },
    );
    renderPager(members.length);
  }

  function goPage(delta) {
    const totalPages = Math.max(1, Math.ceil(visibleMembers().length / MEMBERS_PAGE_SIZE));
    const target = Math.min(totalPages, Math.max(1, currentPage + delta));
    if (target === currentPage) return;
    currentPage = target;
    renderMembers();
    const top = ((listEl && listEl.parentElement) || listEl).getBoundingClientRect().top + window.scrollY - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
  if (prevPageBtn) prevPageBtn.addEventListener('click', () => goPage(-1));
  if (nextPageBtn) nextPageBtn.addEventListener('click', () => goPage(1));

  async function loadMembers() {
    const reqId = ++membersReq;
    currentPage = 1;
    renderFilterBadges('…');
    const level = selectedLevel;
    const url = `/api/auth/downline-list/?level=${level}`;
    const [data, counts] = await Promise.all([
      safe(() => api.get(url, { signal }), null, 'detail-teman:list'),
      safe(() => fetchDownlineDepositCounts(level, signal), null, 'detail-teman:deposit-counts'),
    ]);
    if (signal.aborted || reqId !== membersReq) return;
    levelMembers = data && Array.isArray(data.members) ? data.members : [];
    depositCounts = counts || null;
    renderFilterBadges(data ? '' : '—');
    renderMembers();
  }

  (async () => {
    const stats = await safe(() => api.get('/api/auth/downline-stats/', { signal }), null, 'detail-teman:stats');
    if (signal.aborted) return;
    levels = stats && Array.isArray(stats.levels) ? stats.levels : [];
    renderLevelCounts();
  })();
  loadMembers();

  return {
    handlers: {
      picked: (el) => {
        if (!(el instanceof Element) || !root.contains(el)) return;
        if (el.classList.contains('filter-pill')) {
          const label = (qs('.filter-text', el)?.textContent || el.textContent || '').trim().toLowerCase();
          const status = label.includes('belum') ? 'inactive' : label.includes('aktif') ? 'active' : '';
          if (status !== selectedStatus) {
            selectedStatus = status;
            currentPage = 1;
            renderMembers();
          }
          return;
        }
        if (el.classList.contains('level-row')) {
          const m = /(\d+)/.exec(qs('.level-title', el)?.textContent || '');
          const lvl = m ? Number(m[1]) : 0;
          if (lvl && lvl !== selectedLevel) {
            selectedLevel = lvl;
            loadMembers();
          }
        }
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Undangan 1 / 2 / 3 (invite card)
// ---------------------------------------------------------------------------

function applyInviteData(root, { code, username, multiline }) {
  const clean = String(code || '').trim();
  const handle = String(username || '').trim();
  // Shown link must match the one copied, shared and encoded in the QR.
  const link = clean ? referralLink(clean) : '';
  qsa('.info-code', root).forEach((el) => {
    el.textContent = clean || '-';
  });
  qsa('.info-handle, .info-username', root).forEach((el) => {
    el.textContent = handle ? `@${handle}` : '';
  });
  qsa('.link-url', root).forEach((el) => {
    el.textContent = link || '-';
  });
  const tail = link ? ` di ${esc(link)}` : '';
  const msg = multiline
    ? `Yuk belajar komoditi bareng aku di Sentra!<br />Latihan pakai saldo demo, tanpa risiko. Daftar<br />pakai kode <strong>${esc(clean || '-')}</strong>${tail}`
    : `Yuk belajar komoditi bareng aku di Sentra! Latihan pakai saldo demo, tanpa risiko. Daftar pakai kode <strong>${esc(clean || '-')}</strong>${tail}`;
  qsa('.message-text', root).forEach((el) => {
    el.innerHTML = msg;
  });
  // Real QR for the invite link; without a code the mock QR stays hidden.
  const qrSrc = link ? qrDataUrl(link) : '';
  qsa('.card-qr img, .qr-container img', root).forEach((img) => {
    if (qrSrc) {
      if (img.getAttribute('src') !== qrSrc) img.setAttribute('src', qrSrc);
      img.style.visibility = '';
    } else {
      if (img.hasAttribute('src')) img.removeAttribute('src');
      img.style.visibility = 'hidden';
    }
  });
  return { clean, link };
}

const CARD_THEMES = {
  navy: {
    background: 'linear-gradient(135deg, #475569 0%, #1e293b 55%, #0f172a 100%)',
    blur1: '#60a5fa',
    blur2: '#cbd5e1',
  },
  grafit: {
    background: 'linear-gradient(135deg, #3f3f46 0%, #18181b 60%, #09090b 100%)',
    blur1: '#a1a1aa',
    blur2: '#e4e4e7',
  },
  langit: {
    background: 'linear-gradient(135deg, #7dd3fc 0%, #3b82f6 55%, #1e3a8a 100%)',
    blur1: '#bae6fd',
    blur2: '#ffffff',
  },
};

function applyCardTheme(root, name) {
  const theme = CARD_THEMES[String(name || '').trim().toLowerCase()];
  if (!theme) return;
  const card = root.querySelector('.card-preview, .card');
  if (!card) return;
  card.style.background = theme.background;
  const blur1 = card.querySelector('.blur-1, .card-blur-1');
  const blur2 = card.querySelector('.blur-2, .card-blur-2');
  if (blur1) blur1.style.backgroundColor = theme.blur1;
  if (blur2) blur2.style.backgroundColor = theme.blur2;
}

function bindUndangan(root, ctx, { multiline }) {
  brandCopy(root);
  const user = getUser() || {};
  const storeInvite = (out) => {
    if (out.clean) {
      flowStore.set('referralCode', out.clean);
      flowStore.set('inviteLink', out.link);
    } else {
      flowStore.remove('referralCode');
      flowStore.remove('inviteLink');
    }
  };
  (async () => {
    // Link undangan wajib memakai domain dari admin frontend_url.
    await loadReferralBase();
    if (ctx.signal.aborted) return;
    storeInvite(
      applyInviteData(root, {
        code: user.referral_code || '',
        username: user.username || '',
        multiline,
      }),
    );
    const account = await safe(
      () => api.get('/api/auth/account-info/', { signal: ctx.signal }),
      null,
      'undangan:account',
    );
    if (ctx.signal.aborted || !account || typeof account !== 'object') return;
    syncUser(account);
    const merged = { ...user, ...account };
    storeInvite(
      applyInviteData(root, {
        code: merged.referral_code || '',
        username: merged.username || '',
        multiline,
      }),
    );
  })();

  return {
    handlers: {
      picked: (el) => {
        if (!(el instanceof Element) || !root.contains(el)) return;
        if (!el.classList.contains('theme-btn')) return;
        const label = (qs('span', el)?.textContent || el.textContent || '').trim();
        applyCardTheme(root, label);
      },
    },
  };
}

export function bindUndangan1(root, ctx) {
  return bindUndangan(root, ctx, { multiline: true });
}

export function bindUndangan2(root, ctx) {
  return bindUndangan(root, ctx, { multiline: true });
}

export function bindUndangan3(root, ctx) {
  return bindUndangan(root, ctx, { multiline: false });
}
