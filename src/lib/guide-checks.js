// Integer thousandths avoid contradictory rounding at the equality boundary.
// The comparisons are planning aids. They do not set acceptance limits.
export const checks = {
  width: {
    title: 'Try your web dimensions',
    inputs: [
      ['Web width (mm)', 520],
      ['Travel left (mm)', 4],
      ['Travel right (mm)', 10],
    ],
    calculate([width, left, right]) {
      const sweep = width + left + right;
      const centered = width + 2 * Math.max(left, right);
      const shift = (right - left) / 2000;
      const location = shift
        ? 'Its midpoint lies ' + Math.abs(shift) + ' mm ' + (shift > 0 ? 'right' : 'left') + ' of nominal.'
        : 'Its midpoint stays on the nominal centerline.';
      return 'The web sweeps ' + sweep / 1000 + ' mm. ' + location +
        ' A head fixed on the nominal centerline needs at least ' + centered / 1000 + ' mm of active width before allowances.';
    },
  },
  picks: {
    title: 'Compare double picks per 1,000 attempts',
    inputs: [
      ['Run A attempts', 1000],
      ['Run A double picks', 6],
      ['Run B attempts', 500],
      ['Run B double picks', 4],
    ],
    calculate([attemptsA, picksA, attemptsB, picksB]) {
      const rate = (attempts, picks) => Math.round(picks * 1_000_000 / attempts) / 1000;
      return 'Per 1,000 attempts, run A averages ' + rate(attemptsA, picksA) +
        ' and run B averages ' + rate(attemptsB, picksB) + '.';
    },
  },
  timing: {
    title: 'Check the time available at the part',
    inputs: [
      ['Exposure to ionized air (s)', 1.25],
      ['Positive discharge (s)', 1.2],
      ['Negative discharge (s)', 1.3],
    ],
    calculate([windowTime, positive, negative]) {
      const slower = Math.max(positive, negative);
      const label = positive === negative ? 'Both readings are' :
        'The slower reading (' + (positive > negative ? 'positive' : 'negative') + ') is';
      const delta = (windowTime - slower) / 1000;
      const margin = delta === 0 ? 'The times match exactly. There is no margin.' :
        delta < 0 ? 'The exposure is ' + Math.abs(delta) + ' s shorter.' :
        'The exposure is ' + delta + ' s longer.';
      return label + ' ' + slower / 1000 + ' s. ' + margin;
    },
  },
};

export function evaluateCheck(kind, values) {
  const check = checks[kind];
  if (values.some(n => Number.isFinite(n) && n > 1000000)) return 'Enter values no greater than 1,000,000.';
  if (kind === 'picks') {
    if (values.length !== 4 || values.some((n, i) => !Number.isInteger(n) || n < (i % 2 ? 0 : 1))) {
      return 'Enter whole counts. Attempts must be positive and double picks can be zero.';
    }
    if (values[1] > values[0] || values[3] > values[2]) return 'Enter no more than one double pick per attempt.';
    return check.calculate(values);
  }
  const scaled = values.map(n => Math.round(n * 1000));
  const invalid = values.length !== check.inputs.length || values.some((n, i) =>
    !Number.isFinite(n) || (kind === 'width' && i > 0 ? n < 0 : n <= 0) ||
    scaled[i] / 1000 !== n);
  if (invalid) return kind === 'width'
    ? 'Enter a positive width and nonnegative travel on each side. Use up to three decimal places.'
    : 'Enter three positive times in seconds. Use up to three decimal places.';
  return check.calculate(scaled);
}
