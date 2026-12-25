// Deterministic illustrated formal avatars for accounts without an uploaded
// profile photo. Each account gets a neat business-casual bust portrait
// derived from a stable account key (username / phone / ...), so the look
// stays the same across sessions and devices, and a real uploaded photo
// (Ubah foto profil) always overrides this fallback.

const BACKGROUNDS = [
  ['#E0E7FF', '#C7D2FE'],
  ['#DBEAFE', '#BFDBFE'],
  ['#D1FAE5', '#A7F3D0'],
  ['#E0F2FE', '#BAE6FD'],
  ['#F1F5F9', '#E2E8F0'],
  ['#EDE9FE', '#DDD6FE'],
  ['#FEF3C7', '#FDE68A'],
  ['#FCE7F3', '#FBCFE8'],
  ['#CCFBF1', '#99F6E4'],
  ['#FFE4E6', '#FECDD3'],
];

const SKINS = [
  ['#FFD9B8', '#F0BE97'],
  ['#F7C59F', '#E5AC82'],
  ['#E8A87C', '#D39162'],
  ['#C68B59', '#B07646'],
  ['#9C6644', '#855336'],
  ['#6F4A2F', '#5C3B24'],
];

const HAIRS = ['#111827', '#1F2937', '#2D241E', '#3B2A20', '#4A2E1C', '#6B4423', '#8A5A2B', '#334155', '#64748B', '#94A3B8'];
const HAIR_STYLES = ['short', 'short', 'short', 'side', 'side', 'side', 'bob', 'bob', 'bun', 'long', 'afro', 'buzz', 'bald'];
const OUTFITS = ['suit', 'suit', 'suit', 'suit', 'blazer', 'blazer', 'blazer', 'shirt', 'shirt'];
const SUITS = ['#1E293B', '#0F172A', '#1E3A5F', '#334155', '#3F3F46', '#1F3D36', '#4C1D2F', '#2E2A4F'];
const SHIRTS = ['#FFFFFF', '#F8FAFC', '#EFF6FF', '#F1F5F9'];
const TIES = ['#DC2626', '#2563EB', '#0D9488', '#8B5CF6', '#EA580C', '#0284C7', '#DB2777', '#CA8A04', '#64748B'];
const INNERS = ['#FFFFFF', '#F8FAFC', '#EFF6FF', '#F5F3FF', '#FFF7ED', '#ECFDF5'];

function seedHash(value) {
  const text = String(value === undefined || value === null ? 'guest' : value);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mixHex(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ar = (pa >> 16) & 255;
  const ag = (pa >> 8) & 255;
  const ab = pa & 255;
  const br = (pb >> 16) & 255;
  const bg = (pb >> 8) & 255;
  const bb = pb & 255;
  const ch = (x, y) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
  return `#${ch(ar, br)}${ch(ag, bg)}${ch(ab, bb)}`;
}

function buildAvatarSvg(seed) {
  const rnd = seededRandom(seedHash(seed));
  const pick = (list) => list[Math.floor(rnd() * list.length) % list.length];

  const [bg1, bg2] = pick(BACKGROUNDS);
  const skinIdx = Math.floor(rnd() * SKINS.length) % SKINS.length;
  const [skin, skinShade] = SKINS[skinIdx];
  const hair = pick(HAIRS);
  const hairStyle = pick(HAIR_STYLES);
  const outfit = pick(OUTFITS);
  const jacket = pick(SUITS);
  const shirt = pick(SHIRTS);
  const tie = outfit === 'suit' && rnd() < 0.82 ? pick(TIES) : '';
  const inner = pick(INNERS);
  const hasGlasses = rnd() < 0.3;
  const faceRx = pick([23.8, 24.5, 25.2]);
  const eyeRy = pick([3.8, 4.0, 4.2]);
  const mouth = pick(['M55.5 73 Q64 78.8 72.5 73', 'M55.5 73 Q64 79.8 72.5 73', 'M55.5 73 Q64 80.6 72.5 73']);
  const browArch = rnd() < 0.5 ? 47.5 : 48.8;

  const brow = mixHex(hair, '#1F2937', 0.3);
  const lapel = mixHex(jacket, '#FFFFFF', 0.14);
  const neckShadow = mixHex(skinShade, '#000000', 0.16);
  const earLine = mixHex(skinShade, '#000000', 0.18);
  const shirtLine = mixHex(shirt, '#475569', 0.5);
  const mouthColor = skinIdx >= 3 ? '#2A120C' : '#3F1D16';

  const out = [];
  out.push(
    '<defs>',
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>`,
    '<radialGradient id="glow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>',
    '</defs>',
    '<rect width="128" height="128" fill="url(#bg)"/>',
    '<rect width="128" height="128" fill="url(#glow)"/>',
  );

  // Ears sit behind the head; afro/bob/long hair covers them completely.
  if (hairStyle !== 'afro' && hairStyle !== 'bob' && hairStyle !== 'long') {
    out.push(`<circle cx="40" cy="60" r="5.2" fill="${skin}"/><circle cx="88" cy="60" r="5.2" fill="${skin}"/>`);
    out.push(`<path d="M38.8 59.2 Q38.6 62.2 41.2 62.8" stroke="${earLine}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`);
    out.push(`<path d="M89.2 59.2 Q89.4 62.2 86.8 62.8" stroke="${earLine}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`);
  }

  // Hair that falls behind the shoulders.
  if (hairStyle === 'bob') {
    out.push(`<path d="M35.5 60 C31.5 38 45.5 25 64 25 C82.5 25 96.5 38 92.5 60 C94.5 74 94 88 87.5 96 L79 96 C85 85 85 72 85 62 L43 62 C43 72 43 85 49 96 L40.5 96 C34 88 33.5 74 35.5 60 Z" fill="${hair}"/>`);
  } else if (hairStyle === 'long') {
    out.push(`<path d="M35 60 C31 38 46 25 64 25 C82 25 97 38 93 60 C95 77 95.5 93 90 105 L38 105 C32.5 93 33 77 35 60 Z" fill="${hair}"/>`);
  } else if (hairStyle === 'afro') {
    out.push(`<circle cx="64" cy="48.5" r="28.5" fill="${hair}"/><circle cx="43" cy="44" r="11" fill="${hair}"/><circle cx="85" cy="44" r="11" fill="${hair}"/><circle cx="64" cy="30" r="9" fill="${hair}"/>`);
  } else if (hairStyle === 'bun') {
    out.push(`<circle cx="64" cy="24" r="8.5" fill="${hair}"/>`);
  }

  // Neck with a soft shadow under the chin.
  out.push(`<rect x="53" y="74" width="22" height="26" rx="8" fill="${skinShade}"/>`);
  out.push(`<ellipse cx="64" cy="84" rx="12.5" ry="5" fill="${neckShadow}" opacity="0.55"/>`);

  if (outfit === 'shirt') {
    // Crisp button-up shirt.
    out.push(`<path d="M12 128 C14 109 30 99 47 93 L81 93 C98 99 114 109 116 128 Z" fill="${shirt}" stroke="${shirtLine}" stroke-width="1.2"/>`);
    out.push(`<path d="M64 93 V128" stroke="${shirtLine}" stroke-width="1.3"/>`);
    out.push('<circle cx="64" cy="104" r="1.7" fill="#94A3B8"/><circle cx="64" cy="114" r="1.7" fill="#94A3B8"/><circle cx="64" cy="124" r="1.7" fill="#94A3B8"/>');
    out.push('<path d="M52.5 87 L49.5 96 L57.5 100.5 L64 93 Z" fill="#94A3B8" opacity="0.35"/><path d="M75.5 87 L78.5 96 L70.5 100.5 L64 93 Z" fill="#94A3B8" opacity="0.35"/>');
    out.push(`<path d="M52.5 86 L49.5 95 L57.5 99.5 L64 92 Z" fill="${shirt}" stroke="${shirtLine}" stroke-width="1.1"/>`);
    out.push(`<path d="M75.5 86 L78.5 95 L70.5 99.5 L64 92 Z" fill="${shirt}" stroke="${shirtLine}" stroke-width="1.1"/>`);
  } else {
    if (outfit === 'suit') {
      // Shirt front + tie under the jacket panels.
      out.push(`<path d="M46 93 L82 93 L64 122 Z" fill="${mixHex(shirt, '#94A3B8', 0.14)}"/>`);
      if (tie) {
        out.push(`<path d="M60 96 L68 96 L66.6 101 L64 103 L61.4 101 Z" fill="${mixHex(tie, '#000000', 0.18)}"/>`);
        out.push(`<path d="M62.2 101.5 L65.8 101.5 L67 110.5 L64 115 L61 110.5 Z" fill="${tie}"/>`);
      }
    } else {
      // Blazer over a modest scoop-neck top.
      out.push(`<path d="M46 93 L82 93 L64 122 Z" fill="${inner}"/>`);
      out.push(`<path d="M54 87 C55 92.5 59 96.5 64 96.5 C69 96.5 73 92.5 74 87 Z" fill="${skinShade}"/>`);
      out.push(`<path d="M54.6 91.5 C56 94.8 59.5 96.5 64 96.5 C68.5 96.5 72 94.8 73.4 91.5" fill="none" stroke="${neckShadow}" stroke-width="1.3" stroke-linecap="round"/>`);
    }
    // Jacket panels, lapels, button and shirt collar.
    out.push(`<path d="M12 128 C14 109 30 99 47 93 L64 116 L64 128 Z" fill="${jacket}"/>`);
    out.push(`<path d="M116 128 C114 109 98 99 81 93 L64 116 L64 128 Z" fill="${jacket}"/>`);
    out.push(`<path d="M47 93 L43.8 95.4 L60.8 118.4 L64 116 Z" fill="${lapel}"/>`);
    out.push(`<path d="M81 93 L84.2 95.4 L67.2 118.4 L64 116 Z" fill="${lapel}"/>`);
    out.push(`<circle cx="64" cy="121.5" r="1.7" fill="${mixHex(jacket, '#000000', 0.35)}"/>`);
    if (outfit === 'suit') {
      out.push(`<path d="M52.5 86 L49.5 95 L57.5 99.5 L64 92 Z" fill="${shirt}"/>`);
      out.push(`<path d="M75.5 86 L78.5 95 L70.5 99.5 L64 92 Z" fill="${shirt}"/>`);
    }
  }

  // Head.
  out.push(`<ellipse cx="64" cy="56" rx="${faceRx}" ry="26.5" fill="${skin}"/>`);

  // Front hair strands for long hair.
  if (hairStyle === 'long') {
    out.push(`<path d="M45.5 44 C39 52 36.5 68 38.8 88 C39.5 94 41.5 99.5 45 102 C46 102.7 47.5 101.8 47.6 100.5 C46.6 91 45.2 77 46.8 61 Z" fill="${hair}"/>`);
    out.push(`<path d="M82.5 44 C90 51 92 68 89.2 88 C88.5 94 86.5 99.5 83 102 C82 102.7 80.5 101.8 80.4 100.5 C81.4 91 82.8 77 81.2 61 Z" fill="${hair}"/>`);
  }

  // Hair on top of the head.
  if (hairStyle === 'short') out.push(`<path d="M38.5 59 C36.5 38 48.5 26.5 64 26.5 C79.5 26.5 91.5 38 89.5 59 C87 47 79 40 63 41.5 C52 42.5 44 48 38.5 59 Z" fill="${hair}"/>`);
  else if (hairStyle === 'side') out.push(`<path d="M38.5 58 C37 37 49 26.5 64.5 26.5 C80 26.5 91 37 89.5 58 C88.5 50 85.5 45 81 42.5 C74 39 64 39.5 57 43.5 C51 47 46 50 38.5 58 Z" fill="${hair}"/>`);
  else if (hairStyle === 'bob') out.push(`<path d="M39.5 56 C39 36.5 50 26.5 64 26.5 C78 26.5 89 36.5 88.5 56 C84.5 46 76 41 66 43 C56 45 45.5 45.5 39.5 56 Z" fill="${hair}"/>`);
  else if (hairStyle === 'long') out.push(`<path d="M37 59 C36.5 36 49.5 26.5 64 26.5 C78.5 26.5 91.5 36 91 59 C87.5 47.5 77 42 65 43.5 C56 45 45 49 37 59 Z" fill="${hair}"/>`);
  else if (hairStyle === 'bun') {
    out.push(`<path d="M39 58 C37.5 38.5 45 26.5 64 26.5 C83 26.5 90.5 38.5 89 58 C85.5 48 78 43 68 44 C58 45 50 46 39 58 Z" fill="${hair}"/>`);
    out.push(`<path d="M57.5 28.4 Q64 30.8 70.5 28.4" fill="none" stroke="${mixHex(hair, '#000000', 0.25)}" stroke-width="1.4" stroke-linecap="round"/>`);
  }
  else if (hairStyle === 'buzz') out.push(`<path d="M39.8 56 C40.2 38 50 29 64 29 C78 29 87.8 38 88.2 56 C84.5 45 76 40 64 40 C52 40 43.5 45 39.8 56 Z" fill="${hair}"/>`);
  else if (hairStyle === 'bald') {
    out.push(`<path d="M52 40 Q57 34 65 33" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
    out.push(`<path d="M40 56 C40.5 51 42.2 47 45.2 44" stroke="${hair}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="0.35"/>`);
    out.push(`<path d="M88 56 C87.5 51 85.8 47 82.8 44" stroke="${hair}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="0.35"/>`);
  }

  // Face.
  out.push(`<path d="M47.5 50.5 Q53 ${browArch} 58.5 50.5" stroke="${brow}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`);
  out.push(`<path d="M69.5 50.5 Q75 ${browArch} 80.5 50.5" stroke="${brow}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`);
  out.push(`<ellipse cx="53.5" cy="58.4" rx="3.1" ry="${eyeRy}" fill="#0F172A"/><circle cx="54.4" cy="57" r="1.05" fill="#FFFFFF"/>`);
  out.push(`<ellipse cx="74.5" cy="58.4" rx="3.1" ry="${eyeRy}" fill="#0F172A"/><circle cx="75.4" cy="57" r="1.05" fill="#FFFFFF"/>`);
  out.push(`<path d="M63.2 64 Q65.4 68.2 62.8 68.8" stroke="${mixHex(skinShade, '#000000', 0.16)}" stroke-width="1.7" fill="none" stroke-linecap="round" opacity="0.85"/>`);
  out.push(`<path d="${mouth}" stroke="${mouthColor}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);

  if (hasGlasses) {
    out.push('<g fill="none" stroke="#1F2937" stroke-width="1.6"><rect x="44.2" y="54.2" width="18.6" height="12" rx="3.8" fill="#FFFFFF" fill-opacity="0.10"/><rect x="65.2" y="54.2" width="18.6" height="12" rx="3.8" fill="#FFFFFF" fill-opacity="0.10"/><path d="M62.8 60 Q64 58.7 65.2 60"/><path d="M44.2 59.6 L39.8 58.6"/><path d="M83.8 59.6 L88.2 58.6"/></g>');
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">${out.join('')}</svg>`;
}

const cache = new Map();

// Stable key per account/member; also accepts a plain string seed.
export function avatarKey(user) {
  if (user === null || user === undefined) return 'guest';
  if (typeof user !== 'object') return String(user).trim() || 'guest';
  const raw = user.username || user.phone || user.referral_code || user.email || user.full_name || user.id;
  return String(raw === undefined || raw === null ? '' : raw).trim() || 'guest';
}

export function avatarDataUri(seed) {
  const key = avatarKey(seed);
  let uri = cache.get(key);
  if (!uri) {
    uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(buildAvatarSvg(key))}`;
    cache.set(key, uri);
  }
  return uri;
}
