// Compact JSX outline (tags + className + text) for given page slugs
import fs from 'fs';
import path from 'path';

const dir = 'f:/SNTR/src/pages';
const slugs = process.argv.slice(2);
let out = '';
for (const slug of slugs) {
  const comp = slug.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join('') + 'Page';
  const file = path.join(dir, comp + '.jsx');
  if (!fs.existsSync(file)) { out += `\n## ${slug} MISSING ${file}\n`; continue; }
  const src = fs.readFileSync(file, 'utf8');
  const lines = src.split('\n');
  let start = lines.findIndex(l => l.trim().startsWith('<div className="page ')) + 1;
  let end = lines.length - 1;
  const res = [];
  for (let i = start; i < end; i++) {
    let l = lines[i].trim();
    if (/id="section-footer"|<footer\b|id="section-bottom-nav"|id="bottom-nav"|className="site-footer"/.test(l)) break;
    if (!l.startsWith('<')) continue;
    if (/^<img\b/.test(l) && !/alt="/.test(l)) continue;
    if (/^<(path|svg|defs|g|circle|rect|line|polyline|polygon)\b/.test(l)) continue;
    // strip attributes except className, href, type, placeholder, aria-label, alt, src (short)
    l = l.replace(/\s+src="([^"]*)"/g, (m, s) => ' src=' + s.slice(-14));
    l = l.replace(/\s+style=\{\{[^}]*\}\}/g, '');
    l = l.replace(/\s+alt="([^"]{40,})"/g, '');
    l = l.replace(/\s+data-[\w-]+="[^"]*"/g, '');
    res.push(l.slice(0, 190));
  }
  // collapse consecutive duplicate lines
  const dedup = res.filter((v, i) => v !== res[i - 1]);
  out += `\n## ${slug}\n` + dedup.join('\n') + '\n';
}
fs.writeFileSync('f:/SNTR/tools/outline.txt', out);
console.log('lines', out.split('\n').length);
