import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { readText, root } from '../validation/lib.mjs';
import { publicFiles } from './files.mjs';

// Keep repository code, build commands, routes and bindings out of the publish step.
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
assert.match(revision, /^[a-f0-9]{40}$/);
if (process.env.GITHUB_SHA) assert.equal(revision, process.env.GITHUB_SHA);
const { name, compatibility_date, assets, workers_dev, preview_urls } = JSON.parse(readText('wrangler.jsonc'));
assert.equal(name, 'molodchyk-com');
assert.equal(assets.directory, './dist');
assert.ok(process.argv[2], 'Provide a new release directory outside the checkout');
const target = path.resolve(process.argv[2]);
assert.ok(path.relative(root, target).startsWith('..' + path.sep) ||
  path.isAbsolute(path.relative(root, target)), 'Use a directory outside the checkout');
fs.mkdirSync(target);
for (const [file, source] of publicFiles()) {
  const built = path.join(root, 'dist', file);
  const destination = path.join(target, 'dist', file);
  assert.ok(fs.lstatSync(built).isFile(), 'Unexpected asset ' + file);
  const data = fs.readFileSync(built);
  assert.ok(data.equals(fs.readFileSync(path.join(root, source))), 'Rebuild changed asset ' + file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, data, { flag: 'wx' });
}
// Identify the published commit on the homepage without running server code.
fs.appendFileSync(path.join(target, 'dist', '_headers'), '\n/\n  X-Site-Revision: ' + revision.slice(0, 12) + '\n');
const config = { name, compatibility_date, assets, workers_dev, preview_urls };
fs.writeFileSync(path.join(target, 'wrangler.json'), JSON.stringify(config, null, 2) + '\n', { flag: 'wx' });
console.log('Prepared an isolated static release of ' + revision.slice(0, 12));
