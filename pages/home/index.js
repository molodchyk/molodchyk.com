import '../../scripts/app/controls.js?v=20261226';
import { readStorage } from '../../scripts/platform/storage.js';
import { initializeGithubRepos } from '../../scripts/features/github-repos/index.js?v=20261226';
import { translations } from './copy.js?v=20261226';
import { initializeFocusTimer } from './focusTimer.js?v=20261226';

export function initializeHomePage() {
  const getCopy = () => translations[document.documentElement.lang];
  if (document.querySelector('#repoGrid')) initializeGithubRepos(getCopy);
  const timer = document.querySelector('[data-focus-timer]');
  if (timer) {
    initializeFocusTimer(timer, getCopy);
    timer.querySelector('.demo-description').hidden = false;
  }
  const copyEmail = document.querySelector('.copy-email');
  const status = document.querySelector('.copy-status');
  const address = document.querySelector('.contact-address');
  if (navigator.clipboard?.writeText) {
    copyEmail.hidden = false;
    copyEmail.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        status.textContent = getCopy().emailCopied;
      } catch {
        status.textContent = getCopy().copyManually;
      }
    });
  }
  const start = document.querySelector('[data-start-page]');
  const container = start.closest('.start-choice');
  const message = container.querySelector('[role=status]');
  const current = document.documentElement.dataset.page;
  const key = 'siteStartPage';
  const refresh = () => {
    start.checked = readStorage(key) === current;
    message.textContent = '';
  };
  refresh();
  container.hidden = false;
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', event => {
    if (!event.key || event.key === key) refresh();
  });
  start.addEventListener('change', () => {
    const intended = start.checked ? current : null;
    let failed = false;
    try {
      if (intended) localStorage.setItem(key, intended);
      else if (readStorage(key) === current) localStorage.removeItem(key);
      failed = readStorage(key) !== intended;
    } catch { failed = true; }
    refresh();
    if (failed) message.textContent = message.dataset.error;
  });
  const year = String(Math.max(new Date().getFullYear(), 2023));
  document.getElementById('year').textContent = year === '2023' ? year : '2023–' + year;
}
