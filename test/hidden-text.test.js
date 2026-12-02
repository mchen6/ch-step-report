'use strict';
// lib/hidden-text.js is a copy of the runtime's rule (a part takes no dependency on the runtime): held here to the runtime's
// class and to what the runtime's own line() makes of the same text.
const test = require('node:test');
const assert = require('node:assert');
const hiddenText = require('../lib/hidden-text');

test('the hidden class is the runtime\'s own (lib/conditions-why.json hiddenClass)', () => {
  assert.strictEqual(hiddenText.HIDDEN_CLASS, require('countinghouse/lib/conditions-why.json').hiddenClass);
});

// every kind the runtime keeps or cleans: a ZWJ emoji sequence, a keycap and a heart with VS-16, a skin tone, a Persian word with
// its ZWNJ, an Indic word with a ZWJ, the England flag and a forged tag flag, bidi overrides and isolates, a zero-width space,
// tag text, controls, a soft hyphen, fillers, a lone surrogate
const CORPUS = [
  'plain name', 'fam \u{1f468}\u200d\u{1f469}\u200d\u{1f467}', '1\ufe0f\u20e3 keycap', 'love \u2764\ufe0f', 'wave \u{1f44b}\u{1f3fd}\u200d',
  '\u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u0645', '\u0915\u094d\u200d\u0937', '\u{1f3f4}\u{e0067}\u{e0062}\u{e0065}\u{e006e}\u{e0067}\u{e007f}',
  '\u{1f3f4}\u{e0069}\u{e0067}\u{e006e}\u{e006f}\u{e0072}\u{e0065}\u{e007f}', 'test\u202e(24)\u202c', 'docs\u2066 \u2069site', 'a\u200bb',
  'Run\u{e0049}\u{e0067}\u{e006e}', 'a\u0007b\u001b[0m', 'soft\u00adhyphen', '\u3164\u115f filler', 'lone \ud800 half', '\u200d\u200c',
  'emoji\u200d', '\u200dlead', 'x\ufe0fy', 'ZWNJ\u200c\u0628'
];
test('line() makes of every text what the runtime\'s own line() makes of it', () => {
  const runtime = require('countinghouse/lib/client-text');
  for (const text of CORPUS) assert.strictEqual(hiddenText.line(text), runtime.line(text), JSON.stringify(text));
  // (the control: the corpus has text both keep and text both clean)
  assert.ok(CORPUS.some((t) => hiddenText.line(t) === t && hiddenText.ANY_HIDDEN.test(t)), 'something kept');
  assert.ok(CORPUS.some((t) => hiddenText.line(t) !== t), 'something cleaned');
});

test('without() takes out every character of the class, none kept', () => {
  assert.strictEqual(hiddenText.without('ops@example.c\u200bom'), 'ops@example.com');
  assert.strictEqual(hiddenText.without('fam \u{1f468}\u200d\u{1f469}'), 'fam \u{1f468}\u{1f469}');
});
