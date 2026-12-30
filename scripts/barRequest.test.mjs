import test from 'node:test';
import assert from 'node:assert/strict';
import { saveBarRequest, takeBarRequest } from '../src/lib/barRequest.mjs';

function withStorage(t) {
  const saved = new Map();
  const original = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      getItem: key => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
      removeItem: key => saved.delete(key),
    },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'sessionStorage', original);
    else delete globalThis.sessionStorage;
  });
  return saved;
}

test('keep edited values, including zero, but leave sample values out of the inquiry', t => {
  const store = withStorage(t);
  for (const values of [[610.25, 0, 5.5], [null, 0, null], [180, null, null]]) {
    assert.equal(saveBarRequest(values), true);
    assert.deepEqual(takeBarRequest(), values);
    assert.equal(takeBarRequest(), null);
    assert.equal(store.size, 0);
  }
});

test('reject invalid sizes and remove expired, future or corrupt transfers', t => {
  const store = withStorage(t);
  const valid = [650, 1, 0];
  const invalid = [[null, null, null], [0, 1, 0], ['650', 0, 0], [651, -1, 0],
    [800, 0.123, 1], [9999999, 1, 0], [800, 1, 2, 'secret'], [800], null];
  for (const values of invalid) assert.equal(saveBarRequest(values), false);
  assert.equal(store.size, 0);
  saveBarRequest(valid);
  const key = store.keys().next().value;
  for (const data of [
    '{', ...invalid.map(values => JSON.stringify({ values, created: Date.now() })),
    JSON.stringify({ values: valid, created: Date.now() - 120001 }),
    JSON.stringify({ values: valid, created: Date.now() + 60000 }),
    JSON.stringify({ values: valid }),
  ]) {
    store.set(key, data);
    assert.equal(takeBarRequest(), null);
    assert.equal(store.size, 0);
  }
});

test('blocked storage leaves manual selection available', t => {
  withStorage(t);
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, get() { throw Error('blocked'); } });
  assert.equal(saveBarRequest([650, 1, 0]), false);
  assert.equal(takeBarRequest(), null);
});
