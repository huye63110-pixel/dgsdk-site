import assert from 'node:assert/strict';
import test from 'node:test';
import { peelExample, peelCounts, displayRate } from '../src/lib/peelCounts.mjs';

test('the article example separates lifts from jumps on unequal runs', () => {
  assert.deepEqual(peelExample.map(peelCounts), [{ lifts: 4, jumps: 1 }, { lifts: 4, jumps: 3 }]);
});
test('one pocket can leave only once', () => {
  assert.deepEqual(peelCounts(['2', '1', '1']), { lifts: 500, jumps: 500 });
  assert.deepEqual(peelCounts(['2', '2', '1']).invalid, [false, true, true]);
  assert.deepEqual(peelCounts(['1', '0', '0']), { lifts: 0, jumps: 0 });
});
test('missing values, invalid counts and zero exposure never yield a rate', () => {
  for (const val of ['', ' ', '1,000', '1.5', '1e3', '-1', '9007199254740992', undefined]) {
    assert.equal(peelCounts(['100', val, '0']).invalid[1], true);
  }
  assert.equal(peelCounts(['0', '0', '0']).invalid[0], true);
});
test('a rare event stays visible even below display precision', () => {
  assert.equal(displayRate(0), '0');
  assert.equal(displayRate(1000), '1,000');
  assert.equal(displayRate(peelCounts(['1000000', '1', '999999']).lifts), '<0.01');
  assert.equal(displayRate(peelCounts(['1000000', '1', '999999']).jumps), '>999.99');
  assert.equal(displayRate(peelCounts(['3', '1', '0']).lifts), '333.33');
});
