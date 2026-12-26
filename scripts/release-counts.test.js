import test from 'node:test';
import assert from 'node:assert/strict';
import { releaseCounts, releaseExamples } from '../src/lib/releaseCounts.mjs';

test('retained covers miss the deadline but never pass the meter', () => {
  assert.deepEqual(releaseCounts(releaseExamples[0]), {
    attempts: 50, dropped: 40, missedDeadline: 10, unmeasuredDrops: 0, minUnmeasuredOnTime: 0,
  });
});

test('the ESD guide example puts a lower bound on missed on-time readings', () => {
  assert.deepEqual(releaseCounts(releaseExamples[1]), {
    attempts: 100, dropped: 97, missedDeadline: 7, unmeasuredDrops: 6, minUnmeasuredOnTime: 2,
  });
});

test('the meter can miss only late drops, or record no covers at all', () => {
  assert.equal(releaseCounts(['9', '4', '3', '2', '5']).minUnmeasuredOnTime, 0);
  assert.equal(releaseCounts(['9', '4', '3', '2', '0']).minUnmeasuredOnTime, 4);
  assert.deepEqual(releaseCounts(['9', '0', '0', '9', '0']), {
    attempts: 9, dropped: 0, missedDeadline: 9, unmeasuredDrops: 0, minUnmeasuredOnTime: 0,
  });
});

test('non-counts and zero attempts never show a result', () => {
  for (const value of ['', ' ', '-1', '0.1', '3.0', '1e2', '+7', '9,000', '9007199254740992']) {
    const result = releaseCounts(['9', '4', value, '2', '0']);
    assert.ok(result.invalid[2], value);
    assert.equal(result.dropped, undefined);
  }
  assert.ok(releaseCounts(['0', '0', '0', '0', '0']).invalid[0]);
  assert.ok(releaseCounts(['1', '1', '0', '0']).error);
});

test('both undercounting and double counting are flagged', () => {
  for (const n of ['2', '4']) {
    assert.match(releaseCounts([n, '1', '1', '1', '2']).error, /add up to 3/);
  }
  assert.ok(releaseCounts(['3', '1', '1', '1', '3']).invalid[4]);
  assert.ok(releaseCounts(['2', '0', '0', '2', '1']).invalid[4]);
});

test('the lower bound matches every feasible assignment of readings in small trials', () => {
  for (let onTime = 0; onTime <= 8; onTime++) {
    for (let late = 0; late <= 8; late++) {
      for (let valid = 0; valid <= onTime + late; valid++) {
        const possible = [];
        for (let measuredLate = 0; measuredLate <= late; measuredLate++) {
          const measuredOnTime = valid - measuredLate;
          if (measuredOnTime >= 0 && measuredOnTime <= onTime) possible.push(onTime - measuredOnTime);
        }
        const values = [onTime + late + 1, onTime, late, 1, valid];
        const result = releaseCounts(values.map(String));
        assert.equal(result.minUnmeasuredOnTime, Math.min(...possible));
        assert.equal(result.unmeasuredDrops + valid + 1, result.attempts);
      }
    }
  }
});
