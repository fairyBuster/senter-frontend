// Repaints an invitation card DOM node (undangan-1/2 `.card`, undangan-3
// `.card-preview`) onto a canvas and returns a PNG blob. Backgrounds, blur
// blobs, images and text are read from the live layout + computed styles so
// the export matches what is on screen (including the generated QR). No
// external dependencies.

const DEFAULT_SCALE = 3;

export async function renderCardBlob(cardEl, { scale = DEFAULT_SCALE } = {}) {
  if (!cardEl) throw new Error('Card element is missing');
  const rect = cardEl.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) throw new Error('Card is not visible');

  await waitForAssets(cardEl);

  const width = Math.max(1, Math.round(rect.width * scale));
  const height = Math.max(1, Math.round(rect.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is not available');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const cs = getComputedStyle(cardEl);
  const radii = resolveRadii(cs, rect.width, rect.height, scale);

  // The card clips its decorative layers to the rounded outline (overflow: hidden).
  ctx.save();
  buildRoundRect(ctx, 0, 0, width, height, radii);
  ctx.clip();
  paintElement(ctx, cardEl, rect, scale, true);
  ctx.restore();

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Failed to encode card image');
  return blob;
}

async function waitForAssets(cardEl) {
  const fontsReady =
    document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  const fontLoads =
    document.fonts && typeof document.fonts.load === 'function'
      ? Promise.all(
          [cardEl, ...cardEl.querySelectorAll('*')].map((node) => {
            const text = directText(node);
            if (!text) return Promise.resolve();
            const cs = getComputedStyle(node);
            const spec = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
            return document.fonts.load(spec, text).catch(() => {});
          }),
        ).catch(() => {})
      : Promise.resolve();
  const images = [cardEl, ...cardEl.querySelectorAll('img')].filter((node) => node.tagName === 'IMG');
  const imageLoads = Promise.all(
    images.map((img) =>
      img.complete && img.naturalWidth > 0 ? Promise.resolve() : img.decode().catch(() => {}),
    ),
  ).catch(() => {});
  // A stalled webfont request must never block the download; fall back to the
  // system font if assets are not ready in time.
  await withTimeout(Promise.all([fontsReady, fontLoads, imageLoads]), 1500);
}

function withTimeout(promise, ms) {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = setTimeout(done, ms);
    promise.then(
      () => {
        clearTimeout(timer);
        done();
      },
      () => {
        clearTimeout(timer);
        done();
      },
    );
  });
}

function paintElement(ctx, el, origin, scale, isRoot = false) {
  const cs = getComputedStyle(el);
  if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return;
  const rawOpacity = parseFloat(cs.opacity);
  const alpha = Number.isFinite(rawOpacity) ? Math.max(0, Math.min(1, rawOpacity)) : 1;
  if (alpha === 0) return;

  const r = el.getBoundingClientRect();
  const x = (r.left - origin.left) * scale;
  const y = (r.top - origin.top) * scale;
  const w = r.width * scale;
  const h = r.height * scale;
  if (w <= 0 || h <= 0) return;

  ctx.save();
  if (alpha !== 1) ctx.globalAlpha *= alpha;

  if (el.tagName === 'IMG') {
    paintImage(ctx, el, cs, x, y, w, h);
    ctx.restore();
    return;
  }

  const blur = parseBlur(cs.filter);
  const canFilter = blur ? supportsCanvasFilter(ctx) : false;
  if (blur && canFilter) ctx.filter = `blur(${blur * scale}px)`;

  const radii = resolveRadii(cs, r.width, r.height, scale);
  const bgImage = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : '';
  const bgColor = hasVisibleColor(cs.backgroundColor) ? cs.backgroundColor : '';
  const shadow = isRoot ? null : parseShadow(cs.boxShadow);
  const border = parseBorder(cs);

  if (blur && !canFilter) {
    drawSoftBlob(ctx, cs.backgroundColor, x, y, w, h, blur * scale);
  } else if (bgColor || bgImage) {
    const gradient = bgImage ? parseLinearGradient(ctx, bgImage, x, y, w, h, scale) : null;
    const fallbackColor = bgColor || firstGradientColor(bgImage) || '';
    if (gradient || fallbackColor) {
      const fillShape = () => {
        ctx.fillStyle = gradient || fallbackColor;
        ctx.fill();
      };
      if (shadow) {
        ctx.save();
        ctx.shadowColor = shadow.color;
        ctx.shadowOffsetX = shadow.ox * scale;
        ctx.shadowOffsetY = shadow.oy * scale;
        ctx.shadowBlur = shadow.blur * scale;
        buildRoundRect(ctx, x, y, w, h, radii);
        fillShape();
        ctx.restore();
      } else {
        buildRoundRect(ctx, x, y, w, h, radii);
        fillShape();
      }
    }
  }

  if (border) {
    const inset = (border.width * scale) / 2;
    const innerRadii = radii.map((rad) => Math.max(0, rad - inset));
    buildRoundRect(
      ctx,
      x + inset,
      y + inset,
      Math.max(0, w - inset * 2),
      Math.max(0, h - inset * 2),
      innerRadii,
    );
    ctx.lineWidth = border.width * scale;
    ctx.strokeStyle = border.color;
    ctx.stroke();
  }

  if (directText(el)) drawText(ctx, el, cs, r, origin, scale);

  for (const child of el.children) paintElement(ctx, child, origin, scale, false);
  ctx.restore();
}

function paintImage(ctx, img, cs, x, y, w, h) {
  if (!img.complete || !img.naturalWidth || !img.naturalHeight) return;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const fit = cs.objectFit || 'fill';
  if (fit === 'cover') {
    const s = Math.max(w / nw, h / nh);
    const dw = nw * s;
    const dh = nh * s;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
  } else if (fit === 'contain' || fit === 'scale-down') {
    const s = fit === 'scale-down' ? Math.min(1, w / nw, h / nh) : Math.min(w / nw, h / nh);
    const dw = nw * s;
    const dh = nh * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  } else {
    ctx.drawImage(img, x, y, w, h);
  }
}

function drawText(ctx, el, cs, r, origin, scale) {
  const text = applyTextTransform(directText(el), cs.textTransform);
  if (!text) return;
  const fontSize = parseFloat(cs.fontSize) || 12;
  const parsedLineHeight = parseFloat(cs.lineHeight);
  const lineHeight = Number.isFinite(parsedLineHeight) ? parsedLineHeight : fontSize * 1.2;
  const borderL = parseFloat(cs.borderLeftWidth) || 0;
  const borderT = parseFloat(cs.borderTopWidth) || 0;
  const borderR = parseFloat(cs.borderRightWidth) || 0;
  const borderB = parseFloat(cs.borderBottomWidth) || 0;
  const padL = parseFloat(cs.paddingLeft) || 0;
  const padT = parseFloat(cs.paddingTop) || 0;
  const padR = parseFloat(cs.paddingRight) || 0;
  const padB = parseFloat(cs.paddingBottom) || 0;

  const x = (r.left - origin.left + borderL + padL) * scale;
  const y = (r.top - origin.top + borderT + padT) * scale;
  const w = Math.max(0, r.width - borderL - borderR - padL - padR) * scale;
  const h = Math.max(0, r.height - borderT - borderB - padT - padB) * scale;

  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fontSize * scale}px ${cs.fontFamily}`;
  ctx.fillStyle = cs.color;
  ctx.textBaseline = 'alphabetic';

  const parsedSpacing = parseFloat(cs.letterSpacing);
  const spacing = Number.isFinite(parsedSpacing) ? parsedSpacing * scale : 0;
  const nativeSpacing = 'letterSpacing' in ctx;
  if (nativeSpacing && spacing) ctx.letterSpacing = `${spacing}px`;

  const metrics = ctx.measureText(text);
  const ascent =
    typeof metrics.fontBoundingBoxAscent === 'number'
      ? metrics.fontBoundingBoxAscent
      : fontSize * scale * 0.8;
  const descent =
    typeof metrics.fontBoundingBoxDescent === 'number'
      ? metrics.fontBoundingBoxDescent
      : fontSize * scale * 0.2;

  // CSS centers the font box inside the line box (half-leading).
  const baseline = y + (lineHeight * scale - (ascent + descent)) / 2 + ascent;

  const textWidth = nativeSpacing ? metrics.width : measureWithSpacing(ctx, text, spacing);
  let tx = x;
  if (cs.textAlign === 'center') tx = x + (w - textWidth) / 2;
  else if (cs.textAlign === 'right' || cs.textAlign === 'end') tx = x + w - textWidth;

  if (spacing && !nativeSpacing) {
    let cursor = tx;
    for (const ch of text) {
      ctx.fillText(ch, cursor, baseline);
      cursor += ctx.measureText(ch).width + spacing;
    }
  } else {
    ctx.fillText(text, tx, baseline);
  }
}

function measureWithSpacing(ctx, text, spacing) {
  let total = 0;
  for (const ch of text) total += ctx.measureText(ch).width + spacing;
  return total ? total - spacing : 0;
}

function directText(el) {
  let out = '';
  for (const node of el.childNodes) {
    if (node.nodeType === 3) out += node.nodeValue;
  }
  return out.replace(/\s+/g, ' ').trim();
}

function applyTextTransform(text, transform) {
  if (transform === 'uppercase') return text.toUpperCase();
  if (transform === 'lowercase') return text.toLowerCase();
  if (transform === 'capitalize') return text.replace(/\b\w/g, (c) => c.toUpperCase());
  return text;
}

function buildRoundRect(ctx, x, y, w, h, radii) {
  const max = Math.max(0, Math.min(w, h) / 2);
  const [tl, tr, br, bl] = radii.map((v) => Math.max(0, Math.min(v, max)));
  ctx.beginPath();
  ctx.moveTo(x + tl, y);
  ctx.lineTo(x + w - tr, y);
  if (tr) ctx.arcTo(x + w, y, x + w, y + tr, tr);
  else ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - br);
  if (br) ctx.arcTo(x + w, y + h, x + w - br, y + h, br);
  else ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + bl, y + h);
  if (bl) ctx.arcTo(x, y + h, x, y + h - bl, bl);
  else ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + tl);
  if (tl) ctx.arcTo(x, y, x + tl, y, tl);
  else ctx.lineTo(x, y);
  ctx.closePath();
}

const CORNER_PROPS = [
  'borderTopLeftRadius',
  'borderTopRightRadius',
  'borderBottomRightRadius',
  'borderBottomLeftRadius',
];

function resolveRadii(cs, cssW, cssH, scale) {
  return CORNER_PROPS.map((prop) => {
    const raw = String(cs[prop] || '0px').trim();
    const token = raw.split(/\s+/)[0] || '0px';
    let px = parseFloat(token) || 0;
    if (token.endsWith('%')) px = (px / 100) * Math.min(cssW, cssH);
    return px * scale;
  });
}

function parseBorder(cs) {
  const width = parseFloat(cs.borderTopWidth) || 0;
  if (!width || cs.borderTopStyle === 'none' || cs.borderTopStyle === 'hidden') return null;
  if (!hasVisibleColor(cs.borderTopColor)) return null;
  return { width, color: cs.borderTopColor };
}

function parseShadow(value) {
  if (!value || value === 'none') return null;
  for (const part of splitTopLevel(value)) {
    const text = part.trim();
    if (!text || /\binset\b/i.test(text)) continue;
    const colorMatch = /(rgba?\([^)]*\)|#[0-9a-fA-F]{3,8})/.exec(text);
    const color = colorMatch ? colorMatch[1] : 'rgba(0, 0, 0, 0.2)';
    const rest = colorMatch ? text.replace(colorMatch[0], '') : text;
    const lengths = (rest.match(/-?[\d.]+(?:px)?/g) || []).map((n) => parseFloat(n) || 0);
    if (!lengths.length) continue;
    return {
      color,
      ox: lengths[0] || 0,
      oy: lengths[1] || 0,
      blur: Math.max(0, lengths[2] || 0),
    };
  }
  return null;
}

function parseBlur(filter) {
  if (!filter || filter === 'none') return 0;
  const m = /blur\(\s*([\d.]+)px\s*\)/i.exec(filter);
  return m ? parseFloat(m[1]) || 0 : 0;
}

let canvasFilterSupport = null;
function supportsCanvasFilter(ctx) {
  if (canvasFilterSupport !== null) return canvasFilterSupport;
  if (!('filter' in ctx)) {
    canvasFilterSupport = false;
    return false;
  }
  const prev = ctx.filter;
  ctx.filter = 'blur(1px)';
  canvasFilterSupport = ctx.filter === 'blur(1px)';
  ctx.filter = prev;
  return canvasFilterSupport;
}

function drawSoftBlob(ctx, color, x, y, w, h, blurPx) {
  if (!hasVisibleColor(color)) return;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const core = Math.min(w, h) / 2;
  const outer = core + blurPx * 1.5;
  if (outer <= 0) return;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, outer);
  g.addColorStop(0, color);
  g.addColorStop(Math.min(0.999, core / outer), color);
  g.addColorStop(1, withAlpha(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, outer, 0, Math.PI * 2);
  ctx.fill();
}

function parseLinearGradient(ctx, css, x, y, w, h, scale) {
  const match = /linear-gradient\((.*)\)/i.exec(css || '');
  if (!match) return null;
  const parts = splitTopLevel(match[1])
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length < 2) return null;

  let angle = 180;
  let start = 0;
  const head = parts[0];
  const angleMatch = /^(-?[\d.]+)(deg|rad|grad|turn)$/i.exec(head);
  if (angleMatch) {
    angle = angleToDeg(angleMatch[1], angleMatch[2].toLowerCase());
    start = 1;
  } else if (/^to\s+/i.test(head)) {
    angle = sideToAngle(head);
    start = 1;
  }

  const rawStops = [];
  for (let i = start; i < parts.length; i += 1) {
    const m = /^(rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}|[a-zA-Z]+)\s*(.*)$/.exec(parts[i]);
    if (!m) continue;
    const color = m[1];
    const tokens = m[2].trim() ? m[2].trim().split(/\s+/) : [];
    if (!tokens.length) {
      rawStops.push({ color, pos: null });
      continue;
    }
    for (const token of tokens) {
      const pm = /^(-?[\d.]+)(%|px)?$/.exec(token);
      if (!pm) continue;
      rawStops.push({
        color,
        pos: { value: parseFloat(pm[1]) || 0, unit: pm[2] || 'px' },
      });
    }
  }
  if (rawStops.length < 2) return null;

  const cssW = w / scale;
  const cssH = h / scale;
  const rad = (angle * Math.PI) / 180;
  const dirX = Math.sin(rad);
  const dirY = -Math.cos(rad);
  const lineCss = Math.abs(cssW * dirX) + Math.abs(cssH * dirY);
  if (lineCss <= 0) return null;
  const lineCanvas = lineCss * scale;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const gradient = ctx.createLinearGradient(
    cx - (dirX * lineCanvas) / 2,
    cy - (dirY * lineCanvas) / 2,
    cx + (dirX * lineCanvas) / 2,
    cy + (dirY * lineCanvas) / 2,
  );

  const stops = rawStops.map((s) => ({
    color: s.color,
    offset: s.pos ? (s.pos.unit === '%' ? s.pos.value / 100 : s.pos.value / lineCss) : null,
  }));
  if (stops[0].offset == null) stops[0].offset = 0;
  if (stops[stops.length - 1].offset == null) stops[stops.length - 1].offset = 1;
  let i = 0;
  while (i < stops.length) {
    if (stops[i].offset != null) {
      i += 1;
      continue;
    }
    let j = i;
    while (j < stops.length && stops[j].offset == null) j += 1;
    const before = stops[i - 1].offset;
    const after = stops[j].offset;
    const count = j - i + 1;
    for (let k = i; k < j; k += 1) {
      stops[k].offset = before + ((after - before) * (k - i + 1)) / count;
    }
    i = j;
  }
  let last = 0;
  for (const stop of stops) {
    const offset = Math.max(0, Math.min(1, Math.max(last, stop.offset)));
    last = offset;
    gradient.addColorStop(offset, stop.color);
  }
  return gradient;
}

function angleToDeg(value, unit) {
  const num = parseFloat(value) || 0;
  if (unit === 'rad') return (num * 180) / Math.PI;
  if (unit === 'grad') return num * 0.9;
  if (unit === 'turn') return num * 360;
  return num;
}

function sideToAngle(head) {
  const side = head.replace(/^to\s+/i, '').trim().toLowerCase().split(/\s+/).sort().join(' ');
  switch (side) {
    case 'top':
      return 0;
    case 'right':
      return 90;
    case 'bottom':
      return 180;
    case 'left':
      return 270;
    case 'right top':
      return 45;
    case 'bottom right':
      return 135;
    case 'bottom left':
      return 225;
    case 'left top':
      return 315;
    default:
      return 180;
  }
}

function firstGradientColor(css) {
  const m = /(rgba?\([^)]*\)|#[0-9a-fA-F]{3,8})/.exec(css || '');
  return m ? m[1] : '';
}

function splitTopLevel(text) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
    else if (ch === ',' && depth === 0) {
      out.push(text.slice(start, i));
      start = i + 1;
    }
  }
  out.push(text.slice(start));
  return out;
}

function hasVisibleColor(color) {
  if (!color) return false;
  const c = String(color).replace(/\s+/g, '').toLowerCase();
  if (c === 'transparent' || c === 'none') return false;
  const m = /^rgba\(([^)]+)\)$/.exec(c);
  if (m) {
    const parts = m[1].split(',');
    const alpha = parts.length === 4 ? parseFloat(parts[3]) : 1;
    return alpha > 0;
  }
  return true;
}

function withAlpha(color, alpha) {
  const raw = String(color || '').trim().toLowerCase();
  const m = /^rgba?\(([^)]+)\)$/.exec(raw);
  if (m) {
    const p = m[1].split(',').map((v) => parseFloat(v));
    if (p.length >= 3) return `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${alpha})`;
  }
  if (/^#[0-9a-f]{6}$/.test(raw)) {
    const r = parseInt(raw.slice(1, 3), 16);
    const g = parseInt(raw.slice(3, 5), 16);
    const b = parseInt(raw.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `rgba(0, 0, 0, ${alpha})`;
}
