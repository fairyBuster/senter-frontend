// Profile bindings: profil, data-pribadi, keamanan, authenticator,
// ubah-foto-profil, bahasa, rank, notif-data-tersimpan, notif-hapus-akun.
import { api, apiErrorMessage } from '../../lib/api.js';
import { qs, qsa, on, onDirect, replaceWithInput, esc } from '../../lib/dom.js';
import { getUser, setUser } from '../../lib/session.js';
import { flowStore } from '../../lib/store.js';
import {
  toNumber, numberID, maskPhone, maskName, formatDateShort, formatDateInput,
  monthShortUpper, mediaUrl, digitsOf,
} from '../../lib/format.js';
import { fetchAll, safe, asList, setText, syncUser, applyUserAvatar } from './shared.js';
import { avatarDataUri, avatarKey } from '../../lib/avatar.js';
import { rankBadgeSrc } from '../../lib/rankBadge.js';
import { sourceText, getLanguage, LANGUAGE_LABEL } from '../../lib/i18n.js';
import { legacyCopy } from '../actions.js';
import { findSupportLink } from '../overlayHydrate.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fixBrandCopy(root) {
  qsa('.note-text, .notes-text, .note-body, .description-text, .info-text, #section-howto p', root).forEach((node) => {
    if (!node.textContent.includes('Lorem')) return;
    // Replace inside text nodes only so nested markup (e.g. <strong>) survives.
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let text;
    while ((text = walker.nextNode())) {
      if (text.nodeValue.includes('Lorem')) {
        text.nodeValue = text.nodeValue.replace(/Lorem/g, 'Sentra');
      }
    }
  });
}

function telegramHandle(url) {
  const m = /(?:t\.me|telegram\.me)\/([A-Za-z0-9_]+)/i.exec(String(url || ''));
  return m && m[1] ? `@${m[1]}` : '';
}

function copyToClipboard(text, showToast, label) {
  const done = () => showToast(`Berhasil disalin: ${label || text}`);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(done)
      .catch(() => {
        legacyCopy(text);
        done();
      });
  } else {
    legacyCopy(text);
    done();
  }
}

function setRankBadge(img, rank, title, badge) {
  if (!img) return;
  const fallback = rankBadgeSrc(rank, title);
  const src = rankBadgeSrc(rank, title, badge);
  img.onerror = src !== fallback
    ? () => {
      img.onerror = null;
      img.src = fallback;
    }
    : null;
  img.src = src;
}

function applyPhoto(el, avatarUrl, account) {
  if (!el) return;
  const key = account ? avatarKey(account) : '';
  const generated = key && key !== 'guest' ? avatarDataUri(key) : '';
  const uploaded = mediaUrl(avatarUrl);
  const src = uploaded || generated;
  if (!src) return;
  const token = String((Number(el.dataset.photoToken) || 0) + 1);
  el.dataset.photoToken = token;
  const paint = (url) => {
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    const label = qs('span', el);
    if (label) label.style.display = 'none';
    else el.textContent = '';
  };
  paint(src);
  // Uploaded photos can fail to load (missing file / stale URL); fall back to
  // the generated avatar instead of leaving the circle blank.
  if (uploaded && generated && uploaded !== generated) {
    const probe = new Image();
    probe.onerror = () => {
      if (el.dataset.photoToken !== token) return;
      paint(generated);
    };
    probe.src = uploaded;
  }
}

// Fill the referral card avatar row with the invited friends' avatars. The
// downline serializer has no avatar field yet, so each member gets the same
// deterministic illustrated avatar derived from their identity; a real
// avatar URL is used when the backend provides one.
function fillReferralAvatars(root, overview, total) {
  const group = qs('#referral .avatar-group', root);
  if (!group) return;
  const circles = qsa('.avatar-circle', group).filter((c) => !c.classList.contains('more'));
  const members = [];
  const levels = Array.isArray(overview && overview.levels) ? overview.levels : [];
  for (const level of levels) {
    const list = level && Array.isArray(level.members) ? level.members : [];
    for (const member of list) {
      if (member) members.push(member);
      if (members.length >= circles.length) break;
    }
    if (members.length >= circles.length) break;
  }
  let shown = 0;
  circles.forEach((circle, i) => {
    const member = members[i];
    const key = member ? avatarKey(member) : '';
    const src = member ? mediaUrl(member.avatar) || (key !== 'guest' ? avatarDataUri(key) : '') : '';
    if (!src) {
      circle.classList.add('sntr-hidden');
      circle.style.backgroundImage = '';
      return;
    }
    circle.style.backgroundImage = `url("${src}")`;
    circle.style.backgroundSize = 'cover';
    circle.style.backgroundPosition = 'center';
    circle.title = member.username ? `@${member.username}` : '';
    circle.classList.remove('sntr-hidden');
    shown += 1;
  });
  const more = qs('.avatar-circle.more', group);
  if (more) {
    const extra = Math.max(0, total - shown);
    if (extra > 0) {
      more.textContent = `+${extra}`;
      more.classList.remove('sntr-hidden');
    } else {
      more.classList.add('sntr-hidden');
    }
  }
}

function completeness(account, address) {
  const fields = [
    account && account.full_name,
    account && account.username,
    account && account.email,
    account && account.phone,
    account && account.date_of_birth,
    account && account.gender,
    account && account.avatar,
    address && (address.address_details || address.recipient_name),
  ];
  const filled = fields.filter((v) => String(v || '').trim()).length;
  return Math.round((filled / fields.length) * 100);
}

function spanInput(span, opts = {}) {
  if (!span) return null;
  const input = replaceWithInput(span, {
    type: opts.type || 'text',
    multiline: opts.multiline,
    placeholder: opts.placeholder,
    value: opts.value === undefined ? '' : opts.value,
    inputMode: opts.inputMode,
    maxLength: opts.maxLength,
    autocomplete: 'off',
    rows: opts.multiline ? 3 : undefined,
    attrs: opts.attrs || {},
  });
  if (input) input.style.color = '#0f172a';
  return input;
}

// Address parts that the UI collects but the backend only stores as one
// `address_details` text blob + recipient_name/phone_number.
function composeAddressDetails(parts) {
  const lines = [];
  if (parts.street) lines.push(parts.street);
  const region = [];
  if (parts.village) region.push(`Kel. ${parts.village}`);
  if (parts.district) region.push(`Kec. ${parts.district}`);
  if (region.length) lines.push(region.join(', '));
  const area = [parts.city, parts.province].filter(Boolean).join(', ');
  const lastLine = [area, parts.postal].filter(Boolean).join(' ');
  if (lastLine) lines.push(lastLine);
  if (parts.landmark) lines.push(`Patokan: ${parts.landmark}`);
  return lines.join('\n');
}

function parseAddressDetails(details) {
  const lines = String(details || '').split(/\n+/).map((s) => s.trim()).filter(Boolean);
  const out = { street: '', village: '', district: '', city: '', province: '', postal: '', landmark: '' };
  if (!lines.length) return out;
  out.street = lines[0];
  for (const line of lines.slice(1)) {
    const kel = /Kel\.?\s*([^,]+)/i.exec(line);
    if (kel) out.village = kel[1].trim();
    const kec = /Kec\.?\s*([^,]+)/i.exec(line);
    if (kec) out.district = kec[1].trim();
    const pat = /^Patokan:\s*(.+)$/i.exec(line);
    if (pat) out.landmark = pat[1].trim();
    const zip = /\b(\d{5})\b/.exec(line);
    if (zip) out.postal = zip[1];
    if (!kel && !kec && !pat) {
      const area = line.replace(/\b\d{5}\b/g, '').replace(/\s*,\s*$/, '').trim();
      if (area) {
        const [city, ...rest] = area.split(',').map((s) => s.trim()).filter(Boolean);
        if (city && !out.city) out.city = city;
        const province = rest.join(', ');
        if (province && !out.province) out.province = province;
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Wilayah Indonesia (provinsi -> kota/kabupaten -> kecamatan -> kelurahan)
// Static data in /public/data/wilayah (BPS codes, postal code per village).
// ---------------------------------------------------------------------------
const WILAYAH_FILES = new Map();
const PROVINCE_ALIASES = {
  'dki jakarta': 'dki jakarta',
  'daerah khusus ibukota jakarta': 'dki jakarta',
  'daerah khusus ibu kota jakarta': 'dki jakarta',
  jakarta: 'dki jakarta',
  'di yogyakarta': 'di yogyakarta',
  diy: 'di yogyakarta',
  'daerah istimewa yogyakarta': 'di yogyakarta',
  yogyakarta: 'di yogyakarta',
};

function loadWilayah(file) {
  if (!WILAYAH_FILES.has(file)) {
    const request = fetch(`/data/wilayah/${file}`)
      .then((res) => {
        if (!res.ok) throw new Error(`wilayah ${file}: HTTP ${res.status}`);
        return res.json();
      })
      .catch((err) => {
        WILAYAH_FILES.delete(file);
        throw err;
      });
    WILAYAH_FILES.set(file, request);
  }
  return WILAYAH_FILES.get(file);
}

function wilayahKey(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function wilayahLooseKey(value, level) {
  let words = wilayahKey(value).split(' ').filter(Boolean);
  let prefixes = [];
  if (level === 'city') {
    words = words.map((w) => (w === 'kep' ? 'kepulauan' : w === 'kab' ? 'kabupaten' : w));
    prefixes = ['kabupaten', 'kab', 'kota', 'adm', 'administrasi'];
  } else if (level === 'district') {
    prefixes = ['kec', 'kecamatan'];
  } else if (level === 'village') {
    prefixes = ['kel', 'kelurahan'];
  }
  while (prefixes.length && words.length > 1 && prefixes.includes(words[0])) words.shift();
  return words.join(' ');
}

function findWilayahOption(options, query, level) {
  const raw = wilayahKey(query);
  if (!raw || !Array.isArray(options) || !options.length) return -1;
  const keyFor = (value) => {
    const key = wilayahKey(value);
    return level === 'province' ? PROVINCE_ALIASES[key] || key : key;
  };
  const exact = keyFor(query);
  let idx = options.findIndex((opt) => keyFor(opt.label) === exact);
  if (idx >= 0) return idx;
  const loose = wilayahLooseKey(query, level);
  if (!loose) return -1;
  return options.findIndex((opt) => wilayahLooseKey(opt.label, level) === loose);
}

const BASIS_FIELDS = {
  missions: {
    unit: 'misi',
    requirement: 'missions_required_total',
    progress: 'completed_missions',
    nextRequired: 'next_required_missions',
  },
  downlines_total: {
    unit: 'anggota',
    requirement: 'downlines_total_required',
    progress: 'downlines_total',
    nextRequired: 'next_required_downlines_total',
  },
  downlines_active: {
    unit: 'anggota aktif',
    requirement: 'downlines_active_required',
    progress: 'downlines_active',
    nextRequired: 'next_required_downlines_active',
  },
  deposit_self_total: {
    unit: 'isi ulang',
    requirement: 'deposit_self_total_required',
    progress: 'deposit_self_total',
    nextRequired: 'next_required_deposit_self_total',
  },
  team_deposit_level_1_total: {
    unit: 'isi ulang tim',
    requirement: 'team_deposit_level_1_total_required',
    progress: 'team_deposit_level_1_total',
    nextRequired: 'next_required_team_deposit_level_1_total',
  },
};

function resolveBasis(status) {
  if (status && BASIS_FIELDS[status.progress_basis]) return status.progress_basis;
  if (status) {
    for (const key of Object.keys(BASIS_FIELDS)) {
      if (toNumber(status[BASIS_FIELDS[key].progress]) > 0) return key;
    }
  }
  return 'deposit_self_total';
}

// ---------------------------------------------------------------------------
// Profil (hub)
// ---------------------------------------------------------------------------

export function bindProfil(root, ctx) {
  const { signal } = ctx;

  const lang = getLanguage();
  if (LANGUAGE_LABEL[lang]) {
    const langItem = qsa('#settings-help .list-item', root).find((it) => sourceText(it).includes('Bahasa'));
    if (langItem) {
      const label = qs('.text-xs.text-gray.mr-2', langItem);
      if (label) label.textContent = LANGUAGE_LABEL[lang];
    }
  }

  (async () => {
    const [rawAccount, rankStatus, levelsRaw, overview, streak] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'profil:account'),
      safe(() => api.get('/api/auth/rank-status/', { signal }), null, 'profil:rank-status'),
      safe(() => fetchAll('/api/auth/rank-levels/', { signal, auth: 'optional' }), [], 'profil:rank-levels'),
      safe(() => api.get('/api/auth/downline-overview/', { signal }), null, 'profil:overview'),
      safe(() => api.get('/api/attendance/logs/streak/', { signal }), null, 'profil:streak'),
    ]);
    if (signal.aborted) return;

    const account = rawAccount || getUser() || {};
    if (rawAccount) syncUser(rawAccount);

    // Header card
    const avatar = qs('.profile-card .avatar', root);
    applyUserAvatar(avatar, account);
    setText(qs('.profile-card .text-lg.font-bold.text-white', root), account.username ? `@${account.username}` : '-');
    setText(
      qs('.profile-card .text-xs.text-white-70', root),
      maskName(account.full_name) || maskName(account.username) || '-',
    );
    const rankTitle = (rankStatus && rankStatus.current_title) || account.rank_title || '';
    setText(qs('.profile-card .rank-badge span', root), rankTitle ? `Rank ${rankTitle}` : 'Belum ada rank');
    const rawRank = rankStatus && rankStatus.current_rank !== undefined ? rankStatus.current_rank : account.rank;
    const curRank = rawRank === null || rawRank === undefined || rawRank === '' ? null : Number(rawRank);
    const levels = (levelsRaw || []).slice().sort((a, b) => toNumber(a.rank) - toNumber(b.rank));
    const currentLevel = curRank === null ? null : levels.find((l) => Number(l.rank) === curRank) || null;
    const currentBadge = currentLevel ? currentLevel.badge : '';
    setRankBadge(qs('.profile-card .rank-badge-icon', root), curRank, rankTitle, currentBadge);

    const metaValues = qsa('#profile-header .text-sm.text-white.font-semibold', root);
    if (metaValues[0]) metaValues[0].textContent = maskPhone(account.phone) || '-';
    if (metaValues[1]) metaValues[1].textContent = monthShortUpper(account.created_at) || '-';

    // Rank status card
    setText(qs('#rank-status .text-sm.font-bold.mt-1', root), rankTitle || 'Belum ada rank');
    setRankBadge(qs('#rank-status .icon-box-dark .rank-status-badge', root), curRank, rankTitle, currentBadge);
    const basisKey = resolveBasis(rankStatus);
    const basis = BASIS_FIELDS[basisKey];
    const progressVal = toNumber(rankStatus && rankStatus[basis.progress]);
    const nextReq = toNumber(rankStatus && rankStatus[basis.nextRequired]);
    let pct = 0;
    if (rankStatus && rankStatus.next_title) {
      pct = nextReq > 0 ? Math.min(100, Math.max(0, Math.round((progressVal / nextReq) * 100))) : 0;
      setText(qs('#rank-status .progress-container .text-right.text-xs.mt-2', root), `sedikit lagi menuju tingkat ${rankStatus.next_title}`);
    } else if (rankTitle) {
      pct = 100;
      setText(qs('#rank-status .progress-container .text-right.text-xs.mt-2', root), 'Kamu sudah di rank tertinggi');
    } else {
      setText(qs('#rank-status .progress-container .text-right.text-xs.mt-2', root), 'Mulai kumpulkan poin untuk naik rank');
    }
    const progressFill = qs('#rank-status .progress-bar-fill', root);
    if (progressFill) progressFill.style.width = `${pct}%`;

    // Milestones from level config
    const milestones = qs('#rank-status .milestones', root);
    const milestoneTpl = qs('#rank-status .milestone', root);
    if (milestones && milestoneTpl && levels.length) {
      const template = milestoneTpl.cloneNode(true);
      const track = qs('.milestones-track', milestones) || milestones;
      qsa('.milestone', milestones).forEach((m) => m.remove());
      for (const level of levels) {
        const node = template.cloneNode(true);
        const rankVal = Number(level.rank);
        const isCurrent = curRank !== null && rankVal === curRank;
        const isDone = curRank !== null && rankVal < curRank;
        node.classList.toggle('active', isCurrent);
        const dot = qs('.dot', node);
        if (dot) {
          dot.className = isCurrent ? 'dot dot-active' : isDone ? 'dot dot-dark' : 'dot dot-light';
          setRankBadge(dot, rankVal, level.title, level.badge);
        }
        const label = qs('span', node);
        if (label) {
          label.className = isCurrent ? 'text-xs font-bold' : 'text-xs text-gray';
          label.textContent = level.title || '';
        }
        track.appendChild(node);
      }
    }

    // Referral card
    const code = account.referral_code || '';
    if (code) flowStore.set('referralCode', code);
    setText(qs('#referral .code-box span', root), code || '-');
    const total = toNumber(overview && overview.total_members);
    const countEl = qs('#referral .text-xs.ml-2.font-semibold', root);
    if (countEl) countEl.innerHTML = `${total} teman<br />diundang`;
    fillReferralAvatars(root, overview, total);

    // Absen harian subtitle
    const absenDay = Number((streak && (streak.cycle_day || streak.streak)) || 0);
    if (absenDay > 0) {
      const absenCard = qsa('#menu .menu-card', root).find((c) => sourceText(c).includes('Absen harian'));
      const sub = absenCard ? qs('.text-xs.mt-1', absenCard) : null;
      if (sub) sub.textContent = `Hari ke-${absenDay}`;
    }
  })();

  // Komunitas & CS cards follow the support links managed in admin.
  (async () => {
    const data = await safe(
      () => api.get('/api/support/links/', { signal, auth: 'optional' }),
      null,
      'profil:links',
    );
    if (!data || signal.aborted) return;
    const links = asList(data);
    const csTelegram = findSupportLink(links, 'telegram');
    const waLink = findSupportLink(links, 'whatsapp');
    const channelLink = findSupportLink(links, 'channel');

    // Same label rule as KontakBantuanPage: admin description -> @handle
    // parsed from the admin URL (Telegram) -> existing page label. Cards open
    // the admin link in a new tab without triggering the flow fallback rules.
    const wireCard = (card, link) => {
      if (!card || !link || !link.url) return;
      const sub = qs('.text-xs.text-dark-gray', card);
      const label = link.description || telegramHandle(link.url) || (sub ? sub.textContent : '');
      if (sub && label) sub.textContent = label;
      card.dataset.externalUrl = link.url;
      if (!card.dataset.sntrExternal) {
        card.dataset.sntrExternal = '1';
        card.addEventListener('click', (e) => {
          const url = card.dataset.externalUrl;
          if (!url) return;
          e.preventDefault();
          e.stopPropagation();
          window.open(url, '_blank', 'noopener,noreferrer');
        });
      }
    };

    qsa('#community-cs .list-card', root).forEach((card) => {
      const title = sourceText(qs('.font-bold', card)).toLowerCase();
      if (title.includes('whatsapp')) wireCard(card, waLink);
      else if (title.includes('saluran') || title.includes('channel')) wireCard(card, channelLink);
      else if (title.includes('telegram')) wireCard(card, csTelegram);
    });
  })();

  return null;
}

// ---------------------------------------------------------------------------
// Data pribadi
// ---------------------------------------------------------------------------

// Job options offered by the Pekerjaan picker. The backend has no occupation
// field yet, so the chosen label is kept locally through the session.
const OCCUPATION_OPTIONS = [
  'Karyawan Swasta',
  'Wirausaha',
  'PNS / ASN',
  'TNI / Polri',
  'Guru / Dosen',
  'Tenaga Kesehatan',
  'Profesional',
  'Freelancer',
  'Petani / Nelayan',
  'Ibu Rumah Tangga',
  'Mahasiswa / Pelajar',
  'Pensiunan',
  'Tidak Bekerja',
  'Lainnya',
];

export function bindDataPribadi(root, ctx) {
  const { signal } = ctx;
  fixBrandCopy(root);
  const sessionUser = getUser() || {};
  let cachedAccount = sessionUser;

  // Tanggal lahir -> real date input (read by profile-save action)
  const personalCard = qs('#section-personal-data .card', root);
  const dobGroup = personalCard
    ? qsa('.form-group', personalCard).find((g) => sourceText(qs('.form-label', g)).toLowerCase().includes('tanggal lahir'))
    : null;
  const dobInput = spanInput(dobGroup ? qs('.input-box .input-text', dobGroup) : null, {
    type: 'date',
    attrs: { 'data-profile-field': 'date_of_birth' },
    value: formatDateInput(sessionUser.date_of_birth),
  });

  // Alamat pengiriman -> real inputs + cascading wilayah selects (mapped to backend UserAddress via hook)
  const shipCard = qs('#section-shipping-address .card', root);
  const addrInputs = {};
  const regionFields = {};
  const regionOrder = ['province', 'city', 'district', 'village'];
  const regionValues = { province: '', city: '', district: '', village: '' };
  if (shipCard) {
    const defs = [
      { key: 'recipient_name', match: 'nama penerima', placeholder: 'Nama penerima' },
      { key: 'phone_number', match: 'nomor hp', placeholder: 'Nomor HP penerima', inputMode: 'numeric', digitsOnly: true, maxLength: 20 },
      { key: 'postal', match: 'kode pos', placeholder: 'Kode pos', inputMode: 'numeric' },
      {
        key: 'address_details',
        match: 'alamat lengkap',
        multiline: true,
        placeholder: 'Tulis nama jalan, nomor rumah, RT/RW, dan nama gedung kalau ada.',
      },
      { key: 'landmark', match: 'patokan', placeholder: 'Contoh: dekat minimarket' },
    ];
    const groups = qsa('.form-group', shipCard);
    for (const def of defs) {
      const group = groups.find((g) => sourceText(qs('.form-label', g)).toLowerCase().includes(def.match));
      if (!group) continue;
      const target = def.multiline ? qs('.textarea-box', group) : qs('.input-box .input-text', group);
      if (!target) continue;
      const input = spanInput(target, {
        multiline: def.multiline,
        placeholder: def.placeholder,
        inputMode: def.inputMode,
        maxLength: def.maxLength,
        attrs: { 'data-address-field': def.key },
      });
      if (input) addrInputs[def.key] = input;
      if (input && def.digitsOnly) {
        input.addEventListener('input', () => {
          const digits = input.value.replace(/\D/g, '');
          if (input.value !== digits) input.value = digits;
        });
      }
    }
  }
  const readAddr = (key) => {
    if (key in regionValues) return String(regionValues[key] || '').trim();
    return String((addrInputs[key] && addrInputs[key].value) || '').trim();
  };

  // Pekerjaan -> selectable occupation list inserted under the field.
  const jobGroup = personalCard
    ? qsa('.form-group', personalCard).find((g) => sourceText(qs('.form-label', g)).toLowerCase().includes('pekerjaan'))
    : null;
  const jobBox = jobGroup ? qs('.input-box', jobGroup) : null;
  const jobText = jobBox ? qs('.input-text', jobBox) : null;
  let jobList = jobGroup ? qs('.occupation-list', jobGroup) : null;
  let jobOpen = false;
  const setJobOpen = (open) => {
    jobOpen = Boolean(open);
    if (jobList) {
      jobList.classList.toggle('sntr-hidden', !jobOpen);
      if (jobOpen) {
        const active = qs('.occupation-option.active', jobList);
        if (active) active.scrollIntoView({ block: 'nearest' });
      }
    }
    if (jobBox) {
      jobBox.classList.toggle('open', jobOpen);
      jobBox.setAttribute('aria-expanded', jobOpen ? 'true' : 'false');
    }
  };
  const applyJob = (label) => {
    if (!jobText) return;
    jobText.textContent = label || 'Pilih pekerjaan';
    jobText.classList.toggle('placeholder', !label);
  };
  if (jobGroup && jobBox && jobText) {
    jobBox.classList.add('select-trigger');
    jobBox.setAttribute('role', 'button');
    jobBox.setAttribute('tabindex', '0');
    jobBox.setAttribute('aria-haspopup', 'listbox');
    if (!jobList) {
      jobList = document.createElement('div');
      jobList.className = 'occupation-list';
      jobList.setAttribute('role', 'listbox');
      jobList.setAttribute('aria-label', 'Pilih pekerjaan');
      jobBox.insertAdjacentElement('afterend', jobList);
    }
    jobList.innerHTML = '';
    const selectedJob = String(flowStore.get('occupation') || '');
    for (const label of OCCUPATION_OPTIONS) {
      const option = document.createElement('div');
      option.className = 'occupation-option';
      option.setAttribute('role', 'option');
      option.dataset.value = label;
      option.textContent = label;
      if (label === selectedJob) option.classList.add('active');
      jobList.appendChild(option);
    }
    if (selectedJob) applyJob(selectedJob);
    setJobOpen(false);
  }
  const offJobToggle = on(root, 'click', '#section-personal-data .input-box.select-trigger', (e, box) => {
    if (box !== jobBox) return;
    e.stopPropagation();
    closeRegionLists();
    setJobOpen(!jobOpen);
  });
  const offJobPick = on(root, 'click', '#section-personal-data .occupation-option', (e, option) => {
    if (!jobList || !jobList.contains(option)) return;
    e.stopPropagation();
    const value = option.dataset.value || '';
    if (!value) return;
    flowStore.set('occupation', value);
    jobList.querySelectorAll('.occupation-option').forEach((it) => it.classList.toggle('active', it === option));
    applyJob(value);
    setJobOpen(false);
  });
  const onJobKey = (e) => {
    if (e.key === 'Escape') {
      setJobOpen(false);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setJobOpen(!jobOpen);
    }
  };
  if (jobBox) jobBox.addEventListener('keydown', onJobKey);
  const onRootClick = (e) => {
    if (!(e.target instanceof Element)) return;
    if (jobOpen && !(jobGroup && jobGroup.contains(e.target))) setJobOpen(false);
    regionOrder.forEach((key) => {
      const field = regionFields[key];
      if (field && field.open && !field.group.contains(e.target)) setRegionOpen(field, false);
    });
  };
  root.addEventListener('click', onRootClick);

  // Wilayah pengiriman -> cascading selects backed by /data/wilayah/*.json.
  let regionProvinces = null;
  let regionsTouched = false;
  let autoPostal = '';
  const regionDefs = [
    { key: 'province', match: 'provinsi', placeholder: 'Pilih provinsi', hint: 'Pilih provinsi' },
    { key: 'city', match: 'kota', placeholder: 'Pilih kota / kabupaten', hint: 'Pilih provinsi dulu' },
    { key: 'district', match: 'kecamatan', placeholder: 'Pilih kecamatan', hint: 'Pilih kota / kabupaten dulu' },
    { key: 'village', match: 'kelurahan', placeholder: 'Pilih kelurahan', hint: 'Pilih kecamatan dulu' },
  ];
  const paintRegion = (field) => {
    if (!field || !field.text) return;
    field.text.textContent = field.value || (field.disabled ? field.hint : field.placeholder);
    field.text.classList.toggle('placeholder', !field.value);
  };
  if (shipCard) {
    const regionGroups = qsa('.form-group', shipCard);
    for (const def of regionDefs) {
      const group = regionGroups.find((g) => sourceText(qs('.form-label', g)).toLowerCase().includes(def.match));
      const box = group ? qs('.input-box', group) : null;
      const text = box ? qs('.input-text', box) : null;
      if (!group || !box || !text) continue;
      const list = document.createElement('div');
      list.className = 'region-list sntr-hidden';
      list.setAttribute('role', 'listbox');
      list.setAttribute('aria-label', def.placeholder);
      box.insertAdjacentElement('afterend', list);
      box.classList.add('select-trigger', 'disabled');
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-haspopup', 'listbox');
      box.setAttribute('aria-expanded', 'false');
      box.setAttribute('aria-disabled', 'true');
      box.dataset.regionField = def.key;
      const field = {
        key: def.key, group, box, text, list,
        placeholder: def.placeholder, hint: def.hint,
        options: [], value: '', disabled: true, open: false,
      };
      regionFields[def.key] = field;
      paintRegion(field);
    }
  }
  const setRegionOpen = (field, open) => {
    if (!field) return;
    const next = Boolean(open) && !field.disabled && field.options.length > 0;
    if (next) {
      regionOrder.forEach((key) => {
        const other = regionFields[key];
        if (other && other !== field && other.open) setRegionOpen(other, false);
      });
    }
    field.open = next;
    field.list.classList.toggle('sntr-hidden', !next);
    field.box.classList.toggle('open', next);
    field.box.setAttribute('aria-expanded', next ? 'true' : 'false');
    if (next) {
      const active = qs('.region-option.active', field.list);
      if (active) active.scrollIntoView({ block: 'nearest' });
    }
  };
  const closeRegionLists = () => {
    regionOrder.forEach((key) => {
      const field = regionFields[key];
      if (field && field.open) setRegionOpen(field, false);
    });
  };
  const renderRegionOptions = (field) => {
    field.list.innerHTML = '';
    field.options.forEach((opt, i) => {
      const option = document.createElement('div');
      option.className = 'region-option';
      option.setAttribute('role', 'option');
      option.dataset.regionField = field.key;
      option.dataset.index = String(i);
      option.textContent = opt.label;
      if (field.value && opt.label === field.value) option.classList.add('active');
      field.list.appendChild(option);
    });
  };
  const setRegionOptions = (field, options) => {
    if (!field) return;
    field.options = Array.isArray(options) ? options : [];
    renderRegionOptions(field);
    field.disabled = field.options.length === 0;
    field.box.classList.toggle('disabled', field.disabled);
    field.box.setAttribute('aria-disabled', field.disabled ? 'true' : 'false');
    if (field.disabled) setRegionOpen(field, false);
    paintRegion(field);
  };
  const setRegionValue = (field, value) => {
    if (!field) return;
    field.value = String(value || '').trim();
    regionValues[field.key] = field.value;
    paintRegion(field);
    qsa('.region-option', field.list).forEach((el) => {
      el.classList.toggle('active', Boolean(field.value) && el.textContent === field.value);
    });
  };
  const clearAutoPostal = () => {
    if (autoPostal && addrInputs.postal && addrInputs.postal.value === autoPostal) addrInputs.postal.value = '';
    autoPostal = '';
  };
  const resetRegionsFrom = (startKey) => {
    const start = regionOrder.indexOf(startKey);
    if (start < 0) return;
    clearAutoPostal();
    for (let i = start; i < regionOrder.length; i++) {
      const field = regionFields[regionOrder[i]];
      if (!field) continue;
      setRegionValue(field, '');
      setRegionOptions(field, []);
    }
  };
  const loadProvinceOptions = () =>
    loadWilayah('provinsi.json').then((list) => {
      const options = (Array.isArray(list) ? list : []).map(([code, name]) => ({ label: name, code }));
      regionProvinces = options;
      if (signal.aborted) return options;
      const field = regionFields.province;
      if (field && !field.options.length) setRegionOptions(field, options);
      return options;
    });
  const ensureProvinceOptions = () => {
    if (regionProvinces) return Promise.resolve(regionProvinces);
    return loadProvinceOptions().catch(() => {
      if (!signal.aborted) ctx.showToast('Gagal memuat data wilayah');
      return null;
    });
  };
  const pickRegion = async (field, option) => {
    if (!field || !option) return;
    regionsTouched = true;
    setRegionOpen(field, false);
    if (field.key === 'province') {
      setRegionValue(field, option.label);
      resetRegionsFrom('city');
      try {
        const data = await loadWilayah(`${option.code}.json`);
        if (signal.aborted) return;
        const current = regionFields.province;
        if (!current || current.value !== option.label) return;
        const regencies = Array.isArray(data) ? data : [];
        setRegionOptions(regionFields.city, regencies.map((reg) => ({ label: reg[0], ref: reg })));
      } catch (err) {
        if (!signal.aborted) ctx.showToast('Gagal memuat data wilayah');
      }
      return;
    }
    if (field.key === 'city') {
      setRegionValue(field, option.label);
      resetRegionsFrom('district');
      const districts = (option.ref && option.ref[1]) || [];
      setRegionOptions(regionFields.district, districts.map((d) => ({ label: d[0], ref: d })));
      return;
    }
    if (field.key === 'district') {
      setRegionValue(field, option.label);
      resetRegionsFrom('village');
      const villages = (option.ref && option.ref[1]) || [];
      setRegionOptions(regionFields.village, villages.map((v) => ({ label: v[0], ref: v, postal: v[1] || '' })));
      return;
    }
    if (field.key === 'village') {
      setRegionValue(field, option.label);
      const postal = option.postal || '';
      if (addrInputs.postal) addrInputs.postal.value = postal;
      autoPostal = postal;
    }
  };
  const resolveStoredRegions = async (stored) => {
    const provinceField = regionFields.province;
    if (!provinceField) return;
    let provinces;
    try {
      provinces = await loadProvinceOptions();
    } catch (err) {
      return;
    }
    if (signal.aborted || regionsTouched || !Array.isArray(provinces) || !provinces.length) return;
    const provIdx = findWilayahOption(provinces, stored.province, 'province');
    if (provIdx < 0) return;
    const provOpt = provinces[provIdx];
    setRegionValue(provinceField, provOpt.label);
    let data;
    try {
      data = await loadWilayah(`${provOpt.code}.json`);
    } catch (err) {
      return;
    }
    if (signal.aborted || regionsTouched || provinceField.value !== provOpt.label) return;
    const cityOptions = (Array.isArray(data) ? data : []).map((reg) => ({ label: reg[0], ref: reg }));
    const cityField = regionFields.city;
    setRegionOptions(cityField, cityOptions);
    const cityIdx = findWilayahOption(cityOptions, stored.city, 'city');
    if (cityIdx < 0) return;
    const cityOpt = cityOptions[cityIdx];
    setRegionValue(cityField, cityOpt.label);
    const districtOptions = ((cityOpt.ref && cityOpt.ref[1]) || []).map((d) => ({ label: d[0], ref: d }));
    const districtField = regionFields.district;
    setRegionOptions(districtField, districtOptions);
    const districtIdx = findWilayahOption(districtOptions, stored.district, 'district');
    if (districtIdx < 0) return;
    const districtOpt = districtOptions[districtIdx];
    setRegionValue(districtField, districtOpt.label);
    const villageOptions = ((districtOpt.ref && districtOpt.ref[1]) || []).map((v) => ({
      label: v[0],
      ref: v,
      postal: v[1] || '',
    }));
    const villageField = regionFields.village;
    setRegionOptions(villageField, villageOptions);
    const villageIdx = findWilayahOption(villageOptions, stored.village, 'village');
    if (villageIdx < 0) return;
    const villageOpt = villageOptions[villageIdx];
    setRegionValue(villageField, villageOpt.label);
    const postalInput = addrInputs.postal;
    if (postalInput && !postalInput.value.trim() && villageOpt.postal) {
      postalInput.value = villageOpt.postal;
      autoPostal = villageOpt.postal;
    }
  };
  const applyStoredRegions = (stored) => {
    regionOrder.forEach((key) => {
      const field = regionFields[key];
      if (!field) return;
      field.value = String((stored && stored[key]) || '').trim();
      regionValues[key] = field.value;
      paintRegion(field);
    });
    resolveStoredRegions(stored || {});
  };
  const onRegionKey = (field, e) => {
    if (e.key === 'Escape') {
      if (field.open) {
        setRegionOpen(field, false);
        e.stopPropagation();
      }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (field.disabled) {
        if (field.key === 'province') {
          ensureProvinceOptions().then((provinces) => {
            if (provinces && !field.disabled && !field.open) setRegionOpen(field, true);
          });
        }
        return;
      }
      setRegionOpen(field, !field.open);
    }
  };
  regionOrder.forEach((key) => {
    const field = regionFields[key];
    if (!field) return;
    field.onKey = (e) => onRegionKey(field, e);
    field.box.addEventListener('keydown', field.onKey);
  });
  const offRegionToggle = on(root, 'click', '#section-shipping-address .input-box.select-trigger[data-region-field]', (e, box) => {
    const field = regionFields[box.dataset.regionField];
    if (!field) return;
    e.stopPropagation();
    setJobOpen(false);
    if (field.disabled) {
      if (field.key === 'province') {
        ensureProvinceOptions().then((provinces) => {
          if (provinces && !field.disabled && !field.open) setRegionOpen(field, true);
        });
      }
      return;
    }
    setRegionOpen(field, !field.open);
  });
  const offRegionPick = on(root, 'click', '#section-shipping-address .region-option', (e, optionEl) => {
    const field = regionFields[optionEl.dataset.regionField];
    const option = field ? field.options[Number(optionEl.dataset.index)] : null;
    if (!field || !option) return;
    e.stopPropagation();
    pickRegion(field, option);
  });
  if (regionFields.province) ensureProvinceOptions();

  // Copy buttons on the read-only account fields
  const offCopy = on(root, 'click', '#section-account-info .input-box .icon', (e, icon) => {
    const box = icon.closest('.input-box');
    const text = box ? (qs('.input-text', box)?.textContent || '').trim() : '';
    if (!text) return;
    e.preventDefault();
    e.stopPropagation();
    copyToClipboard(text, ctx.showToast, text);
  }, { capture: true });

  (async () => {
    const [rawAccount, rawAddresses] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'data-pribadi:account'),
      safe(() => fetchAll('/api/auth/address/', { signal }), [], 'data-pribadi:address'),
    ]);
    if (signal.aborted) return;

    const account = rawAccount || sessionUser;
    cachedAccount = account;
    if (rawAccount) syncUser(rawAccount);
    const addresses = rawAddresses || [];
    const address = addresses.find((a) => a.is_primary) || addresses[0] || null;
    if (address && address.id) flowStore.set('addressId', address.id);
    else flowStore.remove('addressId');

    // Read-only account info
    const infoTexts = qsa('#section-account-info .card .input-box.white-bg .input-text', root);
    const infoValues = [account.username, account.full_name, account.email, account.phone];
    infoTexts.forEach((node, i) => {
      if (infoValues[i] !== undefined) node.textContent = infoValues[i] || '-';
    });

    // Profile card
    setText(qs('#section-profile .profile-name', root), account.full_name || account.username || '-');
    setText(qs('#section-profile .profile-phone', root), `Ponsel ${maskPhone(account.phone) || '-'}`);
    setText(qs('#section-profile .profile-date', root), `Bergabung ${formatDateShort(account.created_at) || '-'}`);
    applyPhoto(qs('#section-profile .profile-photo', root), account.avatar, account);
    const pct = completeness(account, address);
    setText(qs('#section-profile .progress-value', root), `${pct}%`);
    const fill = qs('#section-profile .progress-bar-fill', root);
    if (fill) fill.style.width = `${pct}%`;

    // Personal data
    if (dobInput) dobInput.value = formatDateInput(account.date_of_birth);
    const g = String(account.gender || '').toLowerCase();
    const genderOpts = qsa('#section-personal-data .toggle-option', root);
    if (genderOpts.length) {
      const isFemale = g === 'female' || g === 'perempuan' || g === 'p';
      const isMale = g === 'male' || g === 'laki-laki' || g === 'laki laki' || g === 'l';
      genderOpts.forEach((opt) => {
        const label = sourceText(opt).toLowerCase();
        const active = isFemale ? label.includes('perempuan') : isMale ? label.includes('laki') : false;
        opt.classList.toggle('active', active);
      });
    }

    // Shipping address
    const storedMeta = flowStore.get('addressMeta') || null;
    const parsed = parseAddressDetails(address ? address.address_details : '');
    const pick = (key) => (storedMeta && storedMeta[key]) || parsed[key] || '';
    const setAddr = (key, value) => {
      if (addrInputs[key]) addrInputs[key].value = value || '';
    };
    setAddr('recipient_name', (address && address.recipient_name) || account.full_name || '');
    setAddr('phone_number', digitsOf((address && address.phone_number) || account.phone || ''));
    setAddr('address_details', pick('street'));
    setAddr('postal', pick('postal'));
    setAddr('landmark', pick('landmark'));
    applyStoredRegions({
      province: pick('province'),
      city: pick('city'),
      district: pick('district'),
      village: pick('village'),
    });
  })();

  return {
    cleanup: () => {
      offCopy();
      offJobToggle();
      offJobPick();
      offRegionToggle();
      offRegionPick();
      regionOrder.forEach((key) => {
        const field = regionFields[key];
        if (field && field.onKey) field.box.removeEventListener('keydown', field.onKey);
      });
      if (jobBox) jobBox.removeEventListener('keydown', onJobKey);
      root.removeEventListener('click', onRootClick);
    },
    handlers: {
      addressPayload: () => {
        const parts = {
          recipient: readAddr('recipient_name'),
          phone: readAddr('phone_number'),
          street: readAddr('address_details'),
          province: readAddr('province'),
          city: readAddr('city'),
          district: readAddr('district'),
          postal: readAddr('postal'),
          village: readAddr('village'),
          landmark: readAddr('landmark'),
        };
        const details = composeAddressDetails(parts);
        if (!details) return null;
        flowStore.set('addressMeta', {
          street: parts.street,
          province: parts.province,
          city: parts.city,
          district: parts.district,
          postal: parts.postal,
          village: parts.village,
          landmark: parts.landmark,
        });
        const account = cachedAccount || {};
        return {
          recipient_name: parts.recipient || account.full_name || '',
          phone_number: parts.phone || account.phone || '',
          address_details: details,
          house_number: '',
          is_primary: true,
        };
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Keamanan
// ---------------------------------------------------------------------------

export function bindKeamanan(root, ctx) {
  fixBrandCopy(root);
  const inputs = qsa('#section-change-password input', root);
  if (inputs[0]) {
    inputs[0].readOnly = false;
    inputs[0].removeAttribute('readonly');
    inputs[0].value = '';
    inputs[0].placeholder = 'Masukkan kata sandi lama';
    inputs[0].setAttribute('autocomplete', 'current-password');
  }
  if (inputs[1]) inputs[1].setAttribute('autocomplete', 'new-password');
  if (inputs[2]) inputs[2].setAttribute('autocomplete', 'new-password');

  qsa('#section-protection .list-item', root).forEach((item) => {
    const title = sourceText(qs('.item-title', item)).toLowerCase();
    const sw = qs('.toggle-switch', item);
    if (!sw) return;
    if (title.includes('saldo')) sw.classList.toggle('active', Boolean(flowStore.get('hideBalance')));
    else if (title.includes('username')) sw.classList.toggle('active', Boolean(flowStore.get('hideUsername')));
  });

  const lastModified = qs('#section-change-password .last-modified', root);
  if (lastModified) lastModified.classList.add('sntr-hidden');

  const { signal } = ctx || {};
  const authItem = qsa('#section-protection .list-item', root).find((item) =>
    sourceText(qs('.item-title', item)).toLowerCase().includes('authenticator'),
  );
  safe(() => api.get('/api/auth/authenticator/', { signal }), null, 'keamanan:authenticator').then((status) => {
    if (signal?.aborted || !status) return;
    const enabled = Boolean(status.enabled);
    if (authItem) {
      setText(qs('.item-desc', authItem), enabled ? 'Terhubung' : 'Belum terhubung');
      const btn = qs('.secondary-btn', authItem);
      if (btn) btn.textContent = enabled ? 'Kelola' : 'Hubungkan';
    }
    if (!enabled) return;
    setText(qs('#section-security-status .status-value', root), 'Sangat aman');
    qsa('#section-security-status .progress-segment', root).forEach((seg) => {
      seg.classList.add('active');
      seg.classList.remove('inactive');
    });
    const desc = qs('#section-security-status .status-desc', root);
    if (desc) desc.innerHTML = '<strong>Authenticator</strong> sudah terhubung. Akun kamu terlindungi kode 6 digit.';
  });
  return null;
}

// ---------------------------------------------------------------------------
// Authenticator
// ---------------------------------------------------------------------------

export function bindAuthenticator(root, ctx) {
  const { signal } = ctx || {};
  const step1Badge = qs('#section-step1 .step-badge', root);
  const step1Title = qs('#section-step1 .step-title', root);
  const step1Desc = qs('#section-step1 .step-desc', root);
  const step2 = qs('#section-step2', root);
  const step3 = qs('#section-step3', root);
  const qrImg = qs('.qr-image', root);
  const keyText = qs('.key-text', root);
  const primaryBtn = qs('.primary-btn', root);
  const boxes = qsa('.code-inputs .code-box', root).slice(0, 6);

  if (step2) step2.classList.add('sntr-hidden');
  if (step3) step3.classList.add('sntr-hidden');
  if (qrImg) qrImg.removeAttribute('src');
  if (keyText) {
    keyText.textContent = '';
    delete keyText.dataset.secret;
  }
  root.dataset.authenticatorReady = '0';
  delete root.dataset.authenticatorEnabled;

  const offs = [];
  const setActive = (index) => {
    boxes.forEach((box, i) => box.classList.toggle('active', i === index));
  };
  const focusBox = (index) => {
    if (!boxes.length) return;
    const safeIndex = Math.max(0, Math.min(boxes.length - 1, index));
    setActive(safeIndex);
    const box = boxes[safeIndex];
    if (!box) return;
    box.focus();
    try {
      box.select();
    } catch {
      /* ignore */
    }
  };
  const fillFrom = (start, digits) => {
    const chars = String(digits || '').replace(/\D/g, '').split('');
    let pos = start;
    for (const ch of chars) {
      if (pos >= boxes.length) break;
      boxes[pos].value = ch;
      pos += 1;
    }
    focusBox(pos >= boxes.length ? boxes.length - 1 : pos);
  };

  boxes.forEach((box, i) => {
    offs.push(
      onDirect(box, 'focus', () => {
        setActive(i);
        try {
          box.select();
        } catch {
          /* ignore */
        }
      }),
    );
    offs.push(
      onDirect(box, 'input', () => {
        const digits = String(box.value || '').replace(/\D/g, '');
        if (!digits) {
          box.value = '';
          setActive(i);
          return;
        }
        if (digits.length === 1) {
          box.value = digits;
          if (i < boxes.length - 1) focusBox(i + 1);
          else setActive(i);
          return;
        }
        box.value = '';
        fillFrom(i, digits);
      }),
    );
    offs.push(
      onDirect(box, 'keydown', (e) => {
        if (e.key === 'Backspace') {
          e.preventDefault();
          if (box.value) {
            box.value = '';
            setActive(i);
          } else if (i > 0) {
            boxes[i - 1].value = '';
            focusBox(i - 1);
          }
          return;
        }
        if (e.key === 'Delete') {
          e.preventDefault();
          box.value = '';
          setActive(i);
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          focusBox(i - 1);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          focusBox(i + 1);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (primaryBtn) primaryBtn.click();
          return;
        }
        if (/^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          box.value = e.key;
          if (i < boxes.length - 1) focusBox(i + 1);
          else setActive(i);
        }
      }),
    );
    offs.push(
      onDirect(box, 'paste', (e) => {
        e.preventDefault();
        const text = (e.clipboardData && e.clipboardData.getData('text')) || '';
        const digits = text.replace(/\D/g, '').slice(0, boxes.length - i);
        if (!digits) return;
        fillFrom(i, digits);
      }),
    );
  });

  const showConnected = () => {
    root.dataset.authenticatorEnabled = '1';
    root.dataset.authenticatorReady = '0';
    if (step1Badge) step1Badge.textContent = '✓';
    setText(step1Title, 'Authenticator sudah terhubung');
    setText(step1Desc, 'Akun kamu sudah dilindungi kode 6 digit dari aplikasi authenticator.');
    if (step2) step2.classList.add('sntr-hidden');
    if (step3) step3.classList.add('sntr-hidden');
    if (primaryBtn) primaryBtn.textContent = 'Kembali ke Keamanan';
  };

  (async () => {
    const status = await safe(
      () => api.get('/api/auth/authenticator/', { signal }),
      null,
      'authenticator:status',
    );
    if (signal?.aborted) return;
    if (status && status.enabled) {
      showConnected();
      return;
    }

    let setup = null;
    try {
      setup = await api.post('/api/auth/authenticator/setup/', {}, { signal });
    } catch (err) {
      if (signal?.aborted || (err && err.name === 'AbortError')) return;
      const msg = apiErrorMessage(err, 'Gagal menyiapkan authenticator');
      if (/sudah terhubung/i.test(msg)) {
        showConnected();
        return;
      }
      setText(step1Desc, 'Gagal menyiapkan authenticator. Muat ulang halaman lalu coba lagi.');
      if (ctx?.showToast) ctx.showToast(msg);
      return;
    }
    if (signal?.aborted || !setup) return;

    const secret = String(setup.secret || '').trim();
    const formatted = String(
      setup.secret_formatted || (secret.match(/.{1,4}/g) || []).join(' '),
    ).trim();
    if (keyText) {
      keyText.textContent = formatted;
      if (secret) keyText.dataset.secret = secret;
    }
    if (qrImg && setup.qr_data_uri) qrImg.src = setup.qr_data_uri;
    if (step2) step2.classList.remove('sntr-hidden');
    if (step3) step3.classList.remove('sntr-hidden');
    root.dataset.authenticatorReady = secret ? '1' : '0';
    setActive(0);
  })();

  return () => {
    offs.forEach((off) => {
      try {
        off();
      } catch {
        /* ignore */
      }
    });
  };
}

// ---------------------------------------------------------------------------
// Ubah foto profil
// ---------------------------------------------------------------------------

export function bindUbahFotoProfil(root, ctx) {
  const { signal } = ctx;
  const sessionUser = getUser() || {};

  const fillFrom = (account, address) => {
    applyPhoto(qs('.profile-photo-placeholder', root), account.avatar, account);
    applyPhoto(qs('.large-photo-placeholder', root), account.avatar, account);
    setText(qs('.profile-name', root), account.full_name || account.username || '-');
    setText(qs('.profile-member-no', root), `No. Member ${account.referral_code || account.username || '-'}`);
    setText(qs('.profile-join-date', root), `Bergabung ${formatDateShort(account.created_at) || '-'}`);
    const pct = completeness(account, address);
    setText(qs('.progress-value', root), `${pct}%`);
    const bar = qs('.progress-bar-fill', root);
    if (bar) bar.style.width = `${pct}%`;
    const values = [account.username, account.full_name, account.email, account.phone];
    qsa('#section-account-info .form-field', root).forEach((field) => {
      const label = sourceText(qs('label', field)).toLowerCase();
      const valEl = qs('.value', field);
      if (!valEl) return;
      let value = null;
      if (label.includes('username')) value = values[0];
      else if (label.includes('nama')) value = values[1];
      else if (label.includes('email')) value = values[2];
      else if (label.includes('hp') || label.includes('telepon')) value = values[3];
      if (value !== null) valEl.textContent = value || '-';
    });
  };

  fillFrom(sessionUser, null);

  (async () => {
    const [rawAccount, rawAddresses] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'ubah-foto:account'),
      safe(() => fetchAll('/api/auth/address/', { signal }), [], 'ubah-foto:address'),
    ]);
    if (signal.aborted) return;
    const account = rawAccount || sessionUser;
    if (rawAccount) syncUser(rawAccount);
    const addresses = rawAddresses || [];
    const address = addresses.find((a) => a.is_primary) || addresses[0] || null;
    fillFrom(account, address);
  })();

  // Hidden file input + real upload to POST /api/auth/profile-photo/
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/jpeg,image/png';
  fileInput.className = 'sntr-hidden';
  root.appendChild(fileInput);

  const upload = async (file) => {
    if (!file) return;
    if (!/^image\/(jpeg|png)$/i.test(file.type)) {
      ctx.showToast('Format foto harus JPG atau PNG');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      ctx.showToast('Ukuran foto maksimal 2 MB');
      return;
    }
    const form = new FormData();
    form.append('avatar', file, file.name || 'avatar.jpg');
    try {
      const res = await api.post('/api/auth/profile-photo/', form);
      if (res && res.avatar) {
        const prev = getUser() || {};
        setUser({ ...prev, avatar: res.avatar });
      }
      ctx.showToast((res && res.message) || 'Foto profil berhasil diperbarui');
      ctx.go('/profil');
    } catch (err) {
      ctx.showToast(apiErrorMessage(err, 'Gagal mengunggah foto profil'));
    }
  };

  const onChange = () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    upload(file);
  };
  fileInput.addEventListener('change', onChange);

  const offPick = on(root, 'click', '.option-btn', (e, btn) => {
    const text = sourceText(btn).toLowerCase();
    if (text.includes('hapus')) return;
    if (text.includes('ambil foto') || text.includes('galeri')) {
      e.preventDefault();
      e.stopPropagation();
      fileInput.click();
    }
  }, { capture: true });

  return () => {
    offPick();
    fileInput.removeEventListener('change', onChange);
    fileInput.remove();
  };
}

// ---------------------------------------------------------------------------
// Bahasa
// ---------------------------------------------------------------------------

export function bindBahasa(root) {
  fixBrandCopy(root);
  const current = String(getLanguage() || 'Bahasa Indonesia').toLowerCase();
  qsa('.language-item', root).forEach((item) => {
    const name = (qs('.lang-name', item)?.textContent || '').trim().toLowerCase();
    const selected = name === current;
    item.classList.toggle('selected', selected);
    const radio = qs('.radio-btn', item);
    if (radio) radio.classList.toggle('selected', selected);
  });
  return null;
}

// ---------------------------------------------------------------------------
// Rank
// ---------------------------------------------------------------------------

export function bindRank(root, ctx) {
  const { signal } = ctx;
  fixBrandCopy(root);

  // Snapshot the active/inactive card skins before the skeleton layer marks
  // their text nodes, so every rank card is cloned from clean markup.
  const cardsEl = qs('#section-hero .cards-container', root);
  const activeTpl = cardsEl ? qs('.rank-card.active', cardsEl)?.cloneNode(true) || null : null;
  const inactiveTpl = cardsEl ? qs('.rank-card.inactive', cardsEl)?.cloneNode(true) || null : null;

  (async () => {
    const [levelsRaw, status] = await Promise.all([
      safe(() => fetchAll('/api/auth/rank-levels/', { signal, auth: 'optional' }), [], 'rank:levels'),
      safe(() => api.get('/api/auth/rank-status/', { signal }), null, 'rank:status'),
    ]);
    if (signal.aborted) return;

    const levels = (levelsRaw || []).slice().sort((a, b) => toNumber(a.rank) - toNumber(b.rank));
    const basis = BASIS_FIELDS[resolveBasis(status)];
    const unit = basis.unit;
    const reqOf = (level) => (level ? toNumber(level[basis.requirement]) : 0);
    const progress = toNumber(status && status[basis.progress]);

    const rawRank = status && status.current_rank !== undefined ? status.current_rank : null;
    const curRank = rawRank === null || rawRank === undefined ? null : Number(rawRank);
    const curIndex = curRank === null ? -1 : levels.findIndex((l) => Number(l.rank) === curRank);
    const currentLevel = curIndex >= 0 ? levels[curIndex] : null;
    let nextLevel = null;
    if (status && status.next_rank !== null && status.next_rank !== undefined) {
      nextLevel = levels.find((l) => Number(l.rank) === Number(status.next_rank)) || null;
    }
    if (!nextLevel && curIndex >= 0) nextLevel = levels[curIndex + 1] || null;
    if (!currentLevel && !nextLevel && levels.length) nextLevel = levels[0];

    const activeCardLevel = currentLevel || nextLevel;
    const activeIdx = activeCardLevel ? levels.indexOf(activeCardLevel) : -1;

    const rangeLabel = (level) => {
      if (!level) return '';
      const idx = levels.indexOf(level);
      const start = reqOf(level);
      const after = idx >= 0 ? levels[idx + 1] : null;
      if (after) {
        const end = reqOf(after) - 1;
        if (end >= start) return `${numberID(start)} – ${numberID(end)} ${unit}`;
      }
      return start > 0 ? `${numberID(start)}+ ${unit}` : `Semua ${unit}`;
    };

    // Hero cards: one card per rank level. The user's current rank (or the
    // next rank when they have none yet) gets the dark active skin with the
    // progress bar; all other ranks use the glass inactive skin.
    const renderActiveSkin = (node, level) => {
      const displayTitle = (status && status.current_title)
        || (activeCardLevel && activeCardLevel.title)
        || 'Belum ada rank';
      setText(qs('.card-title', node), displayTitle);
      let subtitle = '';
      if (currentLevel) subtitle = rangeLabel(currentLevel);
      else if (activeCardLevel) subtitle = `Mulai ${numberID(reqOf(activeCardLevel))} ${unit}`;
      setText(qs('.card-subtitle', node), subtitle);
      setRankBadge(
        qs('.badge-placeholder img', node),
        level ? level.rank : curRank,
        level ? level.title : displayTitle,
        level ? level.badge : '',
      );

      const targetReq = nextLevel ? reqOf(nextLevel) : 0;
      let pct = 0;
      let progressText = `0 ${unit}`;
      if (nextLevel) {
        pct = targetReq > 0 ? Math.min(100, Math.max(0, Math.round((progress / targetReq) * 100))) : 100;
        progressText = `${numberID(progress)} / ${numberID(targetReq)} ${unit}`;
      } else if (currentLevel) {
        pct = 100;
        progressText = `${numberID(progress)} ${unit}`;
      } else {
        qs('.progress-container', node)?.classList.add('sntr-hidden');
      }
      const fill = qs('.progress-bar-fill', node);
      if (fill) fill.style.width = `${pct}%`;
      setText(qs('.progress-text', node), progressText);
    };

    const renderInactiveSkin = (node, level) => {
      setText(qs('.card-title', node), level.title || '');
      setText(qs('.card-subtitle', node), rangeLabel(level));
      setRankBadge(qs('.badge-placeholder img', node), level.rank, level.title, level.badge);
    };

    const pagination = qs('#section-hero .pagination', root);

    if (cardsEl && activeTpl && inactiveTpl && levels.length) {
      const frag = document.createDocumentFragment();
      levels.forEach((level, i) => {
        const isActive = i === activeIdx;
        const node = (isActive ? activeTpl : inactiveTpl).cloneNode(true);
        if (isActive) renderActiveSkin(node, level);
        else renderInactiveSkin(node, level);
        frag.appendChild(node);
      });
      cardsEl.replaceChildren(frag);

      const dots = [];
      if (pagination) {
        pagination.innerHTML = '';
        levels.forEach((level, i) => {
          const dot = document.createElement('div');
          dot.className = i === activeIdx ? 'dot active-dot' : 'dot';
          pagination.appendChild(dot);
          dots.push(dot);
        });
      }

      const cards = () => Array.from(cardsEl.querySelectorAll('.rank-card'));
      const snapPad = () => parseFloat(getComputedStyle(cardsEl).scrollPaddingLeft) || 0;
      const scrollToCard = (index, smooth) => {
        const card = cards()[index];
        if (!card) return;
        const rect = cardsEl.getBoundingClientRect();
        const left = cardsEl.scrollLeft + (card.getBoundingClientRect().left - rect.left) - snapPad();
        cardsEl.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
      };
      const syncDots = () => {
        const items = cards();
        if (!items.length || !dots.length) return;
        const line = cardsEl.getBoundingClientRect().left + snapPad();
        let best = 0;
        let bestDist = Infinity;
        items.forEach((card, i) => {
          const dist = Math.abs(card.getBoundingClientRect().left - line);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        // The last cards cannot always snap to the left edge; mark the last
        // dot once the carousel is scrolled to the end.
        if (cardsEl.scrollLeft + cardsEl.clientWidth >= cardsEl.scrollWidth - 2) best = items.length - 1;
        dots.forEach((dot, i) => dot.classList.toggle('active-dot', i === best));
      };

      let dotRaf = 0;
      cardsEl.addEventListener('scroll', () => {
        if (dotRaf) return;
        dotRaf = requestAnimationFrame(() => {
          dotRaf = 0;
          syncDots();
        });
      }, { passive: true, signal });
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => scrollToCard(i, true), { signal });
      });

      scrollToCard(activeIdx >= 0 ? activeIdx : 0, false);
      syncDots();
    } else {
      // No level data: keep the static cards as a safe placeholder state.
      const active = qs('#section-hero .cards-container .rank-card.active', root);
      const inactive = qs('#section-hero .cards-container .rank-card.inactive', root);
      if (active) renderActiveSkin(active, activeCardLevel);
      if (inactive) inactive.classList.add('sntr-hidden');
    }

    // Target poin list
    const cardBox = qs('#section-target-points .card-box', root);
    const listTpl = cardBox ? qs('.list-item.highlight', cardBox) || qs('.list-item', cardBox) : null;
    if (cardBox && listTpl && levels.length) {
      const template = listTpl.cloneNode(true);
      cardBox.innerHTML = '';
      for (const level of levels) {
        const node = template.cloneNode(true);
        const rankVal = Number(level.rank);
        const isCurrent = curRank !== null && rankVal === curRank;
        const unlocked = curRank !== null ? rankVal <= curRank : Boolean(level.is_unlocked);
        node.classList.toggle('highlight', isCurrent);
        const nameEl = qs('.rank-name', node);
        if (nameEl) {
          nameEl.textContent = level.title || '-';
          nameEl.classList.toggle('dimmed', !unlocked);
        }
        const iconEl = qs('.rank-icon', node);
        if (iconEl) {
          let iconImg = qs('img', iconEl);
          if (!iconImg) {
            iconImg = document.createElement('img');
            iconImg.alt = '';
            iconEl.appendChild(iconImg);
          }
          setRankBadge(iconImg, rankVal, level.title, level.badge);
        }
        const badge = qs('.rank-badge', node);
        if (badge && !isCurrent) badge.remove();
        const infoEl = qs('.target-info', node);
        if (infoEl) {
          infoEl.classList.toggle('dimmed', !unlocked);
          infoEl.innerHTML = `Target <span class="target-value">${esc(numberID(reqOf(level)))}</span> ${esc(unit)}`;
        }
        cardBox.appendChild(node);
      }
    }
  })();

  return null;
}

// ---------------------------------------------------------------------------
// Static profile cards (data tersimpan / hapus akun)
// ---------------------------------------------------------------------------

function fillAccountInfoGroups(root, account) {
  qsa('#section-account-info .form-group, #section-account-info .info-group', root).forEach((group) => {
    const label = sourceText(qs('label, .info-label, .form-label', group)).toLowerCase();
    const val = qs('.input-value, .info-value, .info-box', group);
    if (!val) return;
    let text = '';
    if (label.includes('username')) text = account.username || '-';
    else if (label.includes('nama')) text = account.full_name || '-';
    else if (label.includes('email')) text = account.email || '-';
    else if (label.includes('hp') || label.includes('telepon')) text = account.phone || '-';
    else return;
    const mains = qsa('.text-main', val);
    if (mains.length) {
      mains[mains.length - 1].textContent = text;
    } else {
      const spans = qsa('span', val);
      const last = spans[spans.length - 1];
      if (last) last.textContent = text;
    }
  });
}

function fillStaticProfile(root, account, address) {
  applyPhoto(qs('#section-profile .profile-photo', root), account.avatar, account);
  setText(qs('#section-profile .profile-name', root), account.full_name || account.username || '-');
  const member = qs('#section-profile .profile-member', root);
  if (member) member.textContent = `No. Member ${account.referral_code || account.username || '-'}`;
  const join = qs('#section-profile .profile-date, #section-profile .profile-join', root);
  if (join) join.textContent = `Bergabung ${formatDateShort(account.created_at) || '-'}`;
  const pct = completeness(account, address);
  const pctEl = qs('#section-profile .progress-percent, #section-profile .progress-value', root);
  if (pctEl) pctEl.textContent = `${pct}%`;
  const fill = qs('#section-profile .progress-bar-fill', root);
  if (fill) fill.style.width = `${pct}%`;
  fillAccountInfoGroups(root, account);
}

export function bindNotifDataTersimpan(root, ctx) {
  (async () => {
    const [rawAccount, rawAddresses] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal: ctx.signal }), null, 'notif-tersimpan:account'),
      safe(() => fetchAll('/api/auth/address/', { signal: ctx.signal }), [], 'notif-tersimpan:address'),
    ]);
    if (ctx.signal.aborted) return;
    const account = rawAccount || getUser() || {};
    const addresses = rawAddresses || [];
    const address = addresses.find((a) => a.is_primary) || addresses[0] || null;
    fillStaticProfile(root, account, address);
  })();
  return null;
}

export function bindNotifHapusAkun(root, ctx) {
  const offCopy = on(root, 'click', '#section-account-info img[alt="Copy"]', (e, icon) => {
    const box = icon.closest('.info-box');
    const text = box ? (qs('.text-main', box)?.textContent || '').trim() : '';
    if (!text) return;
    e.preventDefault();
    e.stopPropagation();
    copyToClipboard(text, ctx.showToast, text);
  }, { capture: true });

  (async () => {
    const [rawAccount, rawAddresses] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal: ctx.signal }), null, 'notif-hapus:account'),
      safe(() => fetchAll('/api/auth/address/', { signal: ctx.signal }), [], 'notif-hapus:address'),
    ]);
    if (ctx.signal.aborted) return;
    const account = rawAccount || getUser() || {};
    const addresses = rawAddresses || [];
    const address = addresses.find((a) => a.is_primary) || addresses[0] || null;
    fillStaticProfile(root, account, address);
  })();

  return offCopy;
}
