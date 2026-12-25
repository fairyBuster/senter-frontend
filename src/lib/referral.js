// Referral share links use the public domain configured in admin
// (`GeneralSetting.frontend_url` from `/api/auth/settings/`), falling back to
// the current origin when the setting is empty or unreachable. Links use the
// hash route `/#/sponsor/<CODE>`; App forwards it to the signup page with the
// referral code locked and prefilled.
import { apiFetch } from './api.js';

let frontendBase = '';
let basePromise = null;
let baseSettled = false;

function normalizeBase(raw) {
  const value = String(raw || '').trim();
  if (!value) return '';
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.origin;
  } catch {
    return '';
  }
}

export function loadReferralBase() {
  if (!basePromise) {
    basePromise = apiFetch('/api/auth/settings/', { auth: false, timeout: 10000 })
      .then((data) => {
        frontendBase = normalizeBase(data && data.frontend_url);
        baseSettled = true;
        return frontendBase;
      })
      .catch(() => {
        basePromise = null;
        return '';
      });
  }
  return basePromise;
}

export function isReferralBaseLoaded() {
  return baseSettled;
}

export function referralLink(code) {
  const clean = String(code || '').trim();
  const base = frontendBase || window.location.origin;
  return `${base}/#/sponsor/${encodeURIComponent(clean)}`;
}

export async function resolveReferralLink(code) {
  await loadReferralBase();
  return referralLink(code);
}
