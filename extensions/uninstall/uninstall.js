import { getCanonicalLocale, RTL_LOCALES } from '../../motionblock/uninstall/params.js?v=20260704-1';
import { applyThemeMode, getSavedThemeMode } from '../../scripts/app/theme.js';
import { getFeedbackCopy, loadFeedbackLocale } from './copy.js';
import { getFeedbackMetadata } from './metadata.js';

const siteIcon = new URL('../../assets/site-icon.png', import.meta.url).href;

const form = document.getElementById('feedback-form');
const submit = document.getElementById('submit-feedback');

async function renderFeedbackPage() {
  const fragment = location.hash;
  const { product, productName, endpoint, source, version, language } = getFeedbackMetadata(fragment, navigator.language);
  // A fragment change must revoke the previous destination immediately, even on a slow connection.
  submit.disabled = true;
  form.removeAttribute('action');
  form.style.display = 'none';
  document.getElementById('feedback-unavailable').hidden = Boolean(product);
  document.getElementById('feedback-product').hidden = true;
  document.getElementById('feedback-intro').hidden = true;
  document.getElementById('feedback-privacy').hidden = true;
  await loadFeedbackLocale(getCanonicalLocale(language));
  if (location.hash !== fragment) return;

  const locale = getCanonicalLocale(language);
  const copy = getFeedbackCopy(locale, productName);
  document.documentElement.lang = locale.replace('_', '-');
  document.documentElement.dir = RTL_LOCALES.has(locale) ? 'rtl' : 'ltr';
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = copy[element.dataset.i18n];
  }
  const home = ['en', 'de', 'uk', 'vi'].includes(locale) ? '/?lang=' + locale : '/';
  document.querySelector('.brand').href = home;
  document.querySelector('.feedback-contact').href = home + '#contact';

  if (form.elements.namedItem('product').value !== product) {
    form.reset();
  }
  const hasProduct = Boolean(product);
  if (hasProduct) form.action = endpoint;
  submit.disabled = !hasProduct;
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

form.addEventListener('submit', event => {
  const { endpoint } = getFeedbackMetadata(location.hash, navigator.language);
  if (!endpoint || submit.disabled || form.action !== endpoint) event.preventDefault();
});

applyThemeMode(getSavedThemeMode());
renderFeedbackPage();
window.addEventListener('hashchange', renderFeedbackPage);
