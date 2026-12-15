import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { publicFiles } from './files.mjs';
import { readText } from '../validation/lib.mjs';

const origin = 'https://molodchyk.com';
const revision = process.env.GITHUB_SHA?.slice(0, 12);
const files = [...publicFiles().keys()].filter(file => file.endsWith('/index.html') ||
  ['index.html', 'robots.txt', 'sitemap.xml', 'site.js', 'styles.css'].includes(file));
const read = url => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(12000) });
const normalized = text => text.replace(/\r\n/g, '\n');

async function checkFile(file) {
  const route = '/' + file.replace(/(^|\/)index\.html$/, '$1');
  const response = await read(origin + route);
  assert.equal(response.status, 200, route + ' status');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff', route + ' headers');
  if (route === '/') {
    if (revision) assert.equal(response.headers.get('x-site-revision'), revision, 'Waiting for the deployed commit');
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
    assert.match(response.headers.get('content-security-policy') || '', /frame-ancestors 'none'/);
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
  await missing.body?.cancel();
}

// Allow limited propagation time. Only public GETs are made, never form submissions.
for (let attempt = 1; ; attempt++) {
  try {
    await checkFile('index.html');
    for (const file of files) if (file !== 'index.html') await checkFile(file);
    await checkRedirects();
    console.log('Verified ' + files.length + ' production files, three redirects and a missing path.');
    break;
  } catch (error) {
    if (attempt === 5 || !revision) throw error;
    console.warn(error.message);
    await delay(5000 * attempt);
  }
}
