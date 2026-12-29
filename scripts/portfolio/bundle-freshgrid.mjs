// Optional, for deliberate demo upgrades only. Normal website builds use committed assets.
// From a clean FreshGrid v1.0.0 checkout run npm ci --ignore-scripts and npm run package.
// Then run node scripts/portfolio/bundle-freshgrid.mjs <path-to-that-checkout> here.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { root } from '../validation/lib.mjs';

assert.equal(process.argv.length, 3, 'Supply a local FreshGrid v1.0.0 checkout.');
const source = path.resolve(process.argv[2]);
const dest = path.join(root, 'extensions/freshgrid');
const git = (...args) => execFileSync('git', args, { cwd: source, encoding: 'utf8' }).trim();
const commit = '88ea95f0806074a43db3e04915bd30aef190cfd8';
const digest = 'bcdbeb958a0269dace29bb6b63bfe987c5a7de17dd3697555e882bb56ef75018';
assert.equal(git('rev-parse', 'HEAD'), commit);
assert.equal(git('status', '--porcelain'), '');
const read = file => readFile(path.join(source, file));
const zip = await read('dist/freshgrid-1.0.0.zip');
assert.equal(createHash('sha256').update(zip).digest('hex'), digest);
const require = createRequire(path.join(source, 'package.json'));
const archive = await require('jszip').loadAsync(zip, { checkCRC32: true });
const text = name => archive.file(name).async('string');
const { build } = require('esbuild');
const data = {};
for (const locale of ['en', 'de', 'es', 'fr', 'pt_BR', 'uk', 'vi']) {
  const values = JSON.parse(await text('_locales/' + locale + '/messages.json'));
  data[locale.replace('_', '-')] = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.message]));
}
const head = '// FreshGrid v1.0.0 · GPL-3.0-only · https://github.com/molodchyk/FreshGrid/tree/v1.0.0\n' +
  '// Website adaptation by scripts/portfolio/bundle-freshgrid.mjs. Regenerate instead of editing.\n';
// Reuse the standalone trial adapter, never the extension APIs. The web header adds
// a language picker and links to the product. All filters use the original engine.
const entry = path.join(source, 'src/ui/settings.js');
const original = (await read('src/ui/settings.js')).toString('utf8');
const before = "note,link('primary','https://www.pinterest.com/',t('openPinterest')";
assert.equal(original.split(before).length, 2);
const adapted = original.replace(before, "note,__LANGUAGE_PICKER__,link('primary',__PRODUCT__,t('getFreshGrid')");
const bundle = await build({
  absWorkingDir: source, bundle: true, write: false, target: 'chrome124', platform: 'browser',
  format: 'iife', charset: 'utf8', legalComments: 'inline', treeShaking: true,
  minifyWhitespace: true, lineLimit: 290, entryPoints: [entry], loader: { '.css': 'text' },
  plugins: [{ name: 'freshgrid-sample', setup(builder) {
    builder.onResolve({ filter: /\/platform\.js$/ }, () => ({ path: path.join(source, 'src/ui/trial.js') }));
    builder.onLoad({ filter: /settings\.js$/ }, ({ path: file }) => file === entry
      ? { contents: adapted, loader: 'js', resolveDir: path.dirname(file) } : undefined);
  } }]
});
const engine = bundle.outputFiles[0].text;
assert.match(engine, /freshgrid\.trial\.v1\./);
assert.match(engine, /__LANGUAGE_PICKER__/);
assert.doesNotMatch(engine, /chrome\.(storage|runtime|tabs)|\bfetch\s*\(|XMLHttpRequest|sendBeacon|importScripts|new Function\(|\beval\(/);
const script = head + 'export function mount(__LANG__, __STRINGS__, __LANGUAGE_PICKER__, __PRODUCT__) {\n' +
  "const __VERSION__ = '1.0.0';\n" +
  "const __IMAGES__ = { 'mark.svg': '/extensions/freshgrid/assets/mark.svg', 'sample.webp': '/extensions/freshgrid/assets/sample.webp' };\n" +
  engine + '}\n';
const files = new Map([
  ['engine.js', script],
  ['messages.js', head + 'export const messages = {\n' + Object.entries(data)
    .map(([k, v]) => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n};\n'],
  ['fonts.css', '/*\n' + (await text('NOTICE.txt')).replaceAll('*/', '* /') + '\n*/\n' + await text('fonts.css')],
  ['ui.css', await text('ui.css')], ['feed.css', await text('feed.css')]
]);
for (const name of ['mark.svg', 'sample.webp', 'latin.woff2', 'latin-ext.woff2', 'cyrillic.woff2', 'vietnamese.woff2']) {
  const file = 'assets/' + name;
  files.set(file, await archive.file(file).async('nodebuffer'));
}
await mkdir(path.join(dest, 'assets'), { recursive: true });
for (const [file, value] of files) {
  await writeFile(path.join(dest, file), value);
  console.log(file, Buffer.byteLength(value));
}
