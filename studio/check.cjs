// Check the published gallery against the reviewed entries. No network calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const projects = require('./projects.json');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const readme = read('README.md');
const merged = readme.split('## Open pull requests')[0];
const count = projects.length;
const repos = new Set(projects.map((p) => p[3]));
assert.ok(merged.includes('## ' + count + ' merged PRs in ' + repos.size + ' projects'));
assert.equal(new Set(projects.map((p) => p[0])).size, count, 'Duplicate card identifier');
const expected = new Set(projects.map(([, , , repo, number]) => 'https://github.com/' + repo + '/pull/' + number));
assert.equal(expected.size, count, 'Duplicate pull request');

const cards = Array.from(merged.matchAll(/<a href="(https:\/\/github\.com\/[^"]+\/pull\/\d+)"><picture>/g), (m) => m[1]);
const rows = Array.from(merged.matchAll(/^\| \[[^\]]+\]\((https:\/\/github\.com\/[^)]+\/pull\/\d+)\)/gm), (m) => m[1]);
for (const links of [cards, rows]) {
  assert.equal(links.length, count);
  assert.deepEqual(new Set(links), expected);
}
for (const [, file] of readme.matchAll(/(?:srcset|src)="(media\/[^"]+)"/g)) {
  assert.ok(fs.statSync(path.join(root, file)).isFile(), file);
}
for (const name of ['festival.svg', 'festival-still.svg']) {
  assert.equal(read('media/works/' + name).split('class="bob"').length - 1, count, name);
}
const art = 'media/works/';
const docs = read('studio/README.md');
for (const name of fs.readdirSync(path.join(root, art))) {
  if (!name.endsWith('.svg')) continue;
  assert.ok(readme.includes(art + name) || docs.includes(art + name), 'Unused image ' + name);
  const svg = read(art + name);
  assert.doesNotMatch(svg, /<(?:script|foreignObject)\b|(?:xlink:)?href="(?!#)/i, name);
  if (!svg.includes('@keyframes')) continue;
  const still = read(art + name.replace(/\.svg$/, '-still.svg'));
  assert.doesNotMatch(still, /@keyframes|<animate/i, name);
  assert.equal(svg.split('</style>')[1], still.split('</style>')[1], name);
}
console.log(count + ' linked pull requests and lanterns. All profile assets checked.');
