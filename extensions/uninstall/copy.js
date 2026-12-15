import { BASE_COPY } from '../../motionblock/uninstall/copy/base.js';
import { catalog } from '../../motionblock/uninstall/translations.js';

export const loadFeedbackLocale = catalog.load;

export function getFeedbackCopy(locale, productName) {
  const copy = { ...BASE_COPY, ...catalog.copy[locale] };
  return { ...copy, intro: copy.intro.replaceAll('MotionBlock', () => productName) };
}
