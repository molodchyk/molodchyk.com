import assert from 'node:assert/strict';
import { soundcheckLink } from './soundcheck.mjs';
import { freshgridLink } from './freshgrid.mjs';
import { readText } from '../validation/lib.mjs';
import { translations } from '../../pages/home/copy.js';
import { archive, directory } from './paths.mjs';
import { escape, github, guideHeader, head, icon, langKeys, feedback } from './shared.mjs';

export const products = JSON.parse(readText('scripts/portfolio/products.json'));
export const listings = JSON.parse(readText('scripts/portfolio/listings.json'));
const copy = JSON.parse(readText('scripts/portfolio/directory.json'));
const keyPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const keys = Object.keys(products);
const seen = new Set();
const guides = new Set();
for (const lang of langKeys) {
  assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.en).sort(), 'Directory copy for ' + lang);
  assert.equal(copy[lang].sections.length, copy.en.sections.length);
  assert.ok(copy[lang].sections.every((title, i) => title.trim() && keys.some(k => products[k].section === i)));
}
assert.deepEqual(keys.slice().sort(), Object.keys(listings).sort(), 'Each published product needs a description');
for (const key of keys) {
  const product = products[key];
  assert.match(key, keyPattern);
  assert.match(product.repo, /^[A-Za-z0-9_-]+$/);
  assert.match(product.icon, /^\/(?:assets\/extension-icons\/[a-z0-9-]+|(?:motionblock|youtube-mix-blocker)\/uninstall\/assets\/icon-128)\.png$/);
  if (product.guide) {
    assert.match(product.guide, /^[a-z0-9-]+\/$/);
    assert.ok(!guides.has(product.guide), 'Duplicate guide for ' + key);
    guides.add(product.guide);
  }
  assert.ok(Number.isInteger(product.section) && copy.en.sections[product.section]);
  for (const lang of langKeys) assert.ok(product.copy[lang]?.trim(), 'Missing product description ' + key + ' ' + lang);
  if (product.firefoxNote) {
    assert.ok(product.guide && listings[key].firefox);
    for (const lang of langKeys) assert.ok(product.firefoxNote[lang]?.trim(), 'Missing Firefox setup note');
  }
  const links = Object.entries(listings[key]);
  assert.ok(links.length);
  for (const [platform, path] of links) {
    assert.ok(['chrome', 'firefox'].includes(platform));
    assert.match(path, platform === 'chrome' ? /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-p]{32}$/ : keyPattern);
    const id = platform + '/' + path.split('/').at(-1);
    assert.ok(!seen.has(id), 'Duplicate store identity ' + key);
    seen.add(id);
  }
}

export function installs(key, lang, placement = '') {
  const { chrome, firefox } = listings[key];
  const title = escape(products[key].name);
  const chromeLabel = { en: 'on the Chrome Web Store', de: 'im Chrome Web Store', uk: 'у Chrome Web Store', vi: 'trên Chrome Web Store' };
  const firefoxLabel = { en: 'on Firefox Add-ons', de: 'bei Firefox Add-ons', uk: 'у Firefox Add-ons', vi: 'trên Firefox Add-ons' };
  const source = placement ? '?utm_source=molodchyk.com&amp;utm_medium=referral&amp;utm_campaign=guides&amp;utm_content=' + placement : '';
  return [
    chrome && `<a href="https://chromewebstore.google.com/detail/${chrome}" aria-label="${title} ${chromeLabel[lang]}">Chrome</a>`,
    firefox && `<a href="https://addons.mozilla.org/firefox/addon/${firefox}/${source}" aria-label="${title} ${firefoxLabel[lang]}">Firefox</a>`
  ].filter(Boolean).join(' ');
}

function directoryItem(key, lang) {
  const c = copy[lang];
  const { name, icon, repo, guide, copy: body } = products[key];
  const target = guide || github + '/' + repo;
  const title = escape(name);
  const linkLabel = guide ? c.guide : c.source;
  const action = `<a href="${target}" aria-label="${linkLabel} · ${title}">${linkLabel}</a>`;
  const storeLinks = installs(key, lang, 'directory');
  return `      <li data-product="${key}" data-stores="${Object.keys(listings[key]).join(' ')}">
        <img src="${icon}" width="48" height="48" alt="" loading="lazy">
        <div>
          <h3><a href="${target}" lang="en">${title}</a></h3>
          <p>${escape(body[lang])}</p>
          <div class="links">${guide ? action + ' ' + storeLinks : storeLinks + ' ' + action}</div>
        </div>
      </li>`;
}

export const guideAssets = `  <link rel="stylesheet" href="/styles/tokens.css?v=20261203">
  <link rel="stylesheet" href="/styles/base.css?v=20261203">
  <link rel="stylesheet" href="/styles/article.css?v=20261226">
  <link rel="stylesheet" href="/extensions/guides.css?v=20261226">
  <link rel="stylesheet" href="/styles/controls.css?v=20261226">
  <script type="module" src="/scripts/app/controls.js?v=20261226"></script>`;

export function directoryPage(lang) {
  const c = copy[lang];
  const site = translations[lang];
  const sections = c.sections.map((title, i) => {
    const rows = keys.filter(key => products[key].section === i);
    return `    <h2>${escape(title)}</h2>
    <ul class="tools">
${rows.map(key => directoryItem(key, lang)).join('\n')}
    </ul>`;
  });
  return `<!doctype html>
<html lang="${lang}" data-theme-mode="system">
<head>
${head(c.headline + ' · Oleksandr Molodchyk', c.description, lang, directory)}
${guideAssets}
  <link rel="stylesheet" href="/extensions/directory.css?v=20261226">
  <script type="module" src="/extensions/directory.js?v=20261226"></script>
</head>
<body class="directory">
  <a class="skip-link" href="#guide">${site.skipLink}</a>
  ${guideHeader(lang)}
  <main id="guide">
    <h1>${escape(c.headline)}</h1>
    <p class="intro">${escape(c.lead)}</p>
    <p class="soundcheck-link">${soundcheckLink(lang)} &nbsp;·&nbsp; ${freshgridLink(lang)}</p>
    <div class="finder" role="search" hidden>
      <label>${icon('search')}<input type="search" maxlength="160" autocomplete="off" placeholder="${c.search}" aria-label="${c.search}"></label>
      <div role="group" aria-label="${c.browser}" class="browsers">
        <button type="button" aria-pressed="true" data-browser="all">${c.all}</button>
        <button type="button" aria-pressed="false" data-browser="chrome">Chrome</button>
        <button type="button" aria-pressed="false" data-browser="firefox">Firefox</button>
      </div>
      <div class="finder-status">
        <span role="status" data-many="${c.many}" data-one="${c.one}" data-empty="${c.empty}"></span>
        <button type="button" hidden data-clear>${c.clear}</button>
      </div>
    </div>
${sections.join('\n')}
    <p class="next-guide">${escape(c.tail)}<a href="${archive(lang)}" hreflang="${lang === 'vi' ? 'vi' : 'en'}">${escape(c.mail)}</a>.</p>
  </main>
  <footer class="guide-footer">${feedback(lang, c.headline)}</footer>
</body>
</html>
`;
}

// Guide prose is authored in place. Only refresh common navigation and the
// primary installation choices, preserving support links and native setup notes.
export function updateGuide(input, lang, key) {
  const { guide, name, firefoxNote } = products[key];
  const marker = '<div class="links">';
  assert.equal(input.split(marker).length, 2, 'Expected one installation block for ' + key);
  const header = /<header class="archive-header[^"]*">[\s\S]*?<\/header>/;
  assert.ok(header.test(input), 'Missing guide header for ' + key);
  // Only rewrite the recognized shared block. Leave author-added metadata or
  // additional content in place and flag unfamiliar markup for review.
  const assets = /  <script src="\/scripts\/app\/start\.js[^"]*"><\/script>\s*(?:<link rel="stylesheet" href="\/(?:styles\/(?:tokens|base|controls|article)|extensions\/guides)\.css[^"]*">\s*)+<script type="module" src="\/scripts\/app\/controls\.js[^"]*"><\/script>/;
  const footer = /<footer class="guide-footer"><details class="page-feedback">\s*<summary>[^<]+<\/summary>\s*<div><p>[^<]+<\/p><a dir="ltr" href="mailto:[^"]+">[^<]+<\/a><\/div>\s*<\/details><\/footer>/;
  assert.ok(assets.test(input) && footer.test(input), 'Review shared markup changes for ' + key);
  let page = input.replace(header, () => guideHeader(lang, guide));
  page = page.replace(assets, () => `  <script src="/scripts/app/start.js?v=20261226"></script>\n${guideAssets}`);
  page = page.replace(/<div class="links">(?:<a href="https:\/\/(?:chromewebstore\.google\.com|addons\.mozilla\.org)\/[^"]+"[^>]*>[^<]+<\/a>\s*)+/,
    () => marker + installs(key, lang, guide.slice(0, -1)) + ' ');
  assert.ok(page.includes(marker + installs(key, lang, guide.slice(0, -1))));
  const note = firefoxNote ? '<p class="firefox-note">' + escape(firefoxNote[lang]) + '</p>\n      ' : '';
  page = page.replace(/(?:<p class="firefox-note">[^<]+<\/p>\s*)?<div class="links">/, () => note + marker);
  return page.replace(footer, () => `<footer class="guide-footer">${feedback(lang, name)}</footer>`);
}
