import { getCanonicalLocale, RTL_LOCALES } from '../../motionblock/uninstall/params.js?v=20260704-1';
import { applyThemeMode, getSavedThemeMode } from '../../scripts/app/theme.js';
import { getFeedbackCopy } from './copy.js';
import { getFeedbackMetadata } from './metadata.js';

const siteIcon = new URL('../../assets/site-icon.png', import.meta.url).href;

function renderFeedbackPage() {
  const { product, productName, endpoint, source, version, language } = getFeedbackMetadata(window.location.hash, navigator.language);
  const locale = getCanonicalLocale(language);
  const copy = getFeedbackCopy(locale, productName);

  document.documentElement.lang = locale.replace('_', '-');
  document.documentElement.dir = RTL_LOCALES.has(locale) ? 'rtl' : 'ltr';
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = copy[element.dataset.i18n];
  }

  const form = document.getElementById('feedback-form');
  if (form.elements.namedItem('product').value !== product) {
    form.reset();
  }
  const hasProduct = Boolean(product);
  if (hasProduct) {
    form.action = endpoint;
  } else {
    form.removeAttribute('action');
  }
  document.getElementById('submit-feedback').disabled = !hasProduct;
  document.getElementById('feedback-unavailable').hidden = hasProduct;
  document.getElementById('feedback-product').hidden = !hasProduct;
  document.getElementById('product-name').textContent = productName;
  const productIcon = document.getElementById('product-icon');
  const favicon = document.getElementById('feedback-favicon');
  if (hasProduct) {
    const iconUrl = new URL(`../../assets/extension-icons/${product}.png`, import.meta.url).href;
    productIcon.src = iconUrl;
    favicon.href = iconUrl;
  } else {
    productIcon.removeAttribute('src');
    favicon.href = siteIcon;
  }
  for (const [id, text] of [
    ['feedback-intro', copy.intro],
    ['feedback-privacy', copy.privacy]
  ]) {
    const element = document.getElementById(id);
    element.hidden = !hasProduct;
    element.textContent = text;
  }

  document.title = hasProduct ? `${productName} · ${copy.headline}` : copy.headline;
  for (const [name, value] of Object.entries({ subject: `${productName} uninstall feedback`, product, source, version, language })) {
    form.elements.namedItem(name).value = value;
  }
  form.style.display = hasProduct ? '' : 'none';
}

applyThemeMode(getSavedThemeMode());
renderFeedbackPage();
window.addEventListener('hashchange', renderFeedbackPage);
