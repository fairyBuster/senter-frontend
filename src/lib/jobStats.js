// Time-based stats on the job pages. The base values are taken as of
// 20 Dec 2026 (Asia/Jakarta) and advance by 1 for every day after that:
// applicant counts go up by 1, and the "Diposting ... lalu" label ages too.
import { dateKey } from './format.js';

const ANCHOR_KEY = '2026-12-20';
const DAY_MS = 24 * 60 * 60 * 1000;

function dayIndex(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

function elapsedDays() {
  const today = dateKey(new Date());
  if (!today) return 0;
  return Math.max(0, dayIndex(today) - dayIndex(ANCHOR_KEY));
}

export function dailyApplicants(base) {
  return base + elapsedDays();
}

// Relative "Diposting" phrase: days for the first week, then weeks.
export function dailyPostedAgo(baseDays) {
  const days = baseDays + elapsedDays();
  if (days < 7) return `${days} hari lalu`;
  return `${Math.floor(days / 7)} minggu lalu`;
}
