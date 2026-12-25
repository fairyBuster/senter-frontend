// Indonesian formatting helpers used across bindings (currency, dates in
// Asia/Jakarta time, masked identifiers, relative time).
const MONTHS_FULL = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const WEEKDAYS_FULL = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export function toNumber(v) {
  if (v === null || v === undefined || v === '') return 0;
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const n = Number(String(v).replace(/[^\d.-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function groupID(intString) {
  return String(intString).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function numberID(v, decimals = 0) {
  const n = toNumber(v);
  const fixed = Math.abs(n).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const body = `${groupID(intPart)}${decPart ? `,${decPart}` : ''}`;
  return n < 0 ? `-${body}` : body;
}

export function rupiah(v, { space = true } = {}) {
  const n = Math.round(toNumber(v));
  const sign = n < 0 ? '-' : '';
  return `${sign}Rp${space ? ' ' : ''}${groupID(String(Math.abs(n)))}`;
}

export function signedRupiah(v) {
  const n = Math.round(toNumber(v));
  const sign = n < 0 ? '-' : '+';
  return `${sign}Rp ${groupID(String(Math.abs(n)))}`;
}

export function pct(v, { signed = true } = {}) {
  const n = toNumber(v);
  const body = `${numberID(Math.abs(n), 2).replace(/,00$/, '')}%`;
  if (n < 0) return `-${body}`;
  return signed ? `+${body}` : body;
}

export function digitsOf(v) {
  return String(v ?? '').replace(/\D/g, '');
}

export function localPhone(phone) {
  const d = digitsOf(phone);
  if (d.startsWith('62')) return `0${d.slice(2)}`;
  if (d.startsWith('8')) return `0${d}`;
  return d;
}

export function maskPhone(phone) {
  const p = localPhone(phone);
  if (!p) return '';
  if (p.length <= 6) return p;
  return `${p.slice(0, 4)}${'*'.repeat(p.length - 6)}${p.slice(-2)}`;
}

export function maskName(name) {
  const s = String(name || '').trim();
  if (!s) return '';
  if (s.length <= 4) return `${s.slice(0, 1)}***`;
  return `${s.slice(0, 4)}****`;
}

export function maskAccount(accountNumber) {
  const d = digitsOf(accountNumber);
  if (!d) return '';
  return `•••• ${d.slice(-4)}`;
}

export function maskTrxId(value) {
  const s = String(value || '').trim();
  if (!s) return '-';
  if (s.length <= 5) return s;
  if (s.length <= 9) return `${s.slice(0, 2)}${'*'.repeat(s.length - 4)}${s.slice(-2)}`;
  return `${s.slice(0, 5)}${'*'.repeat(s.length - 9)}${s.slice(-4)}`;
}

export function mediaUrl(url) {
  if (!url) return '';
  const s = String(url);
  if (/^https?:\/\//i.test(s)) {
    return s.replace(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/i, '');
  }
  return s;
}

export function parseDate(value) {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'number') {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const s = String(value).trim();
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (dateOnly) return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]), 12, 0, 0);
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

const partsFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

export function jakartaParts(value) {
  const d = parseDate(value);
  if (!d) return null;
  const out = {};
  for (const p of partsFmt.formatToParts(d)) {
    if (p.type !== 'literal') out[p.type] = p.value;
  }
  const year = Number(out.year);
  const month = Number(out.month);
  const day = Number(out.day);
  const hour = Number(out.hour) % 24;
  const minute = Number(out.minute);
  const second = Number(out.second) % 60;
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return { year, month, day, hour, minute, second, weekday };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function dateKey(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
}

// Compact WIB timestamp: YYYYMMDDHHMMSS (dipakai untuk format ID transaksi).
export function stampYMDHMS(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${p.year}${pad2(p.month)}${pad2(p.day)}${pad2(p.hour)}${pad2(p.minute)}${pad2(p.second ?? 0)}`;
}

export function formatDateID(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${p.day} ${MONTHS_FULL[p.month - 1]} ${p.year}`;
}

export function formatDateShort(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${p.day} ${MONTHS_SHORT[p.month - 1]} ${p.year}`;
}

export function formatDayName(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${WEEKDAYS_FULL[p.weekday]}, ${p.day} ${MONTHS_SHORT[p.month - 1]} ${p.year}`;
}

export function formatDateInput(value) {
  if (!value) return '';
  const s = String(value).trim();
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (dateOnly) return `${dateOnly[1]}-${dateOnly[2]}-${dateOnly[3]}`;
  const p = jakartaParts(value);
  if (!p) return '';
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
}

export function timeHM(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${pad2(p.hour)}.${pad2(p.minute)}`;
}

export function timeColon(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${pad2(p.hour)}:${pad2(p.minute)}`;
}

export function timeHMS(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${pad2(p.hour)}:${pad2(p.minute)}:${pad2(p.second ?? 0)}`;
}

export function timeWIB(value) {
  const t = timeColon(value);
  return t ? `${t} WIB` : '';
}

function todayKey() {
  return dateKey(new Date());
}

export function shiftDateKey(key, deltaDays) {
  if (!key) return '';
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

export function dateGroupLabel(value) {
  const key = dateKey(value);
  if (!key) return '';
  const today = todayKey();
  if (key === today) return 'Hari ini';
  if (key === shiftDateKey(today, -1)) return 'Kemarin';
  return formatDateShort(value);
}

export function relativeTime(value) {
  const d = parseDate(value);
  if (!d) return '';
  const diff = Date.now() - d.getTime();
  if (diff < 0) return timeWIB(value);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Baru saja';
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const key = dateKey(d);
  if (key === shiftDateKey(todayKey(), -1)) return `Kemarin, ${timeHM(d)}`;
  return `${formatDateShort(d)}, ${timeHM(d)}`;
}

export function monthShortUpper(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return `${MONTHS_SHORT[p.month - 1].toUpperCase()} ${p.year}`;
}

export function monthShort(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return MONTHS_SHORT[p.month - 1];
}

export function monthLong(value) {
  const p = jakartaParts(value);
  if (!p) return '';
  return MONTHS_FULL[p.month - 1];
}

export function greeting() {
  const p = jakartaParts(new Date());
  const h = p ? p.hour : new Date().getHours();
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
}

export function initials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}
