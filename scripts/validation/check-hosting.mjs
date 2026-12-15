import assert from 'node:assert/strict';
import path from 'node:path';
import { isLocalReference, readText } from './lib.mjs';
import { publicFiles } from '../deployment/files.mjs';

// Static requests must never depend on metered code or service bindings.
// Review new configuration keys before enabling a new Cloudflare capability.
const config = JSON.parse(readText('wrangler.jsonc'));
const tools = JSON.parse(readText('scripts/deployment/tools/package-lock.json'));
const pinned = JSON.parse(readText('scripts/deployment/tools/package.json')).dependencies.wrangler;
assert.match(pinned, /^\d+\.\d+\.\d+$/);
assert.equal(tools.packages['node_modules/wrangler'].version, pinned);
for (const [name, dependency] of Object.entries(tools.packages)) {
  if (!name) continue;
  assert.equal(new URL(dependency.resolved).origin, 'https://registry.npmjs.org', name);
  assert.ok(dependency.integrity?.startsWith('sha512-'), 'Check dependency integrity for ' + name);
}
const allowed = new Set(['name', 'compatibility_date', 'assets', 'build', 'workers_dev', 'preview_urls']);
for (const key of Object.keys(config)) {
  assert.ok(allowed.has(key), 'Review hosting cost and routing before adding ' + key);
}
assert.equal(config.name, 'molodchyk-com');
assert.equal(config.workers_dev, false);
assert.equal(config.preview_urls, false);
assert.equal(config.build.command, 'npm run build');
assert.deepEqual(config.assets, {
  directory: './dist',
  html_handling: 'auto-trailing-slash',
  not_found_handling: '404-page'
});

const files = publicFiles();
// Expose the six stylesheets to the HTML preload scanner. Keep the legacy entry in sync.
const legacyStyles = [...readText('styles.css').matchAll(/@import url\("([^"]+)"\)/g)].map(m => m[1]);
const homeStyles = [...readText('index.html').matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(homeStyles, legacyStyles, 'Keep homepage stylesheet order and versions consistent');
const pages = [...readText('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname.slice(1) + 'index.html');
for (const section of ['motionblock', 'youtube-mix-blocker', 'extensions']) {
  pages.push(section + '/uninstall/index.html');
}
for (const name of [...pages, '404.html', '_headers', 'site.js', 'styles.css', 'robots.txt', 'sitemap.xml']) {
  assert.ok(files.has(name), 'Missing from Cloudflare deployment: ' + name);
}

// Source existence alone does not guarantee that a file is in the published bundle.
for (const [file, source] of files) {
  if (!/\.(?:html|css|js)$/.test(file)) continue;
  const contents = readText(source);
  const references = file.endsWith('.html') ? /\b(?:src|href)=["']([^"']+)["']/gi
    : file.endsWith('.css') ? /(?:url\(\s*|@import\s+(?:url\(\s*)?)["']?([^"')\s]+)/gi
    : /(?:from\s+|import\s*\(?\s*|new URL\(\s*)["'](\.[^"']+)["']/g;
  for (const [, ref] of contents.matchAll(references)) {
    if (!isLocalReference(ref)) continue;
    const url = new URL(ref, 'https://molodchyk.com/' + file);
    if (url.origin !== 'https://molodchyk.com') continue;
    const target = url.pathname.endsWith('/') ? path.posix.join(url.pathname, 'index.html') : url.pathname;
    assert.ok(files.has(target.slice(1)), file + ' references unpackaged file: ' + ref);
  }
}
console.log('Checked static hosting configuration and ' + pages.length + ' public pages.');
