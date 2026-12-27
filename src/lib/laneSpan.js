// All positions share one datum. Use hundredths of a mm so a half-step
// midpoint and the boundary between the lanes stay exact.
export function laneSpan(values) {
  if (values.length !== 5 || values.some(v => !Number.isFinite(v) || v < 0 ||
    v > 1000000 || Math.round(v * 100) / 100 !== v)) {
    return { error: 'Enter all five positions from 0 to 1,000,000 mm, with up to two decimal places.' };
  }
  const [a, b, c, d, fixed] = values.map(v => Math.round(v * 100));
  if (a >= b || c >= d) return {
    error: 'Each lane needs a right edge farther from the left rail than its left edge.',
    invalid: [...(a >= b ? [0, 1] : []), ...(c >= d ? [2, 3] : [])],
  };
  if (b > c) return {
    error: 'The lanes overlap. Check the two inner edges against the same left rail.',
    invalid: [1, 2],
  };

  const half = Math.max(fixed - a, d - fixed);
  const start = fixed - half;
  const position = x => ((x - start) / (2 * half) * 100) + '%';
  const width = x => (x / (2 * half) * 100) + '%';
  return {
    movable: (d - a) / 100,
    midpoint: (d + a) / 200,
    fixed: half / 50,
    extra: (2 * half - (d - a)) / 100,
    // Draw to the same scale, with the fixed bracket at the center.
    diagram: {
      '--first-start': position(a), '--first-width': width(b - a),
      '--second-start': position(c), '--second-width': width(d - c),
      '--span': width(d - a),
    },
  };
}
