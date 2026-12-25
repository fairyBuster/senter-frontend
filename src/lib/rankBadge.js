// Rank badge artwork (lencana) for the profile header and rank status card.
// The admin panel can attach an image per rank level (RankLevel.badge) which
// always wins; when it is empty the local SVG badge is picked from the title
// when it names a known tier, or from the rank number order otherwise.
import { mediaUrl } from './format.js';

const ORDER = ['perunggu', 'perak', 'emas', 'platinum', 'berlian'];

const BADGES = {
  perunggu: '/images/rank-badge-perunggu.svg',
  perak: '/images/rank-badge-perak.svg',
  emas: '/images/rank-badge-emas.svg',
  platinum: '/images/rank-badge-platinum.svg',
  berlian: '/images/rank-badge-berlian.svg',
};

export const DEFAULT_RANK_BADGE = '/images/rank-badge-default.svg';

const TITLE_PATTERNS = [
  ['perunggu', /perunggu|bronze/i],
  ['perak', /perak|silver/i],
  ['emas', /emas|\bgold\b/i],
  ['platinum', /platinum/i],
  ['berlian', /berlian|diamond/i],
];

// Normalise the admin-uploaded badge value (absolute URL, /media/... path, or
// bare storage name) into an <img> src.
export function adminBadgeSrc(badge) {
  if (!badge) return '';
  const raw = typeof badge === 'string' ? badge : (badge.url || badge.src || '');
  if (!raw) return '';
  const s = mediaUrl(String(raw).trim());
  if (!s) return '';
  if (/^(https?:|data:|blob:|\/)/i.test(s)) return s;
  return `/media/${s.replace(/^media\/+/i, '').replace(/^\/+/, '')}`;
}

export function rankBadgeSrc(rank, title, badge) {
  const admin = adminBadgeSrc(badge);
  if (admin) return admin;
  const text = title === undefined || title === null ? '' : String(title);
  if (text) {
    for (const [key, pattern] of TITLE_PATTERNS) {
      if (pattern.test(text)) return BADGES[key];
    }
  }
  const num = Number(rank);
  if (rank !== null && rank !== undefined && rank !== '' && Number.isFinite(num) && num >= 1) {
    const key = ORDER[Math.min(ORDER.length - 1, Math.floor(num) - 1)];
    if (key) return BADGES[key];
  }
  return DEFAULT_RANK_BADGE;
}
