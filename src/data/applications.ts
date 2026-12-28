// The original fragment IDs are also used on the home page and in saved trial links.
export const industries = [
  {
    group: 'materials',
    id: 'film', slug: 'web-converting', label: 'Film converting',
    symptom: 'Film clings at rewind',
    image: '/assets/img/homepage/static-costs/film-jam',
    alt: 'Clear plastic film wrinkling as it leaves a roller',
    question: 'Why does one slit roll stick while the next runs free?',
    answer: 'Follow two strips from the same roll. Check the same face of each strip just after the ionizing bar, after separation and before rewind.\nIf only one picks up charge, look for an extra roller on its path. If both readings stay low, compare winding tension and roll diameter.',
    record: { name: 'Rewind log', file: 'static-at-rewind.csv' },
    routes: [
      { text: 'Check the ionizing bar', href: '/guides/what-is-an-ionizing-bar#moving-film-check' },
      { text: 'Check web cleaner fit', href: '/products/cleaning-machine/contact-cleaning-machine#web-cleaning-system' }
    ],
    inquiry: 'Film converting and web cleaning'
  },
  {
    group: 'materials',
    id: 'printing', slug: 'printing', label: 'Printing & labeling',
    symptom: 'Two sheets feed together',
    image: '/assets/img/homepage/static-costs/stack-misregister',
    alt: 'A stack of white sheets between guides on a press feeder',
    question: 'Does the press pick up two sheets or deliver one crooked sheet?',
    answer: 'Watch the same corner at pickup and handoff. A double feed starts when the top sheet lifts a second sheet. A single sheet can also slip as it lands.\nCount these faults separately. Keep the paper lot, stack height, vacuum and speed the same when comparing runs.',
    record: { name: 'Sheet feeder trial', file: 'st-g-feeder-trial.csv' },
    routes: [
      { text: 'Check sheet separation', href: '/blog/st-g-ionizing-bar-guide' },
      { text: 'Compare ionizing bars', href: '/products/static-eliminator/ionizing-bars' }
    ],
    inquiry: 'Printing and packaging static control'
  },
  {
    group: 'materials',
    id: 'packaging', slug: 'packaging', label: 'Flexible packaging',
    symptom: 'Bags fail to open',
    image: '/assets/img/applications/pouch-opening',
    alt: 'Illustration of a clear pouch held open at a packaging station',
    question: 'Do the bag faces cling or do the cups lose their grip?',
    answer: 'Check whether the two faces pull apart before the pouch reaches the fill nozzle. If the cups let go first, check vacuum and timing.\nOn a line that forms bags from a roll, test the inner face while it is still open. Compare failed openings per 100 attempts with the same film.',
    record: { name: 'Bag opening log', file: 'bag-opening-trial.csv' },
    routes: [
      { text: 'Find an open mounting point', href: '/blog/ionizing-bar-retrofit-planning' },
      { text: 'Review the ST-G bar', href: '/products/static-eliminator/st-g-series' }
    ],
    inquiry: 'Static elimination in packaging'
  },
  {
    group: 'materials',
    id: 'plastics', slug: 'plastics', label: 'Molded plastics',
    symptom: 'Dust settles inside a recess',
    image: '/assets/img/blog/molded-plastic-inspection',
    alt: 'A pale fiber inside the corner of a molded plastic housing',
    question: 'Why is there dust inside a part that left the mold clean?',
    answer: 'Inspect one recess at ejection and again after transfer. A tray wall can block ionized air.\nCompare the usual fit with an approved setup that exposes the recess. Keep the blower setting and cycle time fixed. Check the part again at packing to see if dust returns.',
    record: { name: 'Molded part check', file: 'molded-part-dust-check.csv' },
    routes: [
      { text: 'Compare ionizing air blowers', href: '/products/static-eliminator/ionizing-air-blowers#compare' },
      { text: 'Check bar coverage', href: '/products/static-eliminator/ionizing-bars#bar-coverage' }
    ],
    inquiry: 'Static control for molded parts or nonwovens'
  },
  {
    group: 'electronics',
    id: 'semiconductor', slug: 'semiconductor', label: 'Semiconductors',
    symptom: 'Packages stick during pickup',
    image: '/assets/img/applications/semiconductor-tray',
    alt: 'Illustration of a pickup nozzle over packaged chips in a pocketed tray',
    question: 'Why does one tray pocket keep missing pickups?',
    answer: 'Log the pocket number and pickup head for each miss. If the fault follows a head, inspect the vacuum and tip.\nIf it stays behind a tray lip, compare ion delivery there with an open position. Record the offset voltage and both decay times at each test point.',
    record: { name: 'Ionizer bench check', file: 'ionizing-blower-bench-check.csv' },
    routes: [
      { text: 'Map the tray pockets', href: '/blog/ion-transport-recombination-static-eliminators#tray-pockets' },
      { text: 'Track part release', href: '/blog/triboelectric-charging#transfer-log' }
    ],
    inquiry: 'Semiconductor package handling and tray ionization'
  },
  {
    group: 'electronics',
    id: 'smt', slug: 'smt-assembly', label: 'SMT assembly',
    symptom: 'Fibers land on solder pads',
    image: '/assets/img/applications/smt-electronics',
    alt: 'Technician handling electronics under an ionizing blower at a workstation',
    question: 'Where do fibers reach the pads before solder paste printing?',
    answer: 'Compare the same pads at loading and at the printer inlet. If new fibers appear between the two, inspect the transfer station.\nTry a cleaning pass on matched bare boards and count loose fibers again at the printer. Use the same light and lens for both checks.',
    record: { name: 'Bare PCB trial', file: 'bare-pcb-cleaning-trial-record.pdf' },
    routes: [
      { text: 'Review the SMT600 cleaner', href: '/products/cleaning-machine/smt-cleaner' },
      { text: 'Test ionizer coverage', href: '/blog/ion-transport-recombination-static-eliminators#bench-check' }
    ],
    inquiry: 'SMT board cleaning and component handling'
  },
  {
    group: 'electronics',
    id: 'pcb', slug: 'pcb-fpc', label: 'PCB & FPC',
    symptom: 'Thin panels lift at the exit',
    image: '/assets/img/applications/pcb-fpc-ccl',
    alt: 'Conveyor supporting rigid boards at the exit of a panel cleaning machine',
    question: 'Will a PCB cleaning machine also handle flexible circuits?',
    answer: 'A thin circuit can follow a roller where a rigid panel bridges the gap. Check the circuit and carrier together.\nWatch the leading edge at the exit, then inspect both faces for dust and new marks. Record the left, center and right zones separately.',
    record: { name: 'PCB face check', file: 'rigid-pcb-face-check.csv' },
    routes: [
      { text: 'Review the STKF PCB cleaner', href: '/products/cleaning-machine/pcb-cleaner' },
      { text: 'Compare FPC cleaners', href: '/products/cleaning-machine#fpc-selection' }
    ],
    inquiry: 'PCB, FPC and copper-clad laminate cleaning'
  },
  {
    group: 'electronics',
    id: 'optical', slug: 'optical-film', label: 'Optical film & displays',
    symptom: 'Streaks appear after peeling',
    image: '/assets/img/blog/line-scenes/coated-optical-film-cleaning-trial-samples',
    alt: 'Two coated film samples with a clear liner partially lifted on one sheet',
    question: 'Did the streak appear during liner removal or cleaning?',
    answer: 'Keep one sheet as received. Peel two others from the same lot and photograph both. If the coating allows contact, clean just one sheet.\nCompare the exposed faces at the same angle under the same light. A streak on both points to a shared step such as peeling or handling.',
    record: { name: 'Optical film trial', file: 'optical-film-comparison.csv' },
    routes: [
      { text: 'Prepare film samples', href: '/blog/coated-optical-film-cleaning-trial-samples#sample-allocation' },
      { text: 'Check STFK sheet widths', href: '/products/cleaning-machine/optical-film-cleaner' }
    ],
    inquiry: 'Optical film and polarizer sheet cleaning'
  }
] as const;

export type Industry = typeof industries[number];

export const applicationPath = (item: Industry) => '/applications/' + item.slug;
export const applicationInquiry = (item: Industry) =>
  '/contact?type=selection&product=' + encodeURIComponent(item.inquiry);
