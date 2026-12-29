import { getSafeExtensionVersion, getSafeLanguageTag } from '../../motionblock/uninstall/params.js?v=20260704-1';

const PRODUCTS = new Map([
  ['browsevault', ['BrowseVault', 'meakjnaz']],
  ['accentshelf', ['AccentShelf – Special Characters & Accents', 'mgaydrdy']],
  ['celldusk', ['CellDusk – Dark Mode for Excel Online', 'xpprbkdy']],
  ['defense-against-distractions', ['Defense Against Distractions', 'xoewaren']],
  ['disable-audio-on-lock', ['Lockscreen Audio Guard', 'mgaywdan']],
  ['discord-gif-blocker', ['Discord GIF Blocker', 'mvkrplkv']],
  ['discord-image-blocker', ['Discord Image Blocker', 'mwlbeyla']],
  ['discord-search-blocker', ['Discord Search Blocker', 'mrpkzjpj']],
  ['element-evidence', ['Element Evidence', 'xbgyrwgb']],
  ['forvo-helper', ['Forvo Helper', 'mnpvawpy']],
  ['freshgrid', ['FreshGrid – Ad Blocker for Pinterest', 'myejobqj']],
  ['hide-youtube-channels', ['Hide Channels for YouTube', 'xpprrnkl']],
  ['lockscreen-audio-guard', ['Lockscreen Audio Guard', 'xjyrblyq']],
  ['new-tab-custom-url', ['New Tab: Custom URL', 'mdeznbeq']],
  ['play-one-short', ['Play One Short for YouTube', 'moewwbyd']],
  ['research-replay', ['Research Replay', 'maejwvow']],
  ['save-image-to-fit', ['Save Image to Fit — WebP to JPG & PNG', 'xoewyodb']],
  ['saythis', ['SayThis', 'xqpbznqk']],
  ['search-panel-controls', ['Hide AI Panels for Google Search', 'xgayyqry']],
  ['second-listen', ['Video Speed Controller — Second Listen', 'xeaknqyr']],
  ['soundcheck-recorder', ['Soundcheck Recorder', 'xwlbadwg']],
  ['storepilot', ['StorePilot', 'xyejgowk']],
  ['tab-group-history', ['Tab Group History & Restore', 'xkjbbekv']],
  ['volume-latch', ['Volume Latch — Volume Booster & Auto Level', 'mjyrlvqk']],
  ['wordcrop', ['Copy Text from Images & Videos – Wordcrop OCR', 'xzegozdg']]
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
