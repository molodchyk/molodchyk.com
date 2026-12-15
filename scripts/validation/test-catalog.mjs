import assert from 'node:assert/strict';
import { createCatalog } from '../features/feedback/catalog.js';
import { catalog as motion } from '../../motionblock/uninstall/translations.js';
import { catalog as mix } from '../../youtube-mix-blocker/uninstall/translations.js';
import { getFeedbackCopy } from '../../extensions/uninstall/copy.js';
import { getFeedbackMetadata } from '../../extensions/uninstall/metadata.js';
import { readText } from './lib.mjs';

for (const catalog of [motion, mix]) {
  const { locales, resolve, copy } = catalog;
  assert.deepEqual(Object.keys(copy).sort(), [...locales].sort());
  for (const locale of locales) {
    assert.equal(resolve(locale), locale);
    assert.equal(resolve(locale.toLowerCase().replace('_', '-')), locale);
    assert.ok(copy[locale].headline);
    assert.ok(copy[locale].brandHomeLabel.includes('OM Oleksandr Molodchyk'));
  }
  for (const [locale, expected] of [['pt-BR', 'pt_BR'], ['pt', 'pt_PT'], ['zh-HK', 'zh_TW'],
    ['es-419', 'es'], ['vi-VN', 'vi'], ['iw', 'he'], ['zh-Hant-TW', 'zh_TW'],
    ['__proto__', 'en'], ['constructor', 'en'], ['toString', 'en'], ['en-AU', 'en']]) {
    assert.equal(resolve(locale), expected);
  }
}
assert.deepEqual([...motion.locales].sort(), [...mix.locales].sort());
for (const locale of mix.locales) {
  const copy = mix.copy[locale];
  for (const key of ['reasonLayout', 'reasonLanguage', 'pageLabel', 'pageSearch', 'pageHome', 'pageWatch']) {
    assert.ok(copy[key]?.trim(), locale + ' requires ' + key);
  }
  assert.notEqual(copy.reasonLayout, copy.reasonLanguage, locale);
  assert.equal(new Set([copy.pageSearch, copy.pageHome, copy.pageWatch, copy.reasonOther]).size, 4, locale);
}
for (const [slug, inbox] of [['disable-audio-on-lock', 'mgaywdan'], ['lockscreen-audio-guard', 'xjyrblyq']]) {
  const metadata = getFeedbackMetadata('#product=' + slug, 'en');
  assert.equal(metadata.productName, 'Lockscreen Audio Guard');
  assert.equal(metadata.product, slug);
  assert.equal(metadata.endpoint, 'https://formspree.io/f/' + inbox);
}
const sharedKeys = [...readText('extensions/uninstall/index.html').matchAll(/data-i18n="([^"]+)"/g)]
  .map(match => match[1]).concat('privacy', 'intro');
const english = getFeedbackCopy('en', 'StorePilot');
for (const locale of ['en', ...motion.locales]) {
  const shared = getFeedbackCopy(locale, 'StorePilot');
  assert.ok(shared.intro.includes('StorePilot') && !shared.intro.includes('MotionBlock'));
  for (const key of sharedKeys) {
    assert.ok(shared[key]?.trim(), locale + ' requires ' + key);
    if (locale !== 'en' && key !== 'intro') assert.equal(shared[key], motion.copy[locale][key]);
  }
  if (locale !== 'en') {
    for (const key of ['reasonExpectations', 'privacy', 'unavailable']) {
      assert.notEqual(shared[key], english[key], locale + ' missing ' + key);
    }
  }
}

const requests = [];
const partial = createCatalog({}, [
  ['vi uk', async () => { requests.push(1); return { vi: {}, uk: {} }; }],
  ['de', async () => { requests.push(2); throw new Error('Offline'); }]
]);
for (const locale of ['en', 'not-a-language', '__proto__']) await partial.load(partial.resolve(locale));
assert.deepEqual(requests, []);
await partial.load('vi');
await partial.load('uk');
assert.deepEqual(requests, [1]);
await partial.load('de');
assert.equal(partial.resolve('de-DE'), 'en');
assert.equal(partial.resolve('vi-VN'), 'vi');
assert.deepEqual(requests, [1, 2]);
await assert.rejects(createCatalog({}, [['vi', async () => ({ de: {} })]]).loadAll(), /translation group/);
console.log('Verified both feedback catalogues, ' + motion.locales.length + ' translations, lazy loading and offline fallback.');
