/* Checks src/index.html before the app is built: the script parses, and the small
   helpers behave. Run: node tests/check.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
const scripts = html.split('<script>').slice(1).map(s => s.split('</script>')[0]);
assert.strictEqual(scripts.length, 1, 'expected one script in the page');
assert.ok(html.includes('__BUILD__'), 'the build number placeholder is missing');

const mod = { exports: {} };
new Function('module', scripts[0])(mod);
const { cleanName, isTemplate, validClientId, form } = mod.exports;

assert.strictEqual(cleanName('  Ashen   Vale  '), 'Ashen Vale');
assert.strictEqual(cleanName('A/B: "C" & D?'), 'AB C D');
assert.strictEqual(cleanName('x'.repeat(80)).length, 50);
assert.strictEqual(cleanName('...'), '');
assert.ok(isTemplate('Zone Template') && isTemplate('class template ') && !isTemplate('Template notes') && !isTemplate('Zones'));
assert.ok(validClientId('12345678-90ab-cdef-1234-567890abcdef') && !validClientId('nope') && !validClientId(''));
assert.strictEqual(form({ a: 'b c', d: 'e&f' }), 'a=b%20c&d=e%26f');

// the only hosts the page calls must be the two the phone app allows
const hosts = [...html.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map(m => m[1]);
const allowed = new Set(['login.microsoftonline.com', 'graph.microsoft.com', 'microsoft.com']);
hosts.forEach(h => assert.ok(allowed.has(h), 'unexpected host in page: ' + h));
console.log('page checks passed');
