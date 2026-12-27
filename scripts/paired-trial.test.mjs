import test from 'node:test';
import assert from 'node:assert/strict';
import { examples, pairedTrial } from '../src/lib/paired-trial.mjs';

test('matches each lighting mode to its own starting count', () => {
  const result = pairedTrial('lighting', examples.lighting);
  assert.equal(result.result, 'Bright field fell by 1 (50%). Dark field fell by 1 (25%).');
  assert.match(result.note, /displaced/);
  const mixed = pairedTrial('lighting', ['4', '1', '2', '3']);
  assert.match(mixed.result, /fell by 3 \(75%\).*rose by 1 \(50%\)/);
  assert.match(mixed.note, /disagree/);
  assert.match(pairedTrial('lighting', [5, 5, 4, 4]).note, /same marks/);
  assert.match(pairedTrial('lighting', [3, 4, 1, 3]).note, /handling/);
});

test('does not turn a missing baseline or tiny change into a removal claim', () => {
  const zero = pairedTrial('lighting', [0, 0, 0, 2]);
  assert.match(zero.result, /stayed at 0.+from 0 to 2/);
  assert.doesNotMatch(zero.result, /NaN|Infinity|%/);
  assert.match(pairedTrial('lighting', [1, 0, 10, 0]).result, /100%/);
  const near = pairedTrial('lighting', [5000, 4999, 5000, 1]).result;
  assert.match(near, /under 0.1%/);
  assert.match(near, /over 99.9%/);
});

test('tracks the guide even when the booth side changes', () => {
  assert.match(pairedTrial('paint', examples.paint).result, /A1 and A2.+usual guide/);
  assert.match(pairedTrial('paint', [1, 2, 6, 7]).result, /B1 and B2.+cleaned guide/);
});

test('checks the correct booth side in a crossover with either order of counts', () => {
  // The guide totals (13 vs 6) can hide a repeated booth-side difference.
  assert.match(pairedTrial('paint', [11, 2, 2, 4]).result, /A1 and B2.+left/);
  assert.match(pairedTrial('paint', [6, 1, 3, 4]).result, /A1 and B2.+left/);
  assert.match(pairedTrial('paint', [0, 4, 9, 6]).result, /B1 and A2.+right/);
});

test('a tie in either pair prevents a directional conclusion', () => {
  for (const counts of [[0, 0, 0, 0], [5, 5, 4, 3], [5, 2, 4, 4]]) {
    assert.match(pairedTrial('paint', counts).note, /no consistent difference/);
  }
});

test('a missing observation differs from a measured zero', () => {
  for (const kind of ['lighting', 'paint']) {
    assert.equal(pairedTrial(kind, ['0', '0', '1', '2']).invalid, undefined);
    for (const bad of ['', ' ', '1e2', '1.1', '-3', 'abc', '9007199254740992', NaN, null]) {
      assert.deepEqual(pairedTrial(kind, [0, bad, 1, 3]).invalid, [false, true, false, false]);
    }
  }
  assert.throws(() => pairedTrial('paint', [1,2]));
  assert.throws(() => pairedTrial('other', [1,2,3,4]));
});
