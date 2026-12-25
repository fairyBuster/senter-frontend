// Referral share links use the hash route `/#/sponsor/<CODE>`; App forwards
// it to the signup page with the referral code locked and prefilled.
export function referralLink(code) {
  const clean = String(code || '').trim();
  return `${window.location.origin}/#/sponsor/${encodeURIComponent(clean)}`;
}
