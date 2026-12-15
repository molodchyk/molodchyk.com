import { applyThemeMode, getSavedThemeMode, initializeThemeSwitcher } from '../../scripts/app/theme.js?v=20261203';
import { createLanguageController } from '../../scripts/app/language.js?v=20261203';
import { initializeGithubRepos } from '../../scripts/features/github-repos/index.js?v=20261203';
import { translations } from './copy.js?v=20261215';
import { initializeFocusTimer } from './focusTimer.js';

export function initializeHomePage() {
  applyThemeMode(getSavedThemeMode());
  initializeThemeSwitcher();

  const languageController = createLanguageController(translations);
  const language = languageController.applyLanguage(languageController.getInitialLanguage());
  const getCopy = () => translations[document.documentElement.lang];
  const localizeRepos = initializeGithubRepos(getCopy);
  const archiveLinks = document.querySelectorAll('[data-archive-link]');
  const guides = [...document.querySelectorAll('a[href^="extensions/"]')].map(link => ({
    link, topic: link.getAttribute('href').slice('extensions/'.length)
  }));
  const copyEmail = document.querySelector('.copy-email');
  const copyStatus = document.querySelector('.copy-status');
  const address = document.querySelector('.contact-address');
  if (navigator.clipboard?.writeText) {
    copyEmail.hidden = false;
    copyEmail.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        copyStatus.textContent = getCopy().emailCopied;
      } catch {
        copyStatus.textContent = getCopy().copyManually;
      }
    });
  }

  function localizeProjectLinks(selectedLanguage) {
    const archivePath = selectedLanguage === 'vi' ? 'mail-archive/vi/' : 'mail-archive/';
    archiveLinks.forEach(link => { link.href = archivePath; });
    const directory = selectedLanguage === 'en' ? 'extensions/' : 'extensions/' + selectedLanguage + '/';
    for (const { link, topic } of guides) {
      link.href = directory + topic;
      link.hreflang = selectedLanguage;
    }
  }

  localizeProjectLinks(language);
  languageController.initializeLanguageSwitcher(selectedLanguage => {
    copyStatus.textContent = '';
    localizeProjectLinks(selectedLanguage);
    localizeRepos();
  });
  document.querySelector('.header-controls').hidden = false;

  initializeFocusTimer(document.querySelector('[data-focus-timer]'), getCopy);
  const year = String(Math.max(new Date().getFullYear(), 2023));
  document.getElementById('year').textContent = year === '2023' ? year : '2023–' + year;
}
