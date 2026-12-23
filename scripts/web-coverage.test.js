import test from 'node:test';
import assert from 'node:assert/strict';
import { webCoverage, coverageLabel, centerLabel } from '../src/lib/webCoverage.mjs';

test('equal drift and no drift both center the working span', () => {
  assert.deepEqual(webCoverage(1000, 5, 5), { span: 1010, fixed: 1010, offset: 0 });
  assert.deepEqual(webCoverage(400, 0, 0), { span: 400, fixed: 400, offset: 0 });
  assert.equal(centerLabel(0), 'On the machine centerline');
});

test('the center follows the larger excursion by half the difference', () => {
  assert.deepEqual(webCoverage(1000, 5, 15), { span: 1020, fixed: 1030, offset: 5 });
  assert.deepEqual(webCoverage(1000, 15, 5), { span: 1020, fixed: 1030, offset: -5 });
  assert.equal(centerLabel(-5), '5 mm left of center');
  assert.equal(centerLabel(5), '5 mm right of center');
});

test('one edge and half-step offsets are not rounded out of the drawing', () => {
  assert.deepEqual(webCoverage(23.51, 0, 0.01), { span: 23.52, fixed: 23.53, offset: 0.005 });
  assert.equal(coverageLabel(1020.5), '1,020.5 mm');
  assert.equal(centerLabel(0.005), '0.005 mm right of center');
});

test('a shifted span reaches both extremes and a fixed span never falls short', () => {
  for (const width of [1, 19.25, 800, 1950]) {
    for (const left of [0, 5, 20.5]) {
      for (const right of [0, 2, 13.75]) {
        const { span, fixed, offset } = webCoverage(width, left, right);
        assert.equal(offset - span / 2, -width / 2 - left);
        assert.equal(offset + span / 2, width / 2 + right);
        assert.ok(fixed / 2 >= width / 2 + Math.max(left, right));
      }
    }
  }
});

test('reject missing, out-of-range, nonnumeric and over-precise dimensions', () => {
  for (const v of [undefined, null, '', NaN, Infinity, -1, 0.001, 1000000]) {
    assert.equal(webCoverage(v, 1, 2), null);
    assert.equal(webCoverage(1, v, 2), null);
    assert.equal(webCoverage(1, 2, v), null);
  }
  assert.equal(webCoverage(0, 0, 0), null);
});
