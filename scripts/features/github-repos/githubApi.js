import { fetchJson } from '../../platform/fetchJson.js';

const GITHUB_REPOS_URL = 'https://api.github.com/users/molodchyk/repos?type=owner&sort=pushed&direction=desc&per_page=10';
const repoNamePattern = /^[a-z\d_.-]{1,100}$/i;

export async function fetchGithubRepos(allowed) {
  const repos = await fetchJson(GITHUB_REPOS_URL, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout?.(4500)
  });

  if (!Array.isArray(repos)) {
    return [];
  }

  return repos.filter(repo => repo &&
    repo.private === false && !repo.fork && !repo.archived &&
    typeof repo.name === 'string' && repoNamePattern.test(repo.name) && allowed.has(repo.name) &&
    Number.isFinite(Date.parse(repo.pushed_at))
  ).slice(0, 4);
}
