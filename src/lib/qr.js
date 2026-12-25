// Minimal QR Code encoder (byte mode, versions 1-10, ECC level M with L
// fallback) used by the invitation card QR. Self-contained on purpose: the
// app ships no QR dependency. The matrix builder is DOM-free so it can be
// checked from Node; qrDataUrl() paints it on a canvas and returns a PNG data
// URL that can feed an <img src>.

const MIN_VERSION = 1;
const MAX_VERSION = 10;

// Reed-Solomon block layout per version:
// [ecCodewordsPerBlock, [[blockCount, dataCodewordsPerBlock], ...]].
const RS_BLOCKS = {
  1: { L: [7, [[1, 19]]], M: [10, [[1, 16]]] },
  2: { L: [10, [[1, 34]]], M: [16, [[1, 28]]] },
  3: { L: [15, [[1, 55]]], M: [26, [[1, 44]]] },
  4: { L: [20, [[1, 80]]], M: [18, [[2, 32]]] },
  5: { L: [26, [[1, 108]]], M: [24, [[2, 43]]] },
  6: { L: [18, [[2, 68]]], M: [16, [[4, 27]]] },
  7: { L: [20, [[2, 78]]], M: [18, [[4, 31]]] },
  8: { L: [24, [[2, 97]]], M: [22, [[2, 38], [2, 39]]] },
  9: { L: [30, [[2, 116]]], M: [22, [[3, 36], [2, 37]]] },
  10: { L: [18, [[2, 68], [2, 69]]], M: [26, [[4, 43], [1, 44]]] },
};

// Alignment pattern center coordinates per version.
const ALIGN_POS = {
  1: [],
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50],
};

// 2-bit ECC level indicator used inside the format information.
const ECC_FORMAT_BITS = { L: 1, M: 0 };

// GF(256) tables with primitive polynomial 0x11D.
const EXP = new Array(512).fill(0);
const LOG = new Array(256).fill(0);
(function initGalois() {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) EXP[i] = EXP[i - 255];
})();

function gfMul(a, b) {
  if (!a || !b) return 0;
  return EXP[LOG[a] + LOG[b]];
}

function generatorPoly(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function reedSolomon(data, ecLen) {
  const gen = generatorPoly(ecLen);
  const rem = new Array(ecLen).fill(0);
  for (let i = 0; i < data.length; i += 1) {
    const factor = data[i] ^ rem[0];
    rem.shift();
    rem.push(0);
    if (factor) {
      for (let j = 0; j < ecLen; j += 1) rem[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return rem;
}

function utf8Bytes(text) {
  if (typeof TextEncoder !== 'undefined') {
    return Array.from(new TextEncoder().encode(String(text)));
  }
  const out = [];
  const s = String(text);
  for (let i = 0; i < s.length; i += 1) {
    let c = s.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      const lo = s.charCodeAt(i + 1);
      if (lo >= 0xdc00 && lo <= 0xdfff) {
        c = 0x10000 + ((c - 0xd800) << 10) + (lo - 0xdc00);
        i += 1;
      }
    }
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}

function dataCapacity(version, ecc) {
  const [, groups] = RS_BLOCKS[version][ecc];
  return groups.reduce((sum, [count, dc]) => sum + count * dc, 0);
}

function countBits(version) {
  return version < 10 ? 8 : 16;
}

function fits(version, ecc, byteLen) {
  return 4 + countBits(version) + byteLen * 8 <= dataCapacity(version, ecc) * 8;
}

function bitLength(value) {
  let n = 0;
  let v = value;
  while (v) {
    n += 1;
    v >>>= 1;
  }
  return n;
}

function bchFormat(data) {
  let d = data << 10;
  while (bitLength(d) >= 11) d ^= 0x537 << (bitLength(d) - 11);
  return ((data << 10) | d) ^ 0x5412;
}

function bchVersion(data) {
  let d = data << 12;
  while (bitLength(d) >= 13) d ^= 0x1f25 << (bitLength(d) - 13);
  return (data << 12) | d;
}

function maskBit(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r * c) % 3) + ((r + c) % 2)) % 2 === 0;
    default: return false;
  }
}

function buildBase(version, size) {
  const modules = Array.from({ length: size }, () => new Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => new Array(size).fill(false));
  const mark = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    modules[r][c] = !!dark;
    reserved[r][c] = true;
  };

  // Finder patterns plus their light separators.
  const finder = (top, left) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const inCore = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inCore &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        mark(top + dr, left + dc, dark);
      }
    }
  };
  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);

  // Alignment patterns (centers that fall on a finder are skipped).
  const pos = ALIGN_POS[version] || [];
  for (const cr of pos) {
    for (const cc of pos) {
      if (reserved[cr][cc]) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          mark(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
    }
  }

  // Timing patterns.
  for (let i = 8; i < size - 8; i += 1) {
    if (!reserved[6][i]) mark(6, i, i % 2 === 0);
    if (!reserved[i][6]) mark(i, 6, i % 2 === 0);
  }

  // Fixed dark module.
  mark(size - 8, 8, true);

  // Reserve the two format information strips (bits are written per mask).
  for (let i = 0; i < 15; i += 1) {
    let r;
    if (i < 6) r = i;
    else if (i < 8) r = i + 1;
    else r = size - 15 + i;
    reserved[r][8] = true;
    let c;
    if (i < 8) c = size - 1 - i;
    else if (i < 9) c = 7;
    else c = 15 - i - 1;
    reserved[8][c] = true;
  }

  // Version information blocks (versions 7 and up).
  if (version >= 7) {
    const bits = bchVersion(version);
    for (let i = 0; i < 18; i += 1) {
      const dark = ((bits >> i) & 1) === 1;
      const r1 = Math.floor(i / 3);
      const c1 = (i % 3) + size - 11;
      const r2 = (i % 3) + size - 11;
      const c2 = Math.floor(i / 3);
      modules[r1][c1] = dark;
      reserved[r1][c1] = true;
      modules[r2][c2] = dark;
      reserved[r2][c2] = true;
    }
  }

  return { modules, reserved };
}

function writeFormat(modules, size, ecc, mask) {
  const bits = bchFormat((ECC_FORMAT_BITS[ecc] << 3) | mask);
  for (let i = 0; i < 15; i += 1) {
    const dark = ((bits >> i) & 1) === 1;
    let r;
    if (i < 6) r = i;
    else if (i < 8) r = i + 1;
    else r = size - 15 + i;
    modules[r][8] = dark;
    let c;
    if (i < 8) c = size - 1 - i;
    else if (i < 9) c = 7;
    else c = 15 - i - 1;
    modules[8][c] = dark;
  }
}

const PATTERNS = [
  [true, false, true, true, true, false, true, false, false, false, false],
  [false, false, false, false, true, false, true, true, true, false, true],
];

function penaltyScore(modules, size) {
  let score = 0;

  // Rule 1: runs of 5+ same-colored modules in a row or column.
  const line = (get) => {
    let prev = get(0);
    let run = 1;
    for (let i = 1; i < size; i += 1) {
      const v = get(i);
      if (v === prev) run += 1;
      else {
        if (run >= 5) score += run - 2;
        prev = v;
        run = 1;
      }
    }
    if (run >= 5) score += run - 2;
  };
  for (let r = 0; r < size; r += 1) line((c) => modules[r][c]);
  for (let c = 0; c < size; c += 1) line((r) => modules[r][c]);

  // Rule 2: 2x2 blocks of one color.
  for (let r = 0; r < size - 1; r += 1) {
    for (let c = 0; c < size - 1; c += 1) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) score += 3;
    }
  }

  // Rule 3: 1:1:3:1:1 dark/light pattern with 4 light modules on a side.
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c <= size - 11; c += 1) {
      for (const pat of PATTERNS) {
        let ok = true;
        for (let k = 0; k < 11; k += 1) {
          if (modules[r][c + k] !== pat[k]) {
            ok = false;
            break;
          }
        }
        if (ok) score += 40;
      }
    }
  }
  for (let c = 0; c < size; c += 1) {
    for (let r = 0; r <= size - 11; r += 1) {
      for (const pat of PATTERNS) {
        let ok = true;
        for (let k = 0; k < 11; k += 1) {
          if (modules[r + k][c] !== pat[k]) {
            ok = false;
            break;
          }
        }
        if (ok) score += 40;
      }
    }
  }

  // Rule 4: deviation from an even dark/light balance.
  let darkCount = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) if (modules[r][c]) darkCount += 1;
  }
  const percent = (darkCount * 100) / (size * size);
  score += Math.floor(Math.abs(percent - 50) / 5) * 10;
  return score;
}

export function qrMatrix(text, options = {}) {
  const bytes = utf8Bytes(text);
  const levels = options.ecc ? [String(options.ecc).toUpperCase()] : ['M', 'L'];
  let version = 0;
  let ecc = '';
  for (const level of levels) {
    if (!RS_BLOCKS[MIN_VERSION][level]) continue;
    for (let v = MIN_VERSION; v <= MAX_VERSION; v += 1) {
      if (fits(v, level, bytes.length)) {
        version = v;
        ecc = level;
        break;
      }
    }
    if (version) break;
  }
  if (!version) throw new Error('QR payload too long');

  const [ecLen, groups] = RS_BLOCKS[version][ecc];
  const totalData = dataCapacity(version, ecc);

  // Bit stream: byte mode indicator, char count, data bytes, terminator, pad.
  const bits = [];
  const pushBits = (value, length) => {
    for (let i = length - 1; i >= 0; i -= 1) bits.push((value >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, countBits(version));
  for (const b of bytes) pushBits(b, 8);
  const capacityBits = totalData * 8;
  for (let i = 0; i < 4 && bits.length < capacityBits; i += 1) bits.push(0);
  while (bits.length % 8) bits.push(0);

  const dataWords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let value = 0;
    for (let j = 0; j < 8; j += 1) value = (value << 1) | bits[i + j];
    dataWords.push(value);
  }
  const padBytes = [0xec, 0x11];
  for (let i = 0; dataWords.length < totalData; i += 1) dataWords.push(padBytes[i % 2]);

  // Split into Reed-Solomon blocks and interleave data + ECC codewords.
  const blocks = [];
  let offset = 0;
  for (const [count, dc] of groups) {
    for (let b = 0; b < count; b += 1) {
      const data = dataWords.slice(offset, offset + dc);
      offset += dc;
      blocks.push({ data, ec: reedSolomon(data, ecLen) });
    }
  }
  const codewords = [];
  const maxData = Math.max(...blocks.map((block) => block.data.length));
  for (let i = 0; i < maxData; i += 1) {
    for (const block of blocks) if (i < block.data.length) codewords.push(block.data[i]);
  }
  for (let i = 0; i < ecLen; i += 1) {
    for (const block of blocks) codewords.push(block.ec[i]);
  }

  const size = version * 4 + 17;
  const base = buildBase(version, size);

  const buildForMask = (mask) => {
    const modules = base.modules.map((row) => row.slice());
    let bitIndex = 0;
    let dir = -1;
    let row = size - 1;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col -= 1;
      for (;;) {
        for (let c = 0; c < 2; c += 1) {
          const cc = col - c;
          if (base.reserved[row][cc]) continue;
          let dark = false;
          if (bitIndex < codewords.length * 8) {
            dark = ((codewords[bitIndex >> 3] >>> (7 - (bitIndex & 7))) & 1) === 1;
          }
          bitIndex += 1;
          if (maskBit(mask, row, cc)) dark = !dark;
          modules[row][cc] = dark;
        }
        row += dir;
        if (row < 0 || row >= size) {
          row -= dir;
          dir = -dir;
          break;
        }
      }
    }
    writeFormat(modules, size, ecc, mask);
    return modules;
  };

  let best = null;
  let bestMask = 0;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask += 1) {
    const modules = buildForMask(mask);
    const score = penaltyScore(modules, size);
    if (score < bestScore) {
      bestScore = score;
      best = modules;
      bestMask = mask;
    }
  }

  return { size, version, ecc, mask: bestMask, modules: best };
}

const cache = new Map();

// Paints the QR matrix into a canvas and returns a PNG data URL. The white
// card behind the img already adds a frame, so only a 1-module margin is baked
// in to keep modules as large as possible at the 68px card size.
export function qrDataUrl(text, options = {}) {
  const value = String(text == null ? '' : text);
  if (!value) return '';
  const margin = options.margin == null ? 1 : Math.max(0, Number(options.margin) || 0);
  const moduleSize = Math.max(2, Number(options.moduleSize) || 8);
  const key = `${options.ecc || 'auto'}|${moduleSize}|${margin}|${value}`;
  if (cache.has(key)) return cache.get(key);
  let url = '';
  try {
    const { size, modules } = qrMatrix(value, { ecc: options.ecc });
    const dim = (size + margin * 2) * moduleSize;
    const canvas = document.createElement('canvas');
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = options.light || '#ffffff';
      ctx.fillRect(0, 0, dim, dim);
      ctx.fillStyle = options.dark || '#0f172a';
      for (let r = 0; r < size; r += 1) {
        for (let c = 0; c < size; c += 1) {
          if (modules[r][c]) {
            ctx.fillRect((c + margin) * moduleSize, (r + margin) * moduleSize, moduleSize, moduleSize);
          }
        }
      }
      url = canvas.toDataURL('image/png');
    }
  } catch {
    url = '';
  }
  cache.set(key, url);
  return url;
}
