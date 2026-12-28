// Count each pocket once, by the first visible departure. A missing value
// means there was no observation. It must never become a zero.
export const peelExample = [['2000', '8', '2'], ['1000', '4', '3']];

export function peelCounts([pockets, lifts, jumps]) {
  const raw = [pockets, lifts, jumps];
  const invalid = raw.map(value => typeof value !== 'string'
    || !/^\d+$/.test(value.trim()) || !Number.isSafeInteger(Number(value)));
  if (invalid.some(Boolean)) return { invalid, error: 'Enter all three counts as whole numbers. Enter 0 if no parts left that way.' };
  const [total, stuck, bounced] = raw.map(Number);
  if (!total) return { invalid: [true, false, false], error: 'Include at least one occupied pocket you could follow through peel.' };
  if (stuck + bounced > total) return { invalid: [false, true, true], error: 'The two counts add up to more than the pockets checked. Count only the first way each part left.' };
  return { lifts: stuck / total * 1000, jumps: bounced / total * 1000 };
}

const rates = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
export function displayRate(value) {
  if (value > 0 && value < 0.01) return '<0.01';
  if (value < 1000 && value > 999.99) return '>999.99';
  return rates.format(value);
}
