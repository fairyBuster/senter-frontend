import fs from 'fs';
const inv = JSON.parse(fs.readFileSync('f:/SNTR/tools/inventory.json', 'utf8'));

function norm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }

// Rules to test against every page as a sanity check for collisions / coverage.
// Importing flows.js here would be circular with checks later; here just dump table.
const target = process.argv[2] ? process.argv[2].split(',') : null;

const lines = [];
for (const [slug, info] of Object.entries(inv.pages)) {
  if (target && !target.includes(slug)) continue;
  lines.push(`\n=== ${slug} (${info.path}) ===`);
  for (const e of info.elements) {
    if (['field', 'link'].includes(e.kind)) continue;
    const cls = e.cls ? '.' + e.cls.replace(/\s+/g, '.') : '';
    const txt = norm(e.text).slice(0, 50);
    lines.push(`[${e.kind}/${e.tag}]${cls}${e.id ? ' #' + e.id : ''}${e.href ? ' href=' + e.href : ''} "${txt}"`);
  }
}
fs.writeFileSync('f:/SNTR/tools/clickables.txt', lines.join('\n'));
console.log('lines', lines.length);
