// Only known translation groups can be requested. URL parameters never become import paths.
export function createCatalog(aliases, groups) {
  const byLocale = new Map();
  const copy = Object.create(null);
  const failed = new Set();
  for (const [languages, load] of groups) {
    for (const language of languages.split(' ')) {
      if (byLocale.has(language)) throw new Error('Duplicate translation: ' + language);
      byLocale.set(language, load);
    }
  }

  const names = new Map([...byLocale.keys()].map(name => [name.toLowerCase(), name]));
  for (const [alias, name] of Object.entries(aliases)) names.set(alias.toLowerCase(), name);

  function resolve(value) {
    const tag = String(value || 'en').trim().toLowerCase().replaceAll('-', '_');
    const locale = names.get(tag) || names.get(tag.split('_')[0]) || 'en';
    return failed.has(locale) ? 'en' : locale;
  }

  async function load(locale) {
    if (!byLocale.has(locale) || copy[locale] || failed.has(locale)) return;
    let timer;
    try {
      const translations = await Promise.race([
        byLocale.get(locale)(),
        new Promise((_, reject) => { timer = setTimeout(reject, 2200); })
      ]);
      if (!translations[locale]) throw new Error('Missing translation: ' + locale);
      Object.assign(copy, translations);
    } catch {
      // Keep the English form usable when an optional translation is unavailable.
      failed.add(locale);
    } finally {
      clearTimeout(timer);
    }
  }

  // Offline checks need the full catalogue and should fail on any missing or misfiled copy.
  async function loadAll() {
    for (const [languages, read] of groups) {
      const translations = await read();
      if (languages.split(' ').sort().join(' ') !== Object.keys(translations).sort().join(' ')) {
        throw new Error('Check translation group for ' + languages);
      }
      Object.assign(copy, translations);
    }
  }

  return { copy, resolve, load, loadAll, locales: [...byLocale.keys()] };
}
