import fs from 'node:fs';
import path from 'node:path';
import { root } from '../validation/lib.mjs';
import { publicFiles } from './files.mjs';

const output = path.join(root, 'dist');
const files = publicFiles();

// Refuse stale files or symlinks. Never silently publish or delete unexpected content.
if (!fs.existsSync(output)) fs.mkdirSync(output);
if (!fs.lstatSync(output).isDirectory()) throw new Error('Expected a local dist directory');
for (const name of fs.readdirSync(output, { recursive: true })) {
  const entry = fs.lstatSync(path.join(output, name));
  if (entry.isDirectory()) continue;
  if (!entry.isFile() || entry.nlink !== 1 || !files.has(name.split(path.sep).join('/'))) {
    throw new Error('Unexpected output in dist. Review before rebuilding: ' + name);
  }
}

for (const [name, source] of files) {
  const target = path.join(output, name);
  const file = path.join(root, source);
  if (!fs.lstatSync(file).isFile() || fs.realpathSync(file) !== file) {
    throw new Error('Expected a regular source file: ' + source);
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(file, target);
}
console.log('Prepared ' + files.size + ' static files in dist.');
