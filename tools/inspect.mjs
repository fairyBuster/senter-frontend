import fs from 'fs';
import path from 'path';

const ROOT = 'f:/SNTR/figma-export';
const dirs = fs.readdirSync(ROOT, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const pages = dirs.filter(d => fs.existsSync(path.join(ROOT, d, 'index.html')));
const pakets = dirs.filter(d => !pages.includes(d));

const report = {
  pages: pages.length,
  pakets,
  globalCssVariants: new Map(),
  tags: {},
  attrs: {},
  cssFeatures: { media: 0, keyframes: 0, fontface: 0, root: 0, urlInCss: [], styleInBody: [] },
  bodyScripts: [],
  onclicks: [],
  inlineStylesCount: 0,
  styleTagsInBody: [],
  sectionsNoId: [],
  imgRefsMissing: [],
  cssUrlFiles: new Set(),
  sampleNames: [],
};

for (const d of pages) {
  const dir = path.join(ROOT, d);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const gcss = fs.existsSync(path.join(dir, 'global.css')) ? fs.readFileSync(path.join(dir, 'global.css'), 'utf8') : '';
  const norm = gcss.replace(/\r\n/g, '\n').trim();
  report.globalCssVariants.set(norm, (report.globalCssVariants.get(norm) || 0) + 1);

  // body
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const body = bodyMatch ? bodyMatch[1] : '';
  if (/<script/i.test(body)) report.bodyScripts.push(d);
  if (/<style/i.test(body)) report.styleTagsInBody.push(d);
  if (/\son\w+\s*=\s*["']/i.test(body)) report.onclicks.push(d);
  const tags = body.match(/<([a-zA-Z][a-zA-Z0-9-]*)/g) || [];
  for (const t of tags) { const n = t.slice(1).toLowerCase(); report.tags[n] = (report.tags[n] || 0) + 1; }
  report.inlineStylesCount += (body.match(/\sstyle\s*=\s*"/g) || []).length;

  // styles
  const styles = html.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || [];
  for (const s of styles) {
    const inner = s.replace(/^<style[^>]*>/i, '').replace(/<\/style>$/i, '');
    if (/@media/.test(inner)) report.cssFeatures.media++;
    if (/@keyframes/.test(inner)) report.cssFeatures.keyframes++;
    if (/@font-face/.test(inner)) report.cssFeatures.fontface++;
    if (/:root/.test(inner)) report.cssFeatures.root++;
    for (const m of inner.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
      report.cssFeatures.urlInCss.push(d + ' :: ' + m[1]);
      report.cssUrlFiles.add(m[1]);
    }
  }
  // sections without id
  for (const m of body.matchAll(/<section([^>]*)>/g)) {
    if (!/id=/.test(m[1])) report.sectionsNoId.push(d);
  }
  // image refs exist?
  for (const m of body.matchAll(/(?:src|href)="images\/([^"]+)"/g)) {
    const p = path.join(dir, 'images', m[1]);
    if (!fs.existsSync(p)) report.imgRefsMissing.push(d + ' -> ' + m[1]);
  }
}

// image file name collisions across pages
const imgMap = new Map(); // filename -> set of hashes
for (const d of pages) {
  const idir = path.join(ROOT, d, 'images');
  if (!fs.existsSync(idir)) continue;
  for (const f of fs.readdirSync(idir)) {
    const buf = fs.readFileSync(path.join(idir, f));
    const h = buf.length + ':' + buf.subarray(0, 2000).toString('base64').slice(0, 60);
    if (!imgMap.has(f)) imgMap.set(f, new Map());
    imgMap.get(f).set(h, d);
  }
}
let totalFiles = 0, dupSame = 0, collisionDiff = [];
for (const [f, m] of imgMap) {
  totalFiles++;
  if (m.size > 1) collisionDiff.push(f + ' in ' + [...m.values()].join(','));
  else dupSame++;
}
console.log('PAGES', report.pages);
console.log('TAGS', JSON.stringify(report.tags));
console.log('INLINE STYLES count', report.inlineStylesCount);
console.log('GLOBAL CSS VARIANTS', report.globalCssVariants.size);
for (const [css, n] of report.globalCssVariants) console.log('---- variant used by', n, 'pages, length', css.length);
console.log('CSS FEATURES', JSON.stringify({ media: report.cssFeatures.media, keyframes: report.cssFeatures.keyframes, fontface: report.cssFeatures.fontface, root: report.cssFeatures.root }));
console.log('CSS URLS', report.cssFeatures.urlInCss.length, [...new Set(report.cssFeatures.urlInCss)].slice(0, 10));
console.log('BODY SCRIPTS', report.bodyScripts);
console.log('STYLE TAGS IN BODY', report.styleTagsInBody);
console.log('ONCLICK PAGES', report.onclicks);
console.log('SECTIONS NO ID', [...new Set(report.sectionsNoId)]);
console.log('MISSING IMG REFS', report.imgRefsMissing);
console.log('UNIQUE IMG FILES', totalFiles, 'single-source:', dupSame);
console.log('IMG NAME COLLISIONS WITH DIFFERENT CONTENT:', collisionDiff.length, collisionDiff.slice(0, 20));
