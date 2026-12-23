// Movement is measured from the nominal centerline looking downstream.
// Use hundredths of a millimeter so half a step is still visible on the drawing.
export function webCoverage(width, left, right) {
  const values = [width, left, right];
  if (width <= 0 || values.some(v => !Number.isFinite(v) || v < 0 ||
      v > 999999.99 || Math.abs(v * 100 - Math.round(v * 100)) > 1e-7)) return null;

  const [w, l, r] = values.map(v => Math.round(v * 100));
  return {
    span: (w + l + r) / 100,
    fixed: (w + 2 * Math.max(l, r)) / 100,
    offset: (r - l) / 200,
  };
}

const mm = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
export function coverageLabel(distance) {
  return mm.format(distance) + ' mm';
}

export function centerLabel(offset) {
  if (offset === 0) return 'On the machine centerline';
  return coverageLabel(Math.abs(offset)) + (offset > 0 ? ' right of center' : ' left of center');
}
