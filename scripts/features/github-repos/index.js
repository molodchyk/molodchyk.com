import { fetchGithubRepos } from './githubApi.js?v=20261203';
import { createRepoRow } from './repoCard.js?v=20261203';

export function initializeGithubRepos(getCopy) {
  const grid = document.getElementById('repoGrid');
  const caption = document.getElementById('repo-caption');
  let repos = [];

  function render() {
    if (!repos.length || grid.contains(document.activeElement)) {
      return;
    }

    const formatDate = new Intl.DateTimeFormat(document.documentElement.lang, {
      dateStyle: 'medium',
      timeZone: 'UTC'
    });
    grid.replaceChildren(...repos.map(repo => createRepoRow(repo, formatDate)));
    caption.dataset.i18n = 'githubRecent';
    caption.textContent = getCopy().githubRecent;
  }

  async function load() {
    try {
      repos = await fetchGithubRepos();
    } catch {
      return;
    }
    render();
  }

  grid.addEventListener('focusout', event => {
    if (!grid.contains(event.relatedTarget) && caption.dataset.i18n === 'githubSelected') {
      queueMicrotask(render);
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        void load();
      }
    }, { rootMargin: '320px' });
    observer.observe(grid);
  } else {
    void load();
  }

  return render;
}
