import { getFeedbackMetadata } from '../form.js?v=20260703-1';
import { catalog } from '../translations.js';

export { BASE_COPY } from './base.js';
export { LOCALE_ALIASES } from './aliases.js';
export const LOCALE_COPY = catalog.copy;
export const AVAILABLE_LOCALES = catalog.locales;

if (typeof document !== 'undefined') {
  const { language } = getFeedbackMetadata(new URLSearchParams(location.search), navigator.language);
  await catalog.load(catalog.resolve(language));
}
