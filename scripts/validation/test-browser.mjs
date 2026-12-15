// Use a clean browser with only local release files. Never send a real email or feedback request.
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { root, readText } from './lib.mjs';
import { publicFiles } from '../deployment/files.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PW_MODULE || 'playwright-core');
const files = publicFiles();
const origin = 'https://molodchyk.com';
const csp = readText('dist/_headers').match(/Content-Security-Policy: (.+)/)[1];
const products = [
  ['motionblock', 'mdaryvjp', 'chrome'],
  ['youtube-mix-blocker', 'xykqwgqe', 'firefox'],
  ['browsevault', 'meakjnaz'], ['defense-against-distractions', 'xoewaren'],
  ['disable-audio-on-lock', 'mgaywdan'], ['discord-gif-blocker', 'mvkrplkv'],
  ['discord-image-blocker', 'mwlbeyla'], ['discord-search-blocker', 'mrpkzjpj'],
  ['element-evidence', 'xbgyrwgb'], ['forvo-helper', 'mnpvawpy'],
  ['lockscreen-audio-guard', 'xjyrblyq'], ['new-tab-custom-url', 'mdeznbeq'],
  ['research-replay', 'maejwvow'], ['saythis', 'xqpbznqk'], ['storepilot', 'xyejgowk']
];
const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || undefined });
const issues = [];
const posts = [];
let requestedGroups = [];
let simulateMissingTranslation = false;
let holdGroup;
let githubRequests = 0;

async function intercept(route) {
  const request = route.request();
  const url = new URL(request.url());
  if (request.method() === 'POST' && url.origin === 'https://formspree.io') {
    posts.push({ endpoint: url.href, fields: Object.fromEntries(new URLSearchParams(request.postData())) });
    return route.fulfill({ contentType: 'text/html', body: '<p>Intercepted</p>' });
  }
  if (request.method() !== 'GET' || url.origin !== origin) {
    if (url.origin === 'https://api.github.com' && request.method() === 'GET') {
      githubRequests++;
      const sample = { name: 'YouTubeMixBlocker', private: false, fork: false, archived: false, pushed_at: '2026-01-01T10:00:00Z' };
      return route.fulfill({ json: [sample, { ...sample, private: true, name: 'Excluded' }] });
    }
    issues.push('Unexpected request to ' + url.origin);
    return route.abort();
  }
  const file = url.pathname.substring(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
  if (!files.has(file)) {
    if (url.pathname === '/missing/') return route.fulfill({
      status: 404, path: path.join(root, 'dist/404.html'), headers: { 'Content-Security-Policy': csp }
    });
    issues.push('Missing file ' + file);
    return route.abort();
  }
  if (/\/copy\/group-\d+\.js$/.test(file)) {
    requestedGroups.push(file);
    if (simulateMissingTranslation) return route.abort();
    if (holdGroup) await holdGroup;
  }
  return route.fulfill({ path: path.join(root, 'dist', file), headers: { 'Content-Security-Policy': csp } });
}

try {
  const context = await browser.newContext({
    serviceWorkers: 'block', locale: 'en-US', reducedMotion: 'reduce', viewport: { width: 390, height: 844 }
  });
  await context.route('**/*', intercept);
  const page = await context.newPage();
  page.setDefaultTimeout(7500);
  page.on('pageerror', error => issues.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource:')) issues.push(message.text());
  });
  await page.addInitScript(() => {
    window.policyErrors = [];
    document.addEventListener('securitypolicyviolation', event => window.policyErrors.push(event.violatedDirective));
    Object.defineProperty(navigator, 'clipboard', { value: {
      writeText: async address => {
        if (window.denyClipboard) throw new Error('Permission denied');
        window.copiedAddress = address;
      }
    } });
  });
  async function checkLayout(label) {
    await page.evaluate(() => document.fonts.ready);
    assert.deepEqual(await page.evaluate(() => window.policyErrors), [], label + ' CSP');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), label + ' overflow');
  }
  async function visit(url) {
    requestedGroups = [];
    await page.goto(origin + url, { waitUntil: 'load' });
    await page.locator('h1').first().waitFor();
  }
  await visit('/?lang=vi');
  assert.equal(githubRequests, 0, 'Defer the optional GitHub request until activity is near the viewport');
  await page.locator('.timer-toggle').click();
  assert.equal(await page.locator('.timer-toggle').getAttribute('data-i18n'), 'timerPause');
  await page.locator('.timer-reset').click();
  for (const language of ['vi', 'de', 'uk', 'en']) {
    await page.locator('[data-language="' + language + '"]').click();
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    const guideBase = '/extensions/' + (language === 'en' ? '' : language + '/');
    const guides = await page.locator('a[href^="extensions/"]').evaluateAll(links => links.map(a => [a.pathname, a.hreflang]));
    assert.equal(guides.length, 4);
    assert.ok(guides.every(([url, lang]) => url.startsWith(guideBase) && lang === language));
    assert.ok(guides.some(([url]) => url === guideBase + 'youtube-mix/'));
    const contact = page.locator('.hero-actions a[href="#contact"]');
    await contact.press('Enter');
    assert.equal(new URL(page.url()).hash, '#contact');
    const address = page.locator('#contact .contact-address');
    assert.equal(await address.getAttribute('href'), 'mailto:' + (await address.innerText()).trim());
    await page.evaluate(() => { window.denyClipboard = false; window.copiedAddress = null; });
    await page.locator('.copy-email').click();
    assert.equal(await page.evaluate(() => window.copiedAddress), (await address.innerText()).trim());
    const success = await page.locator('.copy-status').innerText();
    await page.evaluate(() => { window.denyClipboard = true; });
    await page.locator('.copy-email').click();
    const fallback = await page.locator('.copy-status').innerText();
    assert.ok(success && fallback && fallback !== success);
    await checkLayout(language + ' contact');
  }
  await page.locator('#repoGrid').scrollIntoViewIfNeeded();
  await page.locator('#repoGrid time').waitFor();
  assert.equal(githubRequests, 1);
  assert.equal(await page.locator('#repoGrid li').count(), 1);
  assert.equal(await page.locator('#repoGrid a').getAttribute('href'), 'https://github.com/molodchyk/YouTubeMixBlocker');
  for (const [i, [slug, inbox, browserName]] of products.entries()) {
    const source = browserName || (i % 2 ? 'opera' : 'firefox');
    const locale = ['en', 'vi', 'de', 'ar', 'uk'][i % 5];
    const base = browserName ? '/' + slug + '/uninstall/?' : '/extensions/uninstall/#product=' + slug + '&';
    await page.setViewportSize({ width: [1366, 390, 320][i % 3], height: 844 });
    await page.emulateMedia({ colorScheme: i % 2 ? 'dark' : 'light' });
    await visit(base + 'source=' + source + '&version=1.3.3&lang=' + locale);
    const endpoint = 'https://formspree.io/f/' + inbox;
    await page.locator('html[lang="' + locale + '"] #feedback-form[action="' + endpoint + '"]').waitFor();
    assert.equal(requestedGroups.length, locale === 'en' ? 0 : 1, slug + ' translation groups');
    assert.equal(await page.locator('html').getAttribute('dir'), locale === 'ar' ? 'rtl' : 'ltr');
    const send = page.locator('#feedback-form button[type=submit]');
    await send.click();
    assert.equal(posts.length, i);
    assert.equal(await page.locator('#reason').evaluate(select => select.validity.valueMissing), true);
    await page.locator('#reason').selectOption('other');
    await checkLayout(slug);
    await Promise.all([page.waitForURL(endpoint), send.click()]);
    assert.equal(posts.length, i + 1);
    assert.equal(posts.at(-1).endpoint, endpoint);
    const fields = posts.at(-1).fields;
    for (const [name, value] of Object.entries({ reason: 'other', language: locale, source, version: '1.3.3', _gotcha: '' })) {
      assert.equal(fields[name], value, slug + ' ' + name);
    }
    if (!browserName) assert.equal(fields.product, slug);
    if (slug.endsWith('audio-on-lock') || slug === 'lockscreen-audio-guard') {
      assert.equal(fields.subject, 'Lockscreen Audio Guard uninstall feedback');
    }
  }

  // A late language download must never restore a previous product or its typed response.
  await visit('/extensions/uninstall/#product=storepilot&lang=en');
  await page.locator('#details').fill('Do not carry this message to another product');
  let release;
  holdGroup = new Promise(resolve => { release = resolve; });
  try {
    const pending = page.waitForRequest(/\/copy\/group-\d+\.js$/);
    await page.evaluate(() => { location.hash = 'product=saythis&lang=vi'; });
    await pending;
    assert.equal(await page.locator('#submit-feedback').isDisabled(), true);
    assert.equal(await page.locator('#feedback-form').getAttribute('action'), null);
    await page.evaluate(() => { location.hash = 'product=browsevault&lang=en'; });
    await page.locator('form[action="https://formspree.io/f/meakjnaz"]').waitFor();
    assert.equal(await page.locator('#details').inputValue(), '');
  } finally {
    release();
    holdGroup = null;
  }
  await page.waitForLoadState('networkidle');
  assert.equal(await page.locator('#feedback-form').getAttribute('action'), 'https://formspree.io/f/meakjnaz');
  await page.evaluate(() => { location.hash = 'product=unknown&lang=en'; });
  await page.locator('#feedback-form').waitFor({ state: 'hidden' });
  assert.equal(await page.locator('#feedback-form').getAttribute('action'), null);
  assert.ok(await page.locator('#submit-feedback').isDisabled());

  simulateMissingTranslation = true;
  await visit('/motionblock/uninstall/?source=chrome&lang=vi-VN');
  await page.locator('html[data-localization-state="ready"]').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.locator('#feedback-language').inputValue(), 'vi-VN');
  assert.ok(await page.locator('#feedback-form button[type="submit"]').isEnabled());
  simulateMissingTranslation = false;
  await visit('/motionblock/uninstall/');
  await page.locator('html[lang="vi"]').waitFor();
  assert.equal(await page.locator('#feedback-source').inputValue(), 'chrome');
  await visit('/missing/?lang=uk');
  assert.equal(await page.locator('html').getAttribute('lang'), 'uk');
  await page.locator('main a[href$="#contact"]').click();
  assert.equal(new URL(page.url()).hash, '#contact');
  assert.equal(new URL(page.url()).searchParams.get('lang'), 'uk');
  await page.locator('.header-controls').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'uk');
  await checkLayout('recovery');
  await context.close();

  const plain = await browser.newContext({ javaScriptEnabled: false, serviceWorkers: 'block' });
  await plain.route('**/*', intercept);
  const basic = await plain.newPage();
  await basic.goto(origin + '/#contact');
  assert.ok(await basic.locator('.contact-address').isVisible());
  assert.equal(await basic.locator('.copy-email').isVisible(), false);
  await basic.goto(origin + '/extensions/vi/');
  await basic.locator('h3 a[href="youtube-mix/"]').press('Enter');
  await basic.waitForURL(origin + '/extensions/vi/youtube-mix/');
  await basic.locator('nav a[hreflang="de"]').click();
  await basic.waitForURL(origin + '/extensions/de/youtube-mix/');
  assert.equal(await basic.locator('html').getAttribute('lang'), 'de');
  assert.ok(await basic.locator('a[href="/?lang=de#contact"]').isVisible());
  await basic.goto(origin + '/extensions/uninstall/#product=storepilot');
  assert.equal(await basic.locator('#feedback-form').isVisible(), false);
  assert.ok(await basic.locator('#feedback-unavailable a[href="/#contact"]').isVisible());
  for (const slug of ['motionblock', 'youtube-mix-blocker']) {
    await basic.goto(origin + '/' + slug + '/uninstall/?lang=vi');
    assert.ok(await basic.locator('#feedback-form[action^="https://formspree.io/f/"]').isVisible());
  }
  await plain.close();
  assert.deepEqual(issues, []);
  console.log('Checked contact in four languages, 15 intercepted forms, switching products, missing translations, 404 and no-JS access.');
} finally {
  await browser.close();
}
