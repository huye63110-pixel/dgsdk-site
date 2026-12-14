import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bulkRelaxation, secondsText, percentText } from '../src/lib/bulkRelaxation.mjs';

test('article example in pico units, at one and two time constants', () => {
  const r = bulkRelaxation(30, 10, 3);
  assert.equal(r.tau, 3);
  assert.equal(secondsText(r.toTen), '6.908 s');
  assert.equal(percentText(r.remaining, 3), '36.8%');
  assert.equal(percentText(bulkRelaxation(30, 10, 6).remaining, 6), '13.5%');
  assert.equal(percentText(bulkRelaxation(30, 10, r.toTen).remaining, r.toTen), '10.0%');
});
test('consistent ratios and zero elapsed time', () => {
  const scaled = bulkRelaxation(0.3, 0.1, 0);
  assert.ok(Math.abs(scaled.tau - 3) < 1e-12);
  assert.equal(secondsText(scaled.tau), '3 s');
  assert.equal(secondsText(scaled.toTen), secondsText(bulkRelaxation(30, 10, 0).toTen));
  assert.equal(percentText(bulkRelaxation(5, 4, 0).remaining, 0), '100%');
  assert.equal(bulkRelaxation(30, 20, 3).tau, 1.5);
});
test('very fast and slow decay are distinguished from exact endpoints', () => {
  assert.equal(secondsText(0.00001), '1.00e-5 s');
  assert.equal(percentText(bulkRelaxation(1, 10000, 5).remaining, 5), '<0.1%');
  assert.equal(percentText(bulkRelaxation(10000, 1, 0.01).remaining, 0.01), '>99.9%');
});
test('reject missing and invalid material inputs and numerical overflows', () => {
  for (const n of [null, '3', NaN, Infinity, 0, -1]) {
    assert.equal(bulkRelaxation(n, 2, 3), null);
    assert.equal(bulkRelaxation(2, n, 3), null);
    if (n !== 0) assert.equal(bulkRelaxation(1, 2, n), null);
  }
  assert.equal(bulkRelaxation(1, Number.MIN_VALUE, 3), null);
  assert.equal(bulkRelaxation(Number.MIN_VALUE, 100, 3), null);
});
