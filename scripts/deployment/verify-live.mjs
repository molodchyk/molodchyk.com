import { routeHeaders } from './route-headers.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { publicFiles } from './files.mjs';
import { readText, root } from '../validation/lib.mjs';

const origin = 'https://molodchyk.com';
const revision = process.env.GITHUB_SHA?.slice(0, 12);
const files = [...publicFiles().keys()].filter(file => !['index.html', '404.html', '_headers'].includes(file));
const rules = readText('scripts/deployment/_headers');
const types = {
  '.html': 'html', '.css': 'css', '.js': 'javascript', '.txt': 'plain', '.xml': 'xml',
  '.woff2': 'woff2', '.png': 'png', '.svg': 'svg', '.jpg': 'jpeg', '.jpeg': 'jpeg', '.webp': 'webp'
};
// Identify intentional release traffic without adding tracking to visitor requests.
const agent = 'MolodchykReleaseCheck/' + (revision || 'local') + ' (+https://github.com/molodchyk/molodchyk.com/actions)';
const counts = new Map();
const read = url => {
  const host = new URL(url).hostname;
  counts.set(host, (counts.get(host) || 0) + 1);
  return fetch(url, {
    redirect: 'manual', headers: { 'User-Agent': agent }, signal: AbortSignal.timeout(12000)
  });
};
const normalized = text => text.replace(/\r\n/g, '\n');

async function checkFile(file) {
  const route = '/' + file.replace(/(^|\/)index\.html$/, '$1');
  const response = await read(origin + route);
  assert.equal(response.status, 200, route + ' status');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff', route + ' headers');
  const extension = path.extname(file);
  assert.ok(response.headers.get('content-type')?.includes(types[extension]), route + ' MIME type');
  if (extension === '.html') {
    for (const [field, value] of Object.entries(routeHeaders(rules, route))) {
      assert.equal(response.headers.get(field), value, route + ' ' + field);
    }
  }
  if (route === '/') {
    if (revision) assert.equal(response.headers.get('x-site-revision'), revision, 'Waiting for the deployed commit');
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
  }
  if (!['.html', '.css', '.js', '.xml', '.txt', '.svg'].includes(extension)) {
    const body = Buffer.from(await response.arrayBuffer());
    assert.ok(body.equals(fs.readFileSync(path.join(root, 'dist', file))), 'Unexpected bytes at ' + route);
    return;
  }
  const content = normalized(await response.text());
  const expected = normalized(readText('dist/' + file));
  // Cloudflare can prepend crawler policies to robots.txt on a proxied domain.
  if (file === 'robots.txt' && content !== expected) {
    assert.match(content, /# BEGIN Cloudflare Managed content/i);
    assert.ok(content.endsWith(expected) && content.includes('search=yes'), 'Check the managed crawler policy');
  } else {
    assert.ok(content === expected, 'Unexpected live content at ' + route);
  }
}

async function checkRedirects() {
  const feedback = '/motionblock/uninstall/?source=chrome&lang=vi&version=1.0.1';
  for (const host of ['http://molodchyk.com', 'https://www.molodchyk.com', 'http://www.molodchyk.com']) {
    const response = await read(host + feedback);
    assert.equal(response.status, 301, host);
    assert.equal(response.headers.get('location'), origin + feedback, 'Keep the feedback link intact');
    await response.body?.cancel();
  }
  const missing = await read(origin + '/missing-molodchyk-page-check/');
  assert.equal(missing.status, 404, 'Unpublished paths must return 404');
  assert.ok(normalized(await missing.text()) === normalized(readText('dist/404.html')), 'Unexpected recovery page');
}

// Allow limited propagation time. Only public GETs are made, never form submissions.
for (let attempt = 1; ; attempt++) {
  try {
    await checkFile('index.html');
    for (let offset = 0; offset < files.length; offset += 4) {
      await Promise.all(files.slice(offset, offset + 4).map(checkFile));
    }
    await checkRedirects();
    console.log('Verified ' + (files.length + 2) + ' release files including the recovery page, and three redirects.');
    break;
  } catch (error) {
    if (attempt === 5 || !revision) throw error;
    console.warn(error.message);
    await delay(5000 * attempt);
  } finally {
    console.log('Release check GETs so far for ' + (revision || 'local'), Object.fromEntries(counts));
  }
}
