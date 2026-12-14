import assert from 'node:assert/strict';
import test from 'node:test';
import { collectionStops, comparisonCsv, displayNumber } from '../src/lib/collectionStops.mjs';

test('start fresh and exclude a change at the end of the run', () => {
  const result = collectionStops(12000, 60, 5, 3000, 6000);
  assert.equal(result.running, 200);
  assert.deepEqual(result.trials, [
    { interval: 3000, changes: 3, stopped: 15, elapsed: 215 },
    { interval: 6000, changes: 1, stopped: 5, elapsed: 205 },
  ]);
  assert.deepEqual(collectionStops(12001, 60, 5, 3000, 6000).trials.map(t => t.changes), [4, 2]);
});

test('short jobs and identical intervals', () => {
  assert.deepEqual(collectionStops(1, 0.5, 1, 1, 2).trials.map(t => t.changes), [0, 0]);
  const pair = collectionStops(10, 2.5, 1.25, 3, 3).trials;
  assert.equal(pair[0].elapsed, 7.75);
  assert.deepEqual(pair[0], pair[1]);
});

test('continuous change with no extra downtime still consumes surfaces', () => {
  const { trials } = collectionStops(3300, 30, 0, 1500, 1100);
  assert.equal(trials[0].changes, 2);
  assert.equal(trials[1].stopped, 0);
  assert.equal(trials[1].elapsed, 110);
});

test('missing, impossible and non-finite inputs never produce a usable plan', () => {
  for (const invalid of [0, -1, NaN, null, Infinity, '3', undefined, 1.4, 1e30]) {
    assert.equal(collectionStops(invalid, 50, 0, 1, 2), null);
    assert.equal(collectionStops(1000, 50, 0, 1, invalid), null);
  }
  for (const speed of [0, -1, NaN, Infinity, Number.MIN_VALUE]) {
    assert.equal(collectionStops(100, speed, 1, 10, 20), null);
  }
  for (const loss of [-1, NaN, Infinity, Number.MAX_VALUE]) {
    assert.equal(collectionStops(100, 1, loss, 10, 20), null);
  }
});

test('CSV keeps numbers separate from formatted UI and includes both trials', () => {
  const csv = comparisonCsv(collectionStops(12000, 60, 5, 3000, 6000));
  assert.deepEqual(csv.trim().split('\r\n').slice(1), [
    'A,12000,60,5,3000,3,200,15,215', 'B,12000,60,5,6000,1,200,5,205',
  ]);
  assert.equal(displayNumber(0.001), '<0.01');
  assert.equal(displayNumber(1/3), '0.33');
});
