// One column of the bare PCB trial sheet, in line order. A missing check is not zero.
export const pcbSamples = [['12', '3', '7'], ['2', '0', '1']];

export function pcbTransfer(entries) {
  const invalid = entries.map(entry => !/^\d+$/.test(entry) || !Number.isSafeInteger(Number(entry)));
  if (entries.length !== 3 || invalid.some(Boolean)) {
    return { invalid, error: 'Use a whole count for each station. Enter 0 only for a measured zero. Leave the comparison open if a check is missing.' };
  }
  const [inlet, exit, printer] = entries.map(Number);
  const changes = [exit - inlet, printer - exit, printer - inlet];
  return { changes, labels: changes.map(delta => delta === 0
    ? 'Same count'
    : Math.abs(delta) + (delta < 0 ? ' fewer' : ' more')) };
}
