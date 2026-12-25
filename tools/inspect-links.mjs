import fs from 'fs';
const inv = JSON.parse(fs.readFileSync('f:/SNTR/tools/inventory.json', 'utf8'));
const map = new Map();
for (const [slug, info] of Object.entries(inv.pages)) {
  for (const e of info.elements) {
    if (e.tag !== 'a') continue;
    const key = e.text;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(`${slug}${e.href ? ' [' + e.href + ']' : ''}${e.cls ? ' .' + e.cls.replace(/\s+/g, '.') : ''}`);
  }
}
const out = [];
for (const [text, where] of [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  out.push(`"${text}" (${where.length}) -> ${where.join(' | ')}`);
}
fs.writeFileSync('f:/SNTR/tools/links-by-text.txt', out.join('\n'));
console.log('texts', map.size);
