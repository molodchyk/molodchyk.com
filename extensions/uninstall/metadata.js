import { getSafeExtensionVersion, getSafeLanguageTag } from '../../motionblock/uninstall/params.js?v=20260704-1';

const PRODUCTS = new Map([
  ['browsevault', ['BrowseVault', 'meakjnaz']],
  ['defense-against-distractions', ['Defense Against Distractions', 'xoewaren']],
  ['disable-audio-on-lock', ['Lockscreen Audio Guard', 'mgaywdan']],
  ['discord-gif-blocker', ['Discord GIF Blocker', 'mvkrplkv']],
  ['discord-image-blocker', ['Discord Image Blocker', 'mwlbeyla']],
  ['discord-search-blocker', ['Discord Search Blocker', 'mrpkzjpj']],
  ['element-evidence', ['Element Evidence', 'xbgyrwgb']],
  ['forvo-helper', ['Forvo Helper', 'mnpvawpy']],
  ['lockscreen-audio-guard', ['Lockscreen Audio Guard', 'xjyrblyq']],
  ['new-tab-custom-url', ['New Tab: Custom URL', 'mdeznbeq']],
  ['research-replay', ['Research Replay', 'maejwvow']],
  ['saythis', ['SayThis', 'xqpbznqk']],
  ['storepilot', ['StorePilot', 'xyejgowk']]
]);

const SOURCES = new Set(['chrome', 'firefox', 'opera']);

export function getFeedbackMetadata(fragment, browserLanguage) {
  const params = new URLSearchParams(fragment.replace(/^#/, ''));
  const product = params.get('product');
  const [productName, formId] = PRODUCTS.get(product) ?? ['', ''];
  const source = params.get('source');
  return {
    product: formId ? product : '',
    productName,
    endpoint: formId ? `https://formspree.io/f/${formId}` : '',
    source: SOURCES.has(source) ? source : 'unknown',
    version: getSafeExtensionVersion(params.get('version')),
    language: getSafeLanguageTag(params.get('lang') || browserLanguage)
  };
}
