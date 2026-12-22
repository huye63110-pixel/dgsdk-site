import test from 'node:test';
import assert from 'node:assert/strict';
import { checks, evaluateCheck } from '../src/lib/guide-checks.js';

const example = kind => evaluateCheck(kind, checks[kind].inputs.map(([, value]) => value));

test('a drifting web can exceed the fixed centered width on either side', () => {
  assert.match(example('width'), /534 mm.+3 mm right.+540 mm/);
  assert.match(evaluateCheck('width', [520, 10, 4]), /534 mm.+3 mm left.+540 mm/);
  assert.match(evaluateCheck('width', [420, 0, 0]), /420 mm.+nominal centerline.+420 mm/);
  assert.match(evaluateCheck('width', [420, 10, 10]), /440 mm.+nominal centerline.+440 mm/);
  assert.match(evaluateCheck('width', [35.125, 1.003, 1.002]), /37.13 mm.+0.0005 mm left.+37.131 mm/);
});

test('exposure is compared to the slower polarity without averaging or a pass claim', () => {
  assert.match(example('timing'), /negative.+1.3 s.+0.05 s shorter/);
  assert.match(evaluateCheck('timing', [2.2, 1.7, 1.64]), /positive.+1.7 s.+0.5 s longer/);
  assert.match(evaluateCheck('timing', [1.3, 1.2, 1.3]), /negative.+no margin/);
  assert.match(evaluateCheck('timing', [1.3, 1.3, 1.3]), /Both readings.+no margin/);
  assert.match(evaluateCheck('timing', [1.299, 1.3, 1.3]), /Both readings.+0.001 s shorter/);
});

test('normalizes two runs with different lengths and allows zero faults', () => {
  assert.match(example('picks'), /run A averages 6 and run B averages 8\./);
  assert.match(evaluateCheck('picks', [3, 1, 1_000_000, 1]), /333\.333 and run B averages 0\.001/);
  assert.match(evaluateCheck('picks', [50, 0, 25, 25]), /averages 0 and run B averages 1000/);
});

test('rejects impossible double picks and partially entered feeds', () => {
  for (const data of [[0,0,1,0],[1,0,0,0],[1,2,3,2],[8,1,9,10],[1,-1,1,0],[3,1.5,4,1],[1,0,1.5,0],[1,0,NaN,0],[1000001,1,3,0]]) {
    assert.match(evaluateCheck('picks', data), /^Enter/);
  }
});

test('rejects missing, out-of-range and overly precise readings', () => {
  for (const kind of Object.keys(checks)) {
    for (const value of [NaN, 0, -1, 1e-11, 0.0001, 1.0001, 1000001, Infinity, -Infinity]) {
      assert.match(evaluateCheck(kind, [value, 1, 1]), /^Enter/);
    }
    assert.match(evaluateCheck(kind, [1, 2]), /^Enter/);
    assert.match(evaluateCheck(kind, [1, 2, 3, 4]), /^Enter/);
    assert.match(evaluateCheck(kind, [1, -1, 2]), /^Enter/);
    assert.match(evaluateCheck(kind, [1, 2, NaN]), /^Enter/);
  }
  assert.match(evaluateCheck('timing', [0.001, 0.001, 0]), /^Enter/);
  assert.match(evaluateCheck('timing', [0.001, 0.001, 0.001]), /no margin/);
});
