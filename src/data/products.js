// Single source for the product catalogue.
//
// These arrays used to live in the frontmatter of the two category index pages.
// The site header's Products mega menu needs the same list on every page, and a
// second copy in the header would drift from the category pages the first time
// anyone edited one of them — so both now import from here.
//
// The data below was moved verbatim out of:
//   src/pages/products/static-eliminator/index.astro  (barProducts, blowerProducts)
//   src/pages/products/cleaning-machine/index.astro   (sheetProducts, webProducts)
// Each group keeps its own `canonical` in an IIFE so the absolute `url` values
// come out exactly as they did before the move.
const base = 'https://www.dg-sdk.com';

const staticEliminator = (() => {
  const canonical = base + '/products/static-eliminator';
const barProducts = [
  {
    name: 'ST-G Intelligent Ionizing Bar', slug: 'st-g-series', cat: 'Ionizing Bars', code: 'ST-G', method: 'Pulsed AC',
    url: canonical + '/st-g-series', image: base + '/assets/img/static-eliminator/st-g.webp',
    img: '/assets/img/static-eliminator/st-g',
    desc: 'The all-round bar, with the tightest ion balance of the three bar series at ±50 V (ST-E ±80 V, ST-F ±100 V). Pulsed AC applies alternating positive and negative high voltage to a single emitter pin, which produces more ions than conventional AC and avoids the uneven neutralization AC bars are known for. Pulse frequency is adjustable, so the same bar handles a fast-moving web or a still workspace. Rated 6.5 kV pulse output, generated inside the bar from a DC 24 V supply at 12 W.',
    specs: ['Ion balance ±50 V', '6.5 kV pulse output', '30–1000 mm', 'DC 24 V · 12 W']
  },
  {
    name: 'ST-E Intelligent Ionizing Bar', slug: 'st-e-series', cat: 'Ionizing Bars', code: 'ST-E', method: 'Pulsed DC',
    url: canonical + '/st-e-series', image: base + '/assets/img/static-eliminator/st-e.webp',
    img: '/assets/img/static-eliminator/st-e',
    desc: 'High-frequency pulsed DC with fixed-polarity emitter pins arranged alternately along the bar — each pin holds one polarity instead of alternating, which is the design reason this is the bar positioned for wide or long spans. The 150 % ion-generation figure is rated for the intelligent bar series against a conventional design, not for the ST-E alone, and is published without a comparison model or test conditions. Built for large-area, high-speed lines. Ion balance ±80 V, 6.5 kV DC pulse, 12 W.',
    specs: ['Ion balance ±80 V', '6.5 kV DC pulse', '30–1000 mm', 'Alternating fixed-polarity pins']
  },
  {
    name: 'ST-F Intelligent Ionizing Bar', slug: 'st-f-series', cat: 'Ionizing Bars', code: 'ST-F', method: 'Pulsed DC',
    url: canonical + '/st-f-series', image: base + '/assets/img/static-eliminator/st-f.webp',
    img: '/assets/img/static-eliminator/st-f',
    desc: 'The speed model. Pulsed DC with the Hibweer L.C.C. system, which stops generating negative ions while it makes positive ones and vice versa — giving very strong balance control and a rated 2.5 times the neutralizing speed of a conventional bar. Choose it when the material moves too fast for a standard bar to keep up. Ion balance ±100 V, 6.5 kV DC pulse.',
    specs: ['Ion balance ±100 V', '6.5 kV DC pulse', '30–1000 mm', 'For high-speed lines']
  },
];
const blowerProducts = [
  {
    name: 'ST-S200 Compact Ionizing Blower', slug: 'st-s200', cat: 'Ionizing Blowers', code: 'ST-S200',
    url: canonical + '/st-s200', image: base + '/assets/img/static-eliminator/st-s200.webp',
    img: '/assets/img/static-eliminator/st-s200',
    desc: 'The smallest unit in the range, small enough to build into a machine. Synchronous positive and negative emitters at ±5000 V with tungsten-alloy tips and a decoupled discharge barrel. Coverage area 450 × 450 mm. Decay is rated ≤1.5 s at a single point 150 mm in front of the outlet, not across the area. Under 38.9 dB and 0.05 ppm ozone. 128 × 53.5 × 180 mm, 400 g, CE marked, one-year warranty.',
    specs: ['450 × 450 mm coverage', '≤1.5 s at 150 mm', '≤48.2 CFM', 'CE · 1-year warranty']
  },
  {
    name: 'ST101A Benchtop Ionizer', slug: 'st-101a', cat: 'Ionizing Blowers', code: 'ST101A',
    url: canonical + '/st-101a', image: base + '/assets/img/static-eliminator/st-101a.webp',
    img: '/assets/img/static-eliminator/st-101a',
    desc: 'A desktop blower for one operator position or inspection table. Airflow is adjustable from 45 to 110 CFM over a 40 × 60 cm area, with ion balance held at 0 V ±10 V. At 3.3 kg and 90 × 170 × 260 mm it sits beside a microscope or rework station without taking the bench.',
    specs: ['45–110 CFM', 'Ion balance 0 V ±10 V', '40 × 60 cm', '3.3 kg']
  },
  {
    name: 'ST104A Horizontal Blower', slug: 'st-104a', cat: 'Ionizing Blowers', code: 'ST104A',
    url: canonical + '/st-104a', image: base + '/assets/img/static-eliminator/st-104a.webp',
    img: '/assets/img/static-eliminator/st-104a',
    desc: 'The ST104A pushes air horizontally across a 60 × 120 cm zone at 70 to 120 CFM, for a larger work area than the desktop unit, with ion balance held at 0 V ±10 V. Suited to a two-operator bench, a packing station, or the open side of a conveyor.',
    specs: ['70–120 CFM', 'Ion balance 0 V ±10 V', '60 × 120 cm', '5.8 kg']
  },
  {
    name: 'ST1200 Overhead Blower', slug: 'st-1200', cat: 'Ionizing Blowers', code: 'ST1200',
    url: canonical + '/st-1200', image: base + '/assets/img/static-eliminator/st-1200.jpg',
    img: '/assets/img/static-eliminator/st-1200',
    desc: 'The widest coverage in the range: 140 × 120 cm at 150 to 360 CFM. The 1280 mm housing can be suspended over the line or mounted on a bench. Power draw is 40 to 80 W. Ion balance is held at 0 V ±10 V.',
    specs: ['150–360 CFM', 'Ion balance 0 V ±10 V', '140 × 120 cm', '40–80 W']
  },
];
  return { barProducts, blowerProducts };
})();
export const barProducts = staticEliminator.barProducts;
export const blowerProducts = staticEliminator.blowerProducts;

const cleaningMachine = (() => {
  const canonical = base + '/products/cleaning-machine';
const sheetProducts = [
  {
    name: 'LCM Module Cleaner', slug: 'lcm-cleaner', cat: 'Sheet & Board', code: 'LCM',
    url: canonical + '/lcm-cleaner', image: base + '/assets/img/cleaning-machine/lcm-cleaner.webp',
    img: '/assets/img/cleaning-machine/lcm-cleaner',
    specs: ['Adhesive roller', 'Sealed maglev drive', 'Variable speed', '220 V / 50 Hz']
  },
  {
    name: 'CCL Cleaning Machine', slug: 'ccl-cleaner', cat: 'Sheet & Board', code: 'ST-DT1340',
    url: canonical + '/ccl-cleaner', image: base + '/assets/img/cleaning-machine/ccl-cleaner.webp',
    img: '/assets/img/cleaning-machine/ccl-cleaner',
    specs: ['0.05–3 mm laminate', 'Adhesive rollers', '0–70 m/min conveyor speed', '350 W']
  },
  {
    name: 'Inline PCB Cleaner for SMT', slug: 'smt-cleaner', cat: 'Sheet & Board', code: 'SMT600',
    url: canonical + '/smt-cleaner', image: base + '/assets/img/cleaning-machine/smt-cleaner.webp',
    img: '/assets/img/cleaning-machine/smt-cleaner',
    specs: ['50–600 mm cleaning width', '0–45 m/min conveyor speed', 'Single or double sided', 'Conveyor bypass']
  },
  {
    name: 'STKF Series PCB Cleaner', slug: 'pcb-cleaner', cat: 'Sheet & Board', code: null,
    note: 'Loose particles on rigid boards',
    url: canonical + '/pcb-cleaner', image: base + '/assets/img/cleaning-machine/pcb-cleaner.webp',
    img: '/assets/img/cleaning-machine/pcb-cleaner',
    specs: ['Upper and lower rollers', 'Adhesive paper rolls', 'Integrated static control']
  },
  {
    name: 'PCB Vertical Cleaner', slug: 'pcb-vertical-cleaner', cat: 'Sheet & Board', code: 'STC-640',
    url: canonical + '/pcb-vertical-cleaner', image: base + '/assets/img/cleaning-machine/stick-pcb-vertical-cleaning-machine.webp',
    img: '/assets/img/cleaning-machine/stick-pcb-vertical-cleaning-machine',
    specs: ['W620 × L510 mm max', '0.1–2 mm', '~6 s per board', 'Static <50 V']
  },
  {
    name: 'FPC 4-Axis Cleaner', slug: 'fpc-4-axis-cleaner', cat: 'Sheet & Board', code: 'STXT',
    fpcRange: { minMm: 0.022, maxMm: 0.34, maxMpm: 50 },
    url: canonical + '/fpc-4-axis-cleaner', image: base + '/assets/img/cleaning-machine/fpc-4-axis-cleaner.webp',
    img: '/assets/img/cleaning-machine/fpc-4-axis-cleaner',
    specs: ['0.022–0.34 mm', '4 tacky rollers', '0–50 m/min', 'Static <200 V']
  },
  {
    name: 'FPC 8-Axis Cleaner', slug: 'fpc-8-axis-cleaner', cat: 'Sheet & Board', code: 'STXS',
    fpcRange: { minMm: 0.028, maxMm: 2, maxMpm: 35 },
    url: canonical + '/fpc-8-axis-cleaner', image: base + '/assets/img/cleaning-machine/fpc-8-axis-cleaner.webp',
    img: '/assets/img/cleaning-machine/fpc-8-axis-cleaner',
    specs: ['0.028–2 mm', '8 tacky rollers', '0–35 m/min', 'Static <200 V']
  },
  {
    name: 'Inspection Stage Cleaner', slug: 'inspection-cleaner', cat: 'Sheet & Board', code: null,
    note: 'Surface cleaning before optical inspection',
    url: canonical + '/inspection-cleaner', image: base + '/assets/img/cleaning-machine/inspection-cleaner.webp',
    img: '/assets/img/cleaning-machine/inspection-cleaner',
    specs: ['0.05–0.65 mm', '2 MP colour CCD', '0–50 m/min', 'Backlight 20 000 LUX']
  },
  {
    name: 'Polarizer Precision Cleaner', slug: 'polarizer-cleaner', cat: 'Sheet & Board', code: null,
    note: 'Model code to confirm',
    url: canonical + '/polarizer-cleaner', image: base + '/assets/img/cleaning-machine/polarizer-cleaner.webp',
    img: '/assets/img/cleaning-machine/polarizer-cleaner'
  },
  {
    name: 'Backlight Panel Cleaner', slug: 'backlight-cleaner', cat: 'Sheet & Board', code: null,
    note: 'Model code to confirm',
    url: canonical + '/backlight-cleaner', image: base + '/assets/img/cleaning-machine/backlight-cleaner.webp',
    img: '/assets/img/cleaning-machine/backlight-cleaner'
  },
];
const webProducts = [
  {
    name: 'Large-Size Optical Film Cleaner', slug: 'optical-film-cleaner', cat: 'Optical Film', code: 'STFK',
    url: canonical + '/optical-film-cleaner', image: base + '/assets/img/cleaning-machine/optical.webp',
    img: '/assets/img/cleaning-machine/optical',
    specs: ['0.065–0.68 mm', '99.9 % rated removal', '0–40 m/min', 'Static <100 V']
  },
  {
    name: 'Web Cleaner for Film', slug: 'roll-chip-cleaner', cat: 'Roll & Sheet', code: null,
    url: canonical + '/roll-chip-cleaner', image: base + '/assets/img/cleaning-machine/roll-chip-cleaner.webp',
    img: '/assets/img/cleaning-machine/roll-chip-cleaner',
    specs: ['Film rolls and cut sheets', 'Adhesive roller', 'Integrated static control', '220 V / 50 Hz']
  },
];
  return { sheetProducts, webProducts };
})();
export const sheetProducts = cleaningMachine.sheetProducts;
export const webProducts = cleaningMachine.webProducts;

// Families have their own landing pages. Existing model URLs stay directly
// below the static control path, regardless of their navigation hierarchy.
export const staticControl = {
  id: 'static-control', label: 'Static Control', href: '/products/static-eliminator',
};
export const ionizingBars = {
  id: 'ionizing-bars', label: 'Ionizing Bars', heading: 'Compare ionizing bars',
  href: staticControl.href + '/ionizing-bars', base: staticControl.href, items: barProducts,
};
export const ionizingBlowers = {
  id: 'air-blowers', label: 'Ionizing Air Blowers', heading: 'Compare blower models',
  href: staticControl.href + '/ionizing-air-blowers', base: staticControl.href, items: blowerProducts,
};
export const staticFamilies = [ionizingBars, ionizingBlowers];
export const productCategories = [
  ...staticFamilies,
  {
    id: 'cleaning-machines',
    label: 'Cleaning Machines',
    heading: 'Cleaning Machines',
    href: '/products/cleaning-machine',
    base: '/products/cleaning-machine',
    items: [...sheetProducts, ...webProducts],
  },
];

/**
 * The opening sentences of a product's existing `desc`, for the menu's preview
 * panel. It only ever cuts on a sentence boundary already in the copy — it
 * never rewrites, so nothing in the menu says anything the product page does
 * not. Two cleaning machines carry no `desc` at all; they get their specs and
 * no prose rather than a blurb written to fill the space.
 *
 * The boundary is a full stop followed by whitespace and a capital, so
 * abbreviations mid-sentence ("the Hibweer L.C.C. system") are left alone.
 */
export function menuBlurb(desc, minLength = 90, maxSentences = 2) {
  if (!desc) return '';
  const sentences = desc.split(/(?<=\.)\s+(?=[A-Z])/);
  let out = '';
  for (let i = 0; i < sentences.length && i < maxSentences; i += 1) {
    out = out ? out + ' ' + sentences[i] : sentences[i];
    if (out.length >= minLength) break;
  }
  return out;
}
