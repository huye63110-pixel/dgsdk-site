// Entries follow the five count columns of pickup-release-trial.csv.
export const releaseExamples = [
  ['50', '40', '0', '10', '40'],
  ['100', '93', '4', '3', '91'],
];

export function releaseCounts(entries) {
  const invalid = entries.map((entry, i) => {
    const count = Number(entry);
    return !/^\d+$/.test(entry) || !Number.isSafeInteger(count) || (i === 0 && count === 0);
  });
  if (entries.length !== 5 || invalid.some(Boolean)) {
    return { invalid, error: 'Enter whole counts in all five boxes. Use at least one attempt and enter 0 where none occurred.' };
  }

  const [attempts, onTime, late, retained, valid] = entries.map(Number);
  const dropped = onTime + late;
  const total = dropped + retained;
  if (total !== attempts) {
    const error = Number.isSafeInteger(total)
      ? `The three release outcomes add up to ${total}. Check them against ${attempts} attempted transfers.`
      : 'The outcome counts exceed the number of attempts.';
    return { invalid: [true, true, true, true, false], error };
  }
  if (valid > dropped) {
    return { invalid: [false, false, false, false, true], error: `Only ${dropped} dropped. Count at most one valid reading per drop. Exclude covers that stayed on the pad.` };
  }

  return {
    attempts,
    dropped,
    missedDeadline: late + retained,
    unmeasuredDrops: dropped - valid,
    // Even if every late drop went unmeasured, the rest must have been on time.
    minUnmeasuredOnTime: Math.max(0, onTime - valid),
  };
}
