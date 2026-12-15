import vm from 'node:vm';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { relative, readText, walkFiles } from './lib.mjs';

const htmlFiles = walkFiles().filter(file => file.endsWith('.html'));
const expected = new Map([
  ['script-src', ["'self'"]],
  ['style-src', ["'self'"]],
  ['style-src-attr', ["'unsafe-hashes'"]]
]);
function recordHash(directive, code) {
  const hash = createHash('sha256').update(code.replace(/\r\n?/g, '\n')).digest('base64');
  expected.get(directive).push("'sha256-" + hash + "'");
}
const inlineScriptPattern = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let checked = 0;

for (const file of htmlFiles) {
  const html = readText(relative(file));
  assert.doesNotMatch(html, /<[^>]+\son\w+\s*=/i, 'Use an event listener in ' + relative(file));
  for (const [, style] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    recordHash('style-src', style);
  }
  for (const [, , style] of html.matchAll(/\sstyle=(["'])(.*?)\1/gi)) recordHash('style-src-attr', style);
  for (const match of html.matchAll(inlineScriptPattern)) {
    const code = match[1].trim();
    if (!code) continue;
    recordHash('script-src', match[1]);
    new vm.Script(code, { filename: `${relative(file)}:inline-script` });
    checked += 1;
  }
}

const policy = readText('scripts/deployment/_headers').match(/Content-Security-Policy: (.+)/)[1];
const directives = new Map(policy.split(';').map(rule => {
  const [name, ...values] = rule.trim().split(/\s+/);
  return [name, new Set(values)];
}));
for (const [directive, sources] of expected) {
  assert.deepEqual(directives.get(directive), new Set(sources), 'Review hashes for ' + directive);
}
assert.deepEqual(directives.get('default-src'), new Set(["'self'"]));
assert.deepEqual(directives.get('form-action'), new Set(["'self'", 'https://formspree.io']));
assert.deepEqual(directives.get('connect-src'), new Set(["'self'", 'https://api.github.com']));
console.log(`Checked ${checked} inline script(s) and the static content security policy.`);
