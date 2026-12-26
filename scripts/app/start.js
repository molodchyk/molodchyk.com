// Read only fixed site preferences before drawing. Never redirect a deep link
// to a remembered audience or infer a service from the visitor's language.
(() => {
  const html = document.documentElement;
  const read = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const theme = read('siteThemeMode');
  if (['system', 'bright', 'dark'].includes(theme)) html.dataset.themeMode = theme;
  if (!html.dataset.page || !['https:', 'http:'].includes(location.protocol)) return;

  const normalized = value => {
    const base = value?.toLowerCase().split('-')[0];
    return ['de', 'en', 'uk', 'vi'].includes(base) ? base : null;
  };
  const url = new URL(location.href);
  const explicit = normalized(url.searchParams.get('lang'));
  const landing = url.pathname === '/' && !url.search && !url.hash;
  const language = landing && read('siteLanguageSource') === 'manual' && normalized(read('siteLanguage'));
  const system = landing && (navigator.languages || [navigator.language]).map(normalized).find(Boolean);
  const lang = explicit || language || system || html.lang;
  const stored = landing && read('siteStartPage');
  const page = ['documents', 'hiring', 'it'].includes(stored) ? stored : html.dataset.page;
  if (page === html.dataset.page && lang === html.lang) return;
  const path = '/' + (lang === 'en' ? '' : lang + '/') + (page === 'software' ? '' : page + '/');
  if (url.pathname !== path) {
    url.pathname = path;
    location.replace(url.href);
  }
})();
