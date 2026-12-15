import assert from 'node:assert/strict';
import path from 'node:path';
import { isLocalReference, readText } from './lib.mjs';
import { publicFiles } from '../deployment/files.mjs';

// Static requests must never depend on metered code or service bindings.
// Review new configuration keys before enabling a new Cloudflare capability.
const config = JSON.parse(readText('wrangler.jsonc'));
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
  not_found_handling: 'none'
});

const files = publicFiles();
const pages = [...readText('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname.slice(1) + 'index.html');
for (const section of ['motionblock', 'youtube-mix-blocker', 'extensions']) {
  pages.push(section + '/uninstall/index.html');
}
for (const name of [...pages, '_headers', 'site.js', 'styles.css', 'robots.txt', 'sitemap.xml']) {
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
