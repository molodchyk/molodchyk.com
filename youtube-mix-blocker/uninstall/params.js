import { catalog } from './translations.js';

export const RTL_LOCALES = new Set(['ar', 'fa', 'he', 'ur']);
export const ALLOWED_FEEDBACK_SOURCES = new Set(['chrome', 'firefox']);
export const EXTENSION_VERSION_PATTERN = /^\d{1,5}(?:\.\d{1,5}){0,3}$/;
export const LANGUAGE_TAG_PATTERN = /^[a-z]{2,3}(?:[-_][a-z0-9]{2,8}){0,2}$/i;

export const getCanonicalLocale = catalog.resolve;

export function getSafeFeedbackSource(value) {
  const source = String(value || '').trim().toLowerCase();
  if (!source) return 'unknown';
  return ALLOWED_FEEDBACK_SOURCES.has(source) ? source : 'unknown';
}

export function getSafeExtensionVersion(value) {
  const version = String(value || '').trim();
  return EXTENSION_VERSION_PATTERN.test(version) ? version : '';
}

export function getSafeLanguageTag(value) {
  const language = String(value || 'en').trim().slice(0, 35);
  if (!LANGUAGE_TAG_PATTERN.test(language)) return 'en';

  const [baseLanguage, ...subtags] = language.replace(/_/g, '-').split('-');
  const normalizedSubtags = subtags.map(subtag => {
    if (/^[a-z]{4}$/i.test(subtag)) {
      return subtag.charAt(0).toUpperCase() + subtag.slice(1).toLowerCase();
    }

    if (/^[a-z]{2}$/i.test(subtag)) {
      return subtag.toUpperCase();
    }

    return subtag.toLowerCase();
  });

  return [baseLanguage.toLowerCase(), ...normalizedSubtags].join('-');
}
