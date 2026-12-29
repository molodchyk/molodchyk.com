// Static site generator for pages with shared copy and store links.
// In check mode no files change. Run the explicit write command after editing.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { root, readText } from '../validation/lib.mjs';
import { soundcheckPage } from './soundcheck.mjs';
import { freshgridPage } from './freshgrid.mjs';
import { directoryPage, guideAssets, products, updateGuide } from './catalog.mjs';
import { directory, paths, route } from './paths.mjs';
import { portfolio, styles } from './pages.mjs';
import { langKeys, origin } from './shared.mjs';
import { recoveryPage } from './recovery.mjs';

const write = process.argv.includes('--write');
const outputs = new Map();
const add = (file, content) => {
  assert.ok(!outputs.has(file), 'Repeated path ' + file);
  assert.doesNotMatch(content, /(?:\bundefined\b|\[object Object\]|@[{])/);
  outputs.set(file, content.replace(/\r\n/g, '\n').trimEnd() + '\n');
};
const primary = [];
for (const lang of langKeys) {
  for (const page of Object.keys(paths)) {
    const url = route(page, lang);
    primary.push(url);
    add(url.slice(1) + 'index.html', portfolio(page, lang).replace(/^ +\n/gm, ''));
  }
  const base = directory(lang).slice(1);
  add(base + 'index.html', directoryPage(lang));
  primary.push(directory(lang) + 'soundcheck/');
  add(base + 'soundcheck/index.html', soundcheckPage(lang, guideAssets));
  primary.push(directory(lang) + 'freshgrid/');
  add(base + 'freshgrid/index.html', freshgridPage(lang));
  for (const [key, {guide}] of Object.entries(products)) {
    if (!guide) continue;
    const file = base + guide + 'index.html';
    const original = readText(file);
    const revised = updateGuide(original, lang, key);
    const article = html => html.slice(html.indexOf('<main'), html.indexOf('<aside'));
    assert.equal(article(original), article(revised), 'Preserve guide content in ' + file);
    assert.equal(revised, updateGuide(revised, lang, key), 'Unstable guide update for ' + file);
    add(file, revised);
  }
}
add('404.html', recoveryPage());
add('styles.css', styles.map(item => `@import url("/${item}");`).join('\n'));
const sitemap = readText('sitemap.xml');
const others = [...sitemap.matchAll(/<loc>https:\/\/molodchyk\.com(\/[^<]*)<\/loc>/g)]
  .map(match => match[1]).filter(item => !primary.includes(item));
assert.ok(others.includes('/mail-archive/') && others.includes('/extensions/'));
add('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...primary, ...others].map(item => `  <url><loc>${origin}${item}</loc></url>`).join('\n')}
</urlset>`);

const changed = [];
for (const [file, next] of outputs) {
  const target = path.join(root, file);
  if (fs.existsSync(target) && readText(file).replace(/\r\n/g, '\n') === next) continue;
  changed.push(file);
  if (!write) continue;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  assert.equal(fs.realpathSync(path.dirname(target)), path.dirname(target));
  if (fs.existsSync(target)) assert.ok(fs.lstatSync(target).isFile());
  fs.writeFileSync(target, next);
  assert.equal(readText(file), next);
}
if (!write) assert.deepEqual(changed, [], 'Stale generated pages. Review and run npm run render.');
console.log('Verified ' + primary.length + ' audience pages in ' + langKeys.length +
  ' languages and ' + Object.keys(products).length + ' products. ' + changed.length + ' files updated.');
