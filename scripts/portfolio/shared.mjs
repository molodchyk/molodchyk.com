import { translations } from '../../pages/home/copy.js';
import { directory, languages, paths, route, wording } from './paths.mjs';

export const origin = 'https://molodchyk.com';
export const github = 'https://github.com/molodchyk';
export const email = 'molodchykr@gmail.com';
export const langKeys = Object.keys(languages);
export const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const icons = {
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  system: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v3m-4 0h8"/>',
  bright: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42"/>',
  dark: '<path d="M20 14.3A8.6 8.6 0 0 1 9.7 4 8.4 8.4 0 1 0 20 14.3Z"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>'
};
export const icon = name => `<svg class="symbol icon-${name}" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
export const brand = href => `<a class="brand" href="${href}" aria-label="Oleksandr Molodchyk"><span class="brand-mark" aria-hidden="true">OM</span><span class="wordmark">Oleksandr Molodchyk</span></a>`;

export function alternates(getRoute) {
  return [...langKeys, 'x-default'].map(code =>
    `  <link rel="alternate" hreflang="${code}" href="${origin}${getRoute(code === 'x-default' ? 'en' : code)}">`
  ).join('\n');
}

function controls(lang, getRoute) {
  const copy = translations[lang];
  const modes = { system: copy.themeSystem, bright: copy.themeBright, dark: copy.themeDark };
  return `<div class="header-controls">
      <details class="picker appearance" hidden>
        <summary aria-label="${copy.themeLabel}" title="${copy.themeLabel}">${icon('contrast')}</summary>
        <div class="picker-list theme-switcher" role="group" aria-label="${copy.themeLabel}">
          ${Object.entries(modes).map(([mode, label]) => `<button type="button" data-theme-choice="${mode}" aria-pressed="${mode === 'system'}">${icon(mode)}${label}</button>`).join('\n          ')}
        </div>
      </details>
      <details class="picker language">
        <summary>${icon('globe')}<span class="visually-hidden">${copy.languageLabel} · </span><span lang="${lang}">${languages[lang]}</span>${icon('down')}</summary>
        <nav class="picker-list" aria-label="${copy.languageLabel}">
          ${langKeys.map(code => `<a href="${getRoute(code)}" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="page"' : ''}>${languages[code]}</a>`).join('\n          ')}
        </nav>
      </details>
    </div>`;
}

export function header(page, lang, translate = code => route(page, code) + (code === 'en' ? '?lang=en' : '')) {
  const labels = wording(lang).tabs;
  const compact = {
    en: { documents: 'Documents', it: 'IT & web' },
    de: { it: 'IT & Web', hiring: 'Arbeitgeber' },
    uk: { it: 'ІТ та веб', hiring: 'Портфоліо' },
    vi: { it: 'IT và web' }
  }[lang];
  const tabs = Object.keys(paths).map(name => {
    const href = route(name, lang) + (name === 'software' ? '#top' : '');
    const label = compact[name]
      ? `<span class="wide-label">${escape(labels[name])}</span><span class="short-label">${escape(compact[name])}</span>`
      : escape(labels[name]);
    return `<a href="${href}" data-path="${name}"${name === page ? ' aria-current="page"' : ''}>${label}</a>`;
  });
  return `<header class="site-header">
    <div class="header-inner page-shell">
      ${brand(route('software', lang) + '#top')}
      <nav class="main-nav" aria-label="${translations[lang].navLabel}">
        ${tabs.join('\n        ')}
      </nav>
      ${controls(lang, translate)}
    </div>
  </header>`;
}

export function guideHeader(lang, topic = '') {
  const c = translations[lang];
  const root = route('software', lang);
  const target = topic ? directory(lang) : root + '#projects';
  const text = topic ? wording(lang).allGuides : c.navProjects;
  return `<header class="archive-header portfolio-bar">
    ${brand(root + '#top')}
    <nav class="guide-nav" aria-label="${c.navLabel}">
      <a href="${target}">${text}</a>
      <a href="${root}#contact">${c.navContact}</a>
      <a class="outbound" href="${github}">GitHub</a>
    </nav>
    ${controls(lang, code => directory(code) + topic)}
  </header>`;
}

export function feedback(lang, label) {
  const w = wording(lang);
  const subject = encodeURIComponent('molodchyk.com · ' + label + ' · ' + lang);
  return `<details class="page-feedback">
        <summary>${w.feedback}</summary>
        <div><p>${w.feedbackHelp}</p><a dir="ltr" href="mailto:${email}?subject=${subject}">${email}</a></div>
      </details>`;
}

export function head(title, description, lang, getRoute) {
  const address = origin + getRoute(lang);
  return `  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f8f7f3" id="theme-color-meta">
  <link rel="canonical" href="${address}">
${alternates(getRoute)}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${address}">
  <link rel="icon" type="image/png" href="/assets/site-icon.png">
  <link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script src="/scripts/app/start.js?v=20261226"></script>`;
}
