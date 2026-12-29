import assert from 'node:assert/strict';
import { copy, languages, product, routes } from '../../extensions/freshgrid/text.js';
import { messages } from '../../extensions/freshgrid/messages.js';
import { directory } from './paths.mjs';
import { alternates, escape, github, langKeys, origin } from './shared.mjs';

const route = lang => directory(lang) + 'freshgrid/';
const source = github + '/FreshGrid';
const folder = route('en');
for (const lang of langKeys) assert.equal(route(lang), routes[lang]);
for (const lang of Object.keys(languages)) {
  assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.en).sort());
  assert.ok(messages[lang].repeats && copy[lang].guide.includes(messages[lang].repeats));
  assert.ok(copy[lang].guide.includes(messages[lang].show));
}

export const freshgridLink = lang => `<a href="freshgrid/">${escape(copy[lang].link)}</a>`;

export function freshgridPage(lang) {
  const c = copy[lang], m = messages[lang];
  const title = escape(c.title), description = escape(c.description);
  const links = Object.entries(languages).map(([code, label]) => {
    const current = lang === code ? ' aria-current="page"' : '';
    return `<a href="${routes[code]}" lang="${code}" hreflang="${code}"${current}>${escape(label)}</a>`;
  }).join('\n      ');
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; worker-src 'none'">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${origin}${route(lang)}">
${alternates(route)}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${origin}${route(lang)}">
  <meta property="og:image" content="${origin}${folder}assets/sample.webp">
  <meta property="og:image:alt" content="${escape(m.sampleCredit)}">
  <link rel="icon" href="${folder}assets/mark.svg" type="image/svg+xml">
  <link rel="preload" href="${folder}assets/latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${folder}fonts.css">
  <link rel="stylesheet" href="${folder}feed.css">
  <link rel="stylesheet" href="${folder}ui.css">
  <link rel="stylesheet" href="${folder}demo.css">
  <script type="module" src="${folder}demo.js"></script>
</head>
<body class="settings">
  <div id="app">
    <main class="fallback">
      <img src="${folder}assets/mark.svg" width="48" height="48" alt="">
      <h1>${title}</h1>
      <p>${description}</p>
      <a class="primary" href="${product}">${escape(c.get)}</a>
    </main>
  </div>
  <footer class="demo-footer">
    <p id="demo-local">${escape(c.local)}</p>
    <p id="demo-owner">${escape(m.independent)}</p>
    <div class="demo-links">
      <a id="demo-directory" href="${directory(lang)}">${escape(c.tools)}</a>
      <a id="demo-privacy" href="${source}/blob/main/PRIVACY.md">${escape(m.privacyLink)}</a>
      <a id="demo-help" href="${source}/issues">${escape(m.help)}</a>
      <a id="demo-source" href="${source}/tree/v1.0.0">${escape(m.source)}</a>
      <a href="${source}/blob/v1.0.0/LICENSE">GPL-3.0</a>
      <a href="${github}/molodchyk.com/blob/main/scripts/portfolio/bundle-freshgrid.mjs">FreshGrid · Web</a>
    </div>
    <nav id="demo-languages" aria-label="${escape(c.language)}">
      ${links}
    </nav>
  </footer>
</body>
</html>`;
}
