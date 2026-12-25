const fs = require('fs');
const s = fs.readFileSync('f:/SNTR/figma-export/ikon-3d-kaca-riwayat-paket/contoh-jadi.html', 'utf8');
const r = s.replace(/data:[^"')]+/g, 'DATA');
fs.writeFileSync('f:/SNTR/tools/ikon3d_stripped.txt', r);
console.log('len', r.length);
