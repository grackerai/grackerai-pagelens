import assert from 'node:assert/strict';
import './summarize.js';

const w = globalThis.SummarizeThisPage;

// prompt template + encoding
const url = w.providerUrl('chatgpt', 'https://ex.com/a?b=1', 'Post', 'Summarize {url} ({title})');
assert.equal(url, 'https://chatgpt.com/?hints=search&q=Summarize%20https%3A%2F%2Fex.com%2Fa%3Fb%3D1%20(Post)');

// every advertised provider resolves and ships a brand mark
for (const key of w.order) {
  assert.ok(w.providerUrl(key, 'https://ex.com', 't').startsWith('https://'), key);
  assert.match(w.svg(key), /^<svg class="ico".*<path[^>]*\sd="M/s, key);
}
assert.equal(w.providerUrl('nope', 'https://ex.com', 't'), null);

// every variant has a rule (pill is the base .btn rule, the rest override it)
for (const v of w.variants) {
  if (v !== 'pill') assert.ok(w.css.includes('.v-' + v + '{'), v);
}

// every effect has a rule, and each keyframes name it animates is defined
for (const fx of w.effects) {
  if (fx === 'none') continue;
  assert.match(w.css, new RegExp('\\.fx-' + fx + '(::(before|after))?\\{'), fx);
}
for (const [, name] of w.css.matchAll(/animation:(?:\s|\S)*?([a-z]+) [\d.]+s/g)) {
  assert.ok(w.css.includes('@keyframes ' + name + '{'), 'missing @keyframes ' + name);
}

// stops carry every colour they were given, evenly spread
assert.equal(w.fxStops('trail', ['#111', '#222', '#333']), '#111 60%,#222 78%,#333 96%');
// a single colour lands on the end stop instead of dividing by zero
assert.equal(w.fxStops('trail', ['#abc']), '#abc 96%');
// the ring repeats its first colour so the seam is invisible
assert.ok(w.fxStops('ring', ['#a', '#b']).endsWith('#a 100%'));
assert.deepEqual(w.parseColors('', '#5b5bd6'), ['#5b5bd6', '#ffffff']);
assert.deepEqual(w.parseColors(' #a , ,#b ', '#000'), ['#a', '#b']);

// The rotating angle must be substituted where the animation runs (::before), not
// baked into a host-level custom property, or the trail would sit still.
assert.ok(!w.css.includes('--stp-img'));
assert.ok(w.css.includes('conic-gradient(from var(--stp-a,0deg),transparent 0 55%,var(--stp-stops)'));

// thickness and speed are read from tokens, so overriding them reaches every effect
assert.ok(w.css.includes('var(--stp-w,2px)'));
for (const fx of w.effects) {
  if (fx !== 'none') assert.ok(w.css.includes('var(--stp-stops)') , fx);
}
for (const d of ['3s', '2.2s', '2.6s', '1.9s']) assert.ok(w.css.includes('var(--stp-dur,' + d + ')'), d);

// accent hex -> rgb triplet, with a fallback for anything unparseable
assert.equal(w.accentRgb('#2563eb'), '37,99,235');
assert.equal(w.accentRgb('fff'), '255,255,255');
assert.equal(w.accentRgb('rebeccapurple'), '37,99,235');

// preset position uses the offset on both edges
const bl = w.positionStyle({ ...w.defaults, position: 'bottom-left', offset: '30px' });
assert.match(bl, /bottom:30px;/);
assert.match(bl, /left:30px;/);

// custom x/y wins over the preset
const custom = w.positionStyle({ ...w.defaults, position: 'bottom-right', x: '10vw', y: '80vh' });
assert.match(custom, /left:10vw;top:80vh;/);
assert.doesNotMatch(custom, /right:/);

// unknown anchor falls back instead of emitting empty CSS
assert.match(w.positionStyle({ ...w.defaults, position: 'nowhere' }), /bottom:24px;right:24px;/);

console.log('ok');
