import { applyThemeMode, getSavedThemeMode, initializeThemeSwitcher } from '../../scripts/app/theme.js?v=20261203';
import { createLanguageController } from '../../scripts/app/language.js?v=20261203';
import { initializeGithubRepos } from '../../scripts/features/github-repos/index.js?v=20261203';
import { translations } from './copy.js?v=20261203';
import { initializeFocusTimer } from './focusTimer.js';

export function initializeHomePage() {
  applyThemeMode(getSavedThemeMode());
  initializeThemeSwitcher();

  const languageController = createLanguageController(translations);
  const language = languageController.applyLanguage(languageController.getInitialLanguage());
  const getCopy = () => translations[document.documentElement.lang];
  const localizeRepos = initializeGithubRepos(getCopy);
  const archiveLinks = document.querySelectorAll('[data-archive-link]');

  function localizeArchiveLinks(selectedLanguage) {
    const archivePath = selectedLanguage === 'vi' ? 'mail-archive/vi/' : 'mail-archive/';
    archiveLinks.forEach(link => { link.href = archivePath; });
  }

  localizeArchiveLinks(language);
  languageController.initializeLanguageSwitcher(selectedLanguage => {
    localizeArchiveLinks(selectedLanguage);
    localizeRepos();
  });
  document.querySelector('.header-controls').hidden = false;

  initializeFocusTimer(document.querySelector('[data-focus-timer]'), getCopy);
  const year = String(Math.max(new Date().getFullYear(), 2023));
  document.getElementById('year').textContent = year === '2023' ? year : '2023–' + year;
}
