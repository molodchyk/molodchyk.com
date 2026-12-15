import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { readText, root, walkFiles } from './lib.mjs';

const origin = 'https://molodchyk.com';
const urlList = [...readText('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const sitemap = new Set(urlList);
const directory = readText('extensions/index.html');
const workflow = readText('.github/workflows/pages.yml');
const documents = new Map();
const languages = ['en', 'de', 'uk', 'vi'];
const directoryFor = language => language === 'en' ? '/extensions/' : '/extensions/' + language + '/';
const externalLinks = html => Array.from(html.matchAll(/<a\b[^>]*\bhref="(https:[^"]+)"/g), ([, address]) => {
  const url = new URL(address.replaceAll('&amp;', '&'));
  if (url.hostname === 'support.google.com') url.searchParams.delete('hl');
  return url.href;
}).sort();

assert.equal(sitemap.size, urlList.length, 'Duplicate URL in sitemap');
assert.ok(readText('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
for (const item of ['sitemap.xml', 'robots.txt', 'extensions', '404.html']) {
  assert.ok(workflow.split('\n').some(line => line.includes('cp ') && line.split(/\s+/).includes(item)),
    'Deployment is missing ' + item);
}
for (const address of sitemap) {
  const page = new URL(address);
  assert.equal(page.origin, origin);
  assert.ok(page.pathname.endsWith('/'), 'Use the canonical directory URL for ' + address);
  assert.equal(page.search + page.hash, '');
  assert.ok(!page.pathname.includes('/uninstall/'));
  const file = path.join(root, page.pathname, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(html.includes('rel="canonical" href="' + address + '"'), 'Canonical mismatch on ' + address);
  documents.set(page.pathname, html);
}
for (const file of walkFiles(path.join(root, 'extensions'))) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  if (!relative.endsWith('/index.html') || relative.includes('/uninstall/')) continue;
  const route = '/' + relative.slice(0, -'index.html'.length);
  assert.ok(documents.has(route), 'Guide missing from sitemap ' + route);
  const html = documents.get(route);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Expected one title on ' + route);
  for (const [, reference] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const link = new URL(reference.replaceAll('&amp;', '&'), origin + route);
    if (link.origin !== origin) {
      assert.equal(link.protocol, 'https:', route + ' has an insecure external link');
      continue;
    }
    const file = path.join(root, link.pathname, link.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(fs.existsSync(file), 'Missing link on ' + route + ' to ' + reference);
    if (link.hash) assert.ok(readText(path.relative(root, file)).includes('id="' + link.hash.slice(1) + '"'));
  }
  const language = html.match(/<html lang="([^"]+)"/)?.[1];
  assert.ok(languages.includes(language), 'Unknown language on ' + route);
  const base = directoryFor(language);
  assert.ok(route.startsWith(base), 'Language and path disagree on ' + route);
  const topic = route.slice(base.length);
  const english = documents.get(directoryFor('en') + topic);
  assert.ok(english, 'Missing English original for ' + route);
  assert.deepEqual(externalLinks(html), externalLinks(english), 'Store, source or support link mismatch on ' + route);
  assert.ok(html.includes('property="og:url" content="' + origin + route + '"'));
  assert.equal((html.match(/aria-current="page"/g) || []).length, 1, 'Current language on ' + route);
  if (topic) {
    assert.ok(documents.get(base).includes('<a href="' + topic + '"'), 'Missing directory entry for ' + route);
  }
  for (const alternate of languages) {
    const target = directoryFor(alternate) + topic;
    assert.ok(documents.has(target), 'Missing translation ' + target);
    assert.ok(html.includes('rel="alternate" hreflang="' + alternate + '" href="' + origin + target + '"'),
      'Incorrect alternate from ' + route + ' to ' + target);
    const current = alternate === language ? ' aria-current="page"' : '';
    assert.ok(html.includes('<a href="' + target + '" lang="' + alternate + '" hreflang="' + alternate + '"' + current + '>'),
      'Check language switch from ' + route + ' to ' + target);
  }
}
assert.ok(documents.get('/').includes('href="extensions/"'), 'Link to the directory from the homepage');
const stores = [...directory.matchAll(/href="https:\/\/(?:chromewebstore\.google\.com\/detail\/|addons\.mozilla\.org\/firefox\/addon\/)([^"]+)"/g)];
assert.ok(stores.length > 0);
console.log('Verified ' + sitemap.size + ' canonical pages, guide language links and ' + stores.length + ' store links per directory.');
