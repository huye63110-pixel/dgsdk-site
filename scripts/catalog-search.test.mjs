import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../public/js/scripts.js', import.meta.url), 'utf8');

// Exercise the actual dropdown, including its result limit and Enter handler.
function searchFor(value) {
  const handlers = {};
  const input = {
    value,
    setAttribute() {},
    addEventListener(type, fn) { handlers[type] = fn; }
  };
  const list = {
    style: {},
    links: [],
    appendChild(item) { this.links.push(item.innerHTML.match(/href="([^"]+)"/)[1]); },
    querySelector() { return this.links.length ? { href: this.links[0] } : null; }
  };
  const box = { querySelector: () => input, appendChild() {}, addEventListener() {} };
  const document = {
    getElementById: id => id === 'searchBox' ? box : null,
    createElement: tag => tag === 'ul' ? list : {},
    addEventListener(type, fn) { if (type === 'DOMContentLoaded') fn(); }
  };
  const window = { innerWidth: 1024, location: {}, addEventListener() {} };
  runInNewContext(script, { document, window });
  handlers.input.call(input);
  handlers.keydown({ key: 'Enter' });
  return { links: list.links, destination: window.location.href };
}

const film = '/products/cleaning-machine/roll-chip-cleaner';
const contact = '/products/cleaning-machine/contact-cleaning-machine';

test('film searches put the roll machine in reach before the eight-result cutoff', () => {
  for (const term of ['web cleaner', 'Web Cleaning Machine', 'film rolls', 'roll to roll', 'roll-to-roll']) {
    assert.equal(searchFor(term).destination, film, term);
  }
  assert.deepEqual(searchFor('web cleaner').links, [film, contact]);
  assert.equal(searchFor('web cleaning system for paper and film').destination, contact);
});

test('assembly lines, bench fans and board models have distinct destinations', () => {
  for (const [term, path] of [
    ['assembly line ionizer bars', 'static-eliminator/ionizing-bars'],
    ['ESD ionizer fan', 'static-eliminator/ionizing-air-blowers'],
    ['PCB cleaning machine', 'cleaning-machine'],
    ['STXT840', 'cleaning-machine/fpc-4-axis-cleaner'],
    ['STXS640', 'cleaning-machine/fpc-8-axis-cleaner'],
    ['STC-640', 'cleaning-machine/pcb-vertical-cleaner']
  ]) {
    assert.equal(searchFor(term).destination, '/products/' + path, term);
  }
});
