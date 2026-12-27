// Row order follows the two illustrations and the panel IDs in the downloadable log.
export const examples = {
  lighting: [2, 1, 4, 3],
  paint: [6, 2, 5, 1],
};

function change(name, before, after) {
  if (before === after) return name + ' stayed at ' + before + '.';
  if (before === 0) return name + ' went from 0 to ' + after + '. There is no starting count for a percentage.';
  const delta = Math.abs(after - before);
  const pct = delta * 100 / before;
  // A small change should never read as zero, nor a partial decrease as a complete one.
  const percent = pct < 0.05 ? 'under 0.1%' :
    after > 0 && after < before && pct >= 99.95 ? 'over 99.9%' :
    Number(pct.toFixed(1)).toLocaleString('en-US') + '%';
  return name + (before > after ? ' fell by ' : ' rose by ') + delta + ' (' + percent + ').';
}

function compareLighting([brightBefore, brightAfter, darkBefore, darkAfter]) {
  const bright = Math.sign(brightAfter - brightBefore);
  const dark = Math.sign(darkAfter - darkBefore);
  const note = bright !== dark
    ? 'The two views disagree. Match individual marks and check focus and exposure before judging the pass.'
    : bright === 0 ? 'The counts match. Check whether the same marks are still in place.'
    : bright < 0 ? 'Both views show fewer marks. Inspect adjacent areas for displaced particles.'
    : 'Both views show more marks. Compare the sheet that went through handling without cleaning.';
  return {
    result: change('Bright field', brightBefore, brightAfter) + ' ' + change('Dark field', darkBefore, darkAfter),
    note,
  };
}

function comparePaint([a1, b1, a2, b2]) {
  // The usual guide moves from left (A1) to right (A2). The cleaned guide does the reverse.
  const first = Math.sign(a1 - b1);
  const second = Math.sign(a2 - b2);
  if (!first || !second) {
    return {
      result: !first && !second ? 'Both pairs are tied.' : (!first ? 'A1 and B1' : 'A2 and B2') + ' have equal counts.',
      note: 'The swap shows no consistent difference. Check the marked zones and repeat with fresh panels.',
    };
  }
  if (first === second) {
    return first > 0
      ? { result: 'A1 and A2 had more craters. Both used the usual guide.',
          note: 'Inspect the contact face of the usual guide and check its cleaning history.' }
      : { result: 'B1 and B2 had more craters. Both used the cleaned guide.',
          note: 'Check how the guide was cleaned and handled. Compare the wipe, residue and contact path.' };
  }
  return {
    result: first > 0 ? 'A1 and B2 had more craters. Both were on the left.' : 'B1 and A2 had more craters. Both were on the right.',
    note: 'Inspect the spray equipment and air supply on that side of the booth.',
  };
}

export function pairedTrial(kind, raw) {
  if (!['lighting', 'paint'].includes(kind) || raw.length !== 4) throw new Error('Expected a trial type and four counts.');
  const invalid = raw.map(value => !/^\d+$/.test(String(value).trim()) || !Number.isSafeInteger(Number(value)));
  if (invalid.some(Boolean)) {
    return { invalid, result: 'Enter a whole count of zero or more in each box.', note: 'Use zero only for an inspected area with no marks.' };
  }
  const counts = raw.map(Number);
  return kind === 'lighting' ? compareLighting(counts) : comparePaint(counts);
}
