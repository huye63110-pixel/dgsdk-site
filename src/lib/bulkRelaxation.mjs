// The two pico prefixes cancel. This is the local volume charge density
// in a uniform ohmic medium, not the total charge on an isolated object.
export function bulkRelaxation(permittivityPF, conductivityPS, elapsedSeconds) {
  if (![permittivityPF, conductivityPS, elapsedSeconds].every(Number.isFinite)
      || permittivityPF <= 0 || conductivityPS <= 0 || elapsedSeconds < 0) return null;
  const tau = permittivityPF / conductivityPS;
  const toTen = tau * Math.LN10;
  if (!(tau > 0 && Number.isFinite(toTen))) return null;
  const remaining = Math.exp(-elapsedSeconds / tau) * 100;
  return { tau, toTen, remaining };
}

export function secondsText(x) {
  const value = x >= 1e4 || x < 0.001 ? x.toExponential(2) : Number(x.toPrecision(4));
  return value + ' s';
}

export function percentText(value, elapsedSeconds) {
  if (elapsedSeconds === 0) return '100%';
  if (value < 0.1) return '<0.1%';
  if (value > 99.9) return '>99.9%';
  return value.toFixed(1) + '%';
}
