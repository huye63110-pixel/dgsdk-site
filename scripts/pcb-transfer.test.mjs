import test from 'node:test';
import assert from 'node:assert/strict';
import { pcbSamples, pcbTransfer } from '../src/lib/pcbTransfer.mjs';

test('one zone at three stations, including the fiber illustration', () => {
  assert.deepEqual(pcbTransfer(pcbSamples[0]).labels, ['9 fewer', '4 more', '5 fewer']);
  assert.deepEqual(pcbTransfer(pcbSamples[1]).labels, ['2 fewer', '1 more', '1 fewer']);
  assert.deepEqual(pcbTransfer(['12','3','14']).changes, [-9, 11, 2]);
});

test('a measured zero is a count, and a tie does not identify the particles', () => {
  assert.deepEqual(pcbTransfer(['0','2','0']).labels, ['2 more', '2 fewer', 'Same count']);
  assert.deepEqual(pcbTransfer(['0','0','0']).changes, [0, 0, 0]);
});

test('no result with missing, fractional, unsafe or non-count values', () => {
  for (const value of ['', ' ', 'N/A', '-1', '2.3', '1e3', '9007199254740992']) {
    const result = pcbTransfer(['12', value, '7']);
    assert.deepEqual(result.invalid, [false, true, false]);
    assert.equal(result.labels, undefined);
  }
  assert.ok(pcbTransfer(['4', '5']).error);
  assert.ok(pcbTransfer(['4', '5', '6', '7']).error);
});
