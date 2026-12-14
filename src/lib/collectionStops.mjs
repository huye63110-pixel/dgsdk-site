// Distances are measured in whole metres. The first collection surface is fresh.
// A change at the end of the job does not delay this job.
export function collectionStops(length, speed, minutes, first, second) {
  if (![length, first, second].every(n => Number.isSafeInteger(n) && n > 0)
    || !Number.isFinite(speed) || speed <= 0 || !Number.isFinite(minutes) || minutes < 0) {
    return null;
  }
  const running = length / speed;
  const trials = [first, second].map(interval => {
    const changes = Math.floor((length - 1) / interval);
    const stopped = changes * minutes;
    return { interval, changes, stopped, elapsed: running + stopped };
  });
  if (running <= 0 || !trials.every(t => Number.isFinite(t.elapsed))) return null;
  return { length, speed, minutes, running, trials };
}

export function displayNumber(n) {
  if (n > 0 && n < 0.01) return '<0.01';
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function comparisonCsv(plan) {
  const lines = [
    ['Trial', 'Job (m)', 'Speed (m/min)', 'Added minutes per refresh', 'Interval (m)',
      'Refreshes during job', 'Running (min)', 'Added stop time (min)', 'Total (min)'],
    ...plan.trials.map((t, i) => [i === 0 ? 'A' : 'B', plan.length, plan.speed, plan.minutes,
      t.interval, t.changes, plan.running, t.stopped, t.elapsed]),
  ];
  return lines.map(row => row.join(',')).join('\r\n') + '\r\n';
}
