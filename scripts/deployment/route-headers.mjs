import assert from 'node:assert/strict';

// Mirror the four exact Cloudflare exceptions in local and deployed tests.
export function routeHeaders(rules, route) {
  const local = /^\/extensions\/(?:(?:de|uk|vi)\/)?soundcheck\/$/.test(route);
  const scope = local ? route : '/*';
  const lines = rules.replaceAll('\r','').split('\n\n').find(group=>group.startsWith(scope+'\n'));
  assert.ok(lines, 'Missing header rule for '+scope);
  const fields = ['Permissions-Policy','Content-Security-Policy'];
  const headers = {};
  for (const field of fields) {
    if (local) assert.ok(lines.includes('  ! '+field+'\n'));
    const value = lines.split('\n').find(line=>line.startsWith('  '+field+': '));
    assert.ok(value, 'Missing '+field+' for '+scope);
    headers[field] = value.slice(field.length+4);
  }
  if (local) {
    assert.ok(headers['Content-Security-Policy'].includes("connect-src 'none'"));
    assert.ok(headers['Content-Security-Policy'].includes("form-action 'none'"));
    assert.ok(headers['Permissions-Policy'].includes('microphone=(self)'));
  } else assert.ok(headers['Permissions-Policy'].includes('microphone=()'));
  return headers;
}
