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

// codes, index matching and colours
const { escapeHtml, hasCode, cleanCode, nextCode, indexMatches, colorPair } = mod.exports;
assert.strictEqual(escapeHtml('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
assert.ok(hasCode('Q0001 - The Fall') && hasCode('cl02 - Rogue') && !hasCode('Act 12 - Later') && !hasCode('Quest Index') && !hasCode('Q0001'));
assert.strictEqual(cleanCode(' q '), 'Q'); assert.strictEqual(cleanCode('Q1'), ''); assert.strictEqual(cleanCode('toolong'), '');
assert.strictEqual(nextCode(['Q0001 - A', 'Q0013 - B', 'TEMPLATE - Quest', 'Quest Index'], '').code, 'Q0014');
assert.strictEqual(nextCode(['Q0001 - A', 'D01 - X', 'D02 - Y'], '').code, 'D03');
assert.strictEqual(nextCode(['Q0001 - A'], 'd').code, 'D0001');
assert.strictEqual(nextCode(['Q0999 - A'], 'Q').code, 'Q1000');
assert.strictEqual(nextCode(['Overview', 'Layout'], ''), null);
assert.ok(indexMatches('Quest Index', 'Quest') && indexMatches('Zone List', 'Zone') && indexMatches('Family List', 'Creature Family') && indexMatches('Class List', 'Class'));
assert.ok(!indexMatches('Family List', 'Creature') && !indexMatches('Quest Chains', 'Quest') && !indexMatches('Roster List', 'Companion') && !indexMatches('List', 'List'));
assert.deepStrictEqual(colorPair('0a'), { attr: '0A', bg: '#0c0c0c', fg: '#16c60c' });
assert.strictEqual(colorPair('').attr, '07'); assert.strictEqual(colorPair('A').attr, '0A');
assert.strictEqual(colorPair('00'), null); assert.strictEqual(colorPair('zz'), null);
console.log('helper checks passed');
