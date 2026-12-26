// Static links remain available if scripting is disabled. A search stays in this
// document. Do not copy search text into URLs, analytics or persistent storage.
const panel = document.querySelector('.finder');
const input = panel.querySelector('input');
const status = panel.querySelector('[role=status]');
const clear = panel.querySelector('[data-clear]');
const choices = [...panel.querySelectorAll('[data-browser]')];
const language = document.documentElement.lang;
const plural = new Intl.PluralRules(language);
const normalize = term => term.toLocaleLowerCase(language).normalize('NFD')
  .replace(/\p{M}+/gu, '').replaceAll('đ', 'd').replaceAll('ß', 'ss').replace(/[-‐–’']/g, ' ');
const groups = [...document.querySelectorAll('.tools')].map(list => {
  const title = list.previousElementSibling;
  const items = [...list.querySelectorAll('[data-product]')].map(row => ({
    row,
    terms: normalize([row.dataset.product, row.querySelector('h3').textContent, row.querySelector('p').textContent,
      title.textContent, row.dataset.stores].join(' ')),
    stores: row.dataset.stores.split(' ')
  }));
  return { title, list, items };
});
const fromHash = () => ['#chrome', '#firefox'].includes(location.hash) ? location.hash.slice(1) : 'all';
let browser = fromHash();
function render() {
  const words = normalize(input.value).trim().split(/\s+/);
  const rows = [];
  for (const {title, list, items} of groups) {
    let count = 0;
    for (const {row, terms, stores} of items) {
      row.hidden = !(browser === 'all' || stores.includes(browser)) || !words.every(word => terms.includes(word));
      if (!row.hidden) {
        rows.push(row);
        count++;
      }
    }
    title.hidden = list.hidden = count === 0;
  }
  for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.browser === browser));
  // Keep the browser choice in translated links. Search terms stay in memory.
  for (const link of document.querySelectorAll('.language a[hreflang]')) {
    link.hash = browser === 'all' ? '' : browser;
  }
  const form = plural.select(rows.length);
  const noun = form === 'one' || (language === 'uk' && form === 'few') ? status.dataset.one : status.dataset.many;
  status.textContent = rows.length ? rows.length + ' ' + noun : status.dataset.empty;
  clear.hidden = browser === 'all' && !input.value;
}

input.addEventListener('input', render);
for (const button of choices) {
  button.addEventListener('click', () => { browser = button.dataset.browser; render(); });
}
clear.addEventListener('click', () => {
  input.value = '';
  browser = 'all';
  render();
  input.focus();
});
window.addEventListener('hashchange', () => { browser = fromHash(); render(); });
window.addEventListener('pageshow', render);
render();
panel.hidden = false;
