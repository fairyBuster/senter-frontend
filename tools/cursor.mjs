// Extracts selectors with cursor:pointer from generated page/overlay CSS
import fs from 'fs';
import path from 'path';

function scan(dir, label) {
  let out = '';
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.css')) continue;
    const css = fs.readFileSync(path.join(dir, f), 'utf8');
    const sels = [];
    for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const body = m[2];
      if (/cursor\s*:\s*pointer/i.test(body)) {
        const sel = m[1].replace(/\/\*[\s\S]*?\*\//g, '').trim().replace(/\s+/g, ' ');
        if (sel.length < 200) sels.push(sel);
      }
    }
    const uniq = [...new Set(sels)];
    if (uniq.length) out += `\n== ${label} ${f.replace('.css', '')} (${uniq.length})\n` + uniq.map(s => '  ' + s).join('\n') + '\n';
  }
  return out;
}
let out = scan('f:/SNTR/src/styles/pages', 'PAGE') + '\n##### OVERLAYS #####\n' + scan('f:/SNTR/src/styles/overlays', 'OVERLAY');
fs.writeFileSync('f:/SNTR/tools/cursor.txt', out);
console.log('lines', out.split('\n').length);
