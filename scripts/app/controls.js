import { applyThemeMode, getSavedThemeMode, initializeThemeSwitcher } from './theme.js?v=20261203';
import { writeStorage } from '../platform/storage.js';

applyThemeMode(getSavedThemeMode());
initializeThemeSwitcher();
const appearance = document.querySelector('.appearance');
if (appearance) appearance.hidden = false;

// Carry a named section or open example across translations. Never copy
// arbitrary query strings, user text or URL fragments to another page.
// Remember the last deliberate action even when the visitor scrolled to an
// example. A pre-expanded first topic alone should never move the reader.
let lastExample;
for (const summary of document.querySelectorAll('main details[id] > summary')) {
  summary.addEventListener('click', () => {
    lastExample = { detail: summary.parentElement, hash: location.hash };
  });
}
function section() {
  const id = location.hash.slice(1);
  const target = document.getElementById(id);
  // Native disclosure works while modules are still loading. In that case
  // the DOM already holds the reader's choice but there was no click listener.
  const opened = document.querySelector('main details[id][open]:not([data-initial-open])');
  const current = opened && (!id || target?.contains(opened) || target?.matches('main details')) ? opened : target;
  const detail = lastExample?.hash === location.hash ? lastExample.detail : current;
  if (detail?.matches('main details[id]')) return detail.open ? detail.id : detail.closest('section[id]')?.id || '';
  if (['top', 'now', 'about', 'contact', 'guide'].includes(id)) return id;
  return target?.matches('main section, main article') ? id : '';
}
function openSection() {
  const target = document.getElementById(location.hash.slice(1));
  // A hashchange may arrive after a keyboard user has already opened the example.
  if (lastExample?.hash === location.hash) return;
  lastExample = null;
  if (target?.matches('main details[id]')) target.open = true;
}
openSection();
window.addEventListener('hashchange', openSection);

for (const picker of document.querySelectorAll('details.picker')) {
  const trigger = picker.querySelector('summary');
  const choices = [...picker.querySelectorAll('a,button')];
  function close(focus = false) {
    if (!picker.open) return;
    picker.open = false;
    if (focus) trigger.focus({ preventScroll: true });
  }
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      event.preventDefault();
      close(true);
      return;
    }
    const index = choices.indexOf(document.activeElement);
    const size = choices.length;
    const columns = picker.open && size === 4 && choices[0].offsetTop === choices[1].offsetTop ? 2 : 1;
    const step = {
      ArrowDown: index < 0 ? 0 : (index + columns) % size,
      ArrowUp: index < 0 ? size - 1 : (index + size - columns) % size,
      Home: 0,
      End: size - 1
    };
    if (columns === 2 && index >= 0) {
      step.ArrowLeft = step.ArrowRight = index % 2 ? index - 1 : index + 1;
    }
    if (!Object.hasOwn(step, event.key) || (!picker.open && ['Home', 'End'].includes(event.key))) return;
    event.preventDefault();
    picker.open = true;
    choices[step[event.key]].focus();
  });
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!picker.contains(event.target)) close();
  });
  picker.addEventListener('toggle', () => {
    if (!picker.open) return;
    for (const other of document.querySelectorAll('details.picker[open]')) {
      if (other !== picker) other.open = false;
    }
  });
  for (const option of choices) {
    option.addEventListener('click', event => {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      if (option.hreflang) {
        writeStorage('siteLanguage', option.hreflang);
        writeStorage('siteLanguageSource', 'manual');
        if (option.getAttribute('aria-current') === 'page') event.preventDefault();
        else if (document.documentElement.dataset.page) option.hash = section();
      }
      close(true);
    });
  }
  // A slow image can finish after the visitor has already opened the menu.
  window.addEventListener('pageshow', event => { if (event.persisted) close(); });
}
