import { mount } from './engine.js';
import { messages } from './messages.js';
import { copy, expand, languages, product, routes } from './text.js';

const requested = new URLSearchParams(location.search).get('lang');
const primary = document.documentElement.lang;
const lang = Object.hasOwn(routes, requested) ? requested : primary;
const c = copy[lang], m = messages[lang];
const id = key => document.getElementById(key);
const picker = document.createElement('select');
picker.className = 'demo-picker';
picker.setAttribute('aria-label', c.language);
for (const [code, label] of Object.entries(languages)) {
  const option = new Option(label, code, code === lang, code === lang);
  option.lang = code;
  picker.add(option);
}
picker.addEventListener('change', () => {
  const hash = /^#(filters|rules|display|about)$/.test(location.hash) ? location.hash : '';
  if (Object.hasOwn(routes, picker.value)) location.assign(routes[picker.value] + hash);
});
window.addEventListener('pageshow', () => { picker.value = lang; });
const languageButton = document.createElement('span');
languageButton.className = 'demo-language';
const abbreviated = document.createElement('span');
abbreviated.setAttribute('aria-hidden', 'true');
abbreviated.textContent = lang.split('-')[0].toUpperCase() + ' ▾';
languageButton.append(abbreviated, picker);

const nav = id('demo-languages');
nav.setAttribute('aria-label', c.language);
for (const link of nav.querySelectorAll('a')) {
  if (link.lang === lang) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
}
id('demo-directory').textContent = c.tools;
id('demo-directory').href = routes[lang].split('freshgrid/')[0];
id('demo-local').textContent = c.local;
id('demo-owner').textContent = m.independent;
id('demo-privacy').textContent = m.privacyLink;
id('demo-help').textContent = m.help;
id('demo-source').textContent = m.source;

// On a narrow screen, jump between the filters and their result without losing
// the active tab or rewinding the example. Counts come from the engine itself.
function jump(container, destination, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'demo-jump ' + className;
  destination.tabIndex = -1;
  button.addEventListener('click', () => {
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ block: 'start' });
  });
  container.append(button);
  return button;
}
const preview = new MutationObserver(() => {
  const toolbar = document.querySelector('.sample-title');
  if (!toolbar) return;
  preview.disconnect();
  const controls = document.querySelector('.controls');
  const section = document.querySelector('.sample-section');
  const count = document.querySelector('.summary .count');
  const caption = document.querySelector('.summary-label');
  const row = document.querySelector('.sample-title .body-copy');
  const switches = id('panel-filters').querySelector('.switches');
  switches.id = 'filter-choices';
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'demo-expand';
  more.setAttribute('aria-controls', switches.id);
  const expanded = active => {
    more.setAttribute('aria-expanded', String(active));
    more.textContent = (active ? '− ' : '+ ') + expand[lang][Number(active)];
    controls.classList.toggle('expanded', active);
  };
  expanded(false);
  more.addEventListener('click', () => expanded(more.getAttribute('aria-expanded') !== 'true'));
  switches.after(more);
  const see = jump(controls, section, 'to-board');
  const back = jump(toolbar, controls, 'to-controls');
  back.textContent = '↑ ' + c.filters;
  const refresh = () => {
    const n = count.hidden ? '' : count.textContent;
    see.textContent = [c.board + ' ↓', n, caption.textContent].filter(Boolean).join('  ');
    const start = n === '2' && id('switch-ads').checked && switches.querySelectorAll(':checked').length === 1 &&
      document.querySelector('.count-chip').hidden && document.querySelector('[name="shape"][value="any"]').checked &&
      document.querySelector('.summary button.review').getAttribute('aria-pressed') !== 'true';
    row.textContent = start ? c.guide : c.local;
  };
  new MutationObserver(refresh).observe(document.querySelector('.summary'),
    { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'aria-pressed'] });
  refresh();
});
preview.observe(id('app'), { childList: true });
mount(lang, { ...m, offlineTitle: c.title, getFreshGrid: c.get, localTrial: c.local, sampleTitle: c.sample }, languageButton, product);
