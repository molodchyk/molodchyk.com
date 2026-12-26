import { createLanguageController } from '../../scripts/app/language.js';

// Never copy the missing address, user query or fragment to the recovery links.
const templates = [...document.querySelectorAll('template[lang]')];
const language = createLanguageController(Object.fromEntries(['en', ...templates.map(t => t.lang)].map(lang => [lang, {}])));
const explicit = language.normalizeLanguage(new URLSearchParams(location.search).get('lang'));
const fromPath = location.pathname.match(/^\/(?:(?:extensions|mail-archive)\/)?(de|uk|vi)(?:\/|$)/)?.[1];
const selected = explicit || fromPath || language.getInitialLanguage();
const view = templates.find(template => template.lang === selected);
if (view) {
  document.getElementById('recovery').replaceChildren(view.content);
  document.documentElement.lang = selected;
  document.title = document.querySelector('h1').textContent + ' · Oleksandr Molodchyk';
}
// With no scripts, the native language links lead directly to working homepages.
for (const link of document.querySelectorAll('.language a[hreflang]')) link.href = '?lang=' + link.hreflang;
