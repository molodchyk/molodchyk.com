export function createRepoRow(repo, formatDate) {
  const row = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'outbound';
  link.href = 'https://github.com/molodchyk/' + repo.name;
  link.textContent = repo.name;

  const date = document.createElement('time');
  date.dateTime = repo.pushed_at;
  date.textContent = formatDate.format(new Date(repo.pushed_at));

  row.append(link, date);
  return row;
}
