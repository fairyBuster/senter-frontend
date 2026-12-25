// Prints compact per-page clickable summary for designing flow rules.
import fs from 'fs';

const inv = JSON.parse(fs.readFileSync('f:/SNTR/tools/inventory.json', 'utf8'));
const norm = s => (s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const footer = ['tentang kami', 'tim pengajar', 'karier', 'berita', 'materi edukasi', 'akun demo', 'webinar', 'kamus istilah',
  'pusat bantuan', 'faq', 'hubungi kami', 'laporkan masalah', 'kebijakan privasi', 'syarat & ketentuan', 'disclaimer',
  'kebijakan konten', 'kebijakan cookie', 'peta situs', 'beranda', 'pasar', 'komoditas saya', 'review', 'profil'];

let out = '';
for (const [slug, info] of Object.entries(inv.pages)) {
  const els = info.elements.filter(e => !(e.kind === 'link' && footer.includes(norm(e.text))));
  const flds = info.elements.filter(e => e.kind === 'field');
  const lines = [];
  const seen = new Set();
  for (const e of els) {
    if (e.kind === 'field') continue;
    let l = `  [${e.kind}/${e.tag}]`;
    if (e.cls) l += ' .' + e.cls.replace(/\s+/g, '.');
    if (e.id) l += ' #' + e.id;
    if (e.type) l += ' type=' + e.type;
    if (e.href) l += ' href=' + e.href;
    if (e.text) l += ` "${e.text}"`;
    if (seen.has(l)) continue;
    seen.add(l);
    lines.push(l);
  }
  if (flds.length) lines.push('  FIELDS: ' + flds.map(f => (f.type || f.tag) + (f.placeholder ? `"${f.placeholder}"` : '')).join(', '));
  out += `\n== ${slug} (${info.path})\n` + lines.join('\n') + '\n';
}
out += '\n\n########## OVERLAYS ##########\n';
for (const [id, info] of Object.entries(inv.overlays)) {
  const lines = info.elements.map(e => {
    let l = `  [${e.kind}/${e.tag}]`;
    if (e.cls) l += ' .' + e.cls.replace(/\s+/g, '.');
    if (e.href) l += ' href=' + e.href;
    if (e.text) l += ` "${e.text}"`;
    return l;
  });
  out += `\n== OVERLAY ${id} (${info.dir})\n` + lines.join('\n') + '\n';
}
fs.writeFileSync('f:/SNTR/tools/summary.txt', out);
console.log('lines', out.split('\n').length);
