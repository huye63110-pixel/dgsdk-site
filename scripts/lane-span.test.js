import test from 'node:test';
import assert from 'node:assert/strict';
import { laneSpan } from '../src/lib/laneSpan.js';

test('two lanes include the gap and need extra width at an offset bracket', () => {
  const plan = laneSpan([40, 220, 260, 440, 260]);
  assert.deepEqual([plan.movable, plan.midpoint, plan.fixed, plan.extra], [400, 240, 440, 40]);
  assert.equal(plan.diagram['--first-start'], '0%');
  assert.equal(laneSpan([40, 220, 260, 440, 220]).fixed, 440);
});
test('a centered bracket and touching lanes need no extra coverage', () => {
  const plan = laneSpan([0, 100, 100, 200, 100]);
  assert.equal(plan.fixed, 200);
  assert.equal(plan.extra, 0);
  assert.equal(plan.midpoint, 100);
  assert.equal(plan.diagram['--span'], '100%');
});
test('fractional positions preserve a half step and changing the datum preserves spans', () => {
  const plan = laneSpan([0.01, 0.55, 0.85, 1, 0.5]);
  assert.deepEqual([plan.movable, plan.midpoint, plan.fixed, plan.extra], [0.99, 0.505, 1, 0.01]);
  const moved = laneSpan([20.01, 20.55, 20.85, 21, 20.5]);
  assert.deepEqual(moved.diagram, plan.diagram);
  assert.equal(moved.midpoint, 20.505);
});
test('no valid span for an empty, inverted or overlapping lane or invalid measurement', () => {
  for (const args of [[], [1,2,3,4], [0,0,3,4,2], [1,2,5,4,2], [1,3,2,5,4],
    ...[-1, NaN, null, '', 4.501, 1000000.01, Infinity].map(v => [1,2,3,4,v])]) {
    assert.ok(laneSpan(args).error);
    assert.equal(laneSpan(args).fixed, undefined);
  }
});
test('an invalid drawing identifies only the affected edge inputs', () => {
  assert.deepEqual(laneSpan([4, 4, 7, 9, 5]).invalid, [0, 1]);
  assert.deepEqual(laneSpan([1, 3, 7, 5, 5]).invalid, [2, 3]);
  assert.deepEqual(laneSpan([4, 3, 7, 5, 5]).invalid, [0, 1, 2, 3]);
  assert.deepEqual(laneSpan([1, 4, 3, 5, 5]).invalid, [1, 2]);
  assert.equal(laneSpan([1, 4, 4, 5, 5]).invalid, undefined);
});
test('both outer edges stay covered, including when the fixed center falls outside both lanes', () => {
  for (const x of [0, 10, 50, 95, 130, 1000000]) {
    const plan = laneSpan([10, 30, 60, 95, x]);
    assert.ok(x - plan.fixed / 2 <= 10 && x + plan.fixed / 2 >= 95);
    assert.ok(x - plan.fixed / 2 === 10 || x + plan.fixed / 2 === 95);
    for (const value of Object.values(plan.diagram)) assert.ok(parseFloat(value) >= 0 && parseFloat(value) <= 100);
  }
});
