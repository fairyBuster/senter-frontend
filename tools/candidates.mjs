// Lists non-native "interactive-looking" divs/spans per page (candidates for click rules)
import fs from 'fs';
import path from 'path';

const dir = 'f:/SNTR/src/pages';
const hint = /\b(btn|card|item|tab|link|action|option|toggle|radio|checkbox|dropdown|pill|search|share|theme|step|click|copy|code-box|history|day|date|calendar|bell|clock|alert|badge|nav-btn|grid-item|title|header|avatar|icon-|btn-|menu-|list-)/;
const skipPages = new Set(process.argv.slice(2));

let out = '';
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.jsx')) continue;
  const slug = f.replace('.jsx', '');
  if (skipPages.size && !skipPages.has(slug)) continue;
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const lines = src.split('\n');
  const res = [];
  lines.forEach((line, i) => {
    const m = line.match(/<(div|span|li|h\d|p|section|article|figure)\b[^>]*className="([^"]+)"/);
    if (!m) return;
    const cls = m[2];
    if (!hint.test(cls)) return;
    // skip pure decorative/structural
    if (/\b(container|wrapper|grid|row|col|flex|section|header-title|inner|content|body|text-|title-|card-content|card-title|card-subtitle|card-icon|card-bg|bg-)/.test(cls) && !/\b(menu-card|list-card|list-item|action-btn|tab-item|nav-item|card-btn|theme-btn|share-btn|share-item|grid-item|category-card|job-card|job-link|link-card|link-text|list-item|time-btn|pill|radio-btn|toggle|checkbox|dropdown|option-btn|card-item|history-link|newsletter-btn|btn-)/.test(cls)) return;
    const next = (lines[i + 1] || '').trim().slice(0, 70);
    res.push(`  L${i + 1} <${m[1]} .${cls.replace(/\s+/g, '.')}> ${next}`);
  });
  if (res.length) out += `\n== ${slug}\n` + [...new Set(res)].join('\n') + '\n';
}
fs.writeFileSync('f:/SNTR/tools/candidates.txt', out);
console.log(out.split('\n').length, 'lines');
