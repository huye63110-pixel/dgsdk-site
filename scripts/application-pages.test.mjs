import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { industries, applicationPath, applicationInquiry } from '../src/data/applications.ts';

// Editorial targets for US product applications. The process term describes
// the customer's line. Equipment transactions belong on the linked catalog.
const targets = {
  'web-converting': ['web converting', 'slitting and rewinding'],
  printing: ['sheet feeder', 'sheet fed printing'],
  packaging: ['static elimination in packaging', 'pouch filling machine'],
  plastics: ['injection molding troubleshooting', 'static on plastic'],
  semiconductor: ['semiconductor assembly', 'ic tray'],
  'smt-assembly': ['smt line', 'solder paste printing'],
  'pcb-fpc': ['pcb handling', 'flexible printed circuits'],
  'optical-film': ['optical film', 'release liner'],
};

const asset = file => new URL('../public/' + file.replace(/^\//, ''), import.meta.url);
const directory = new URL('../src/pages/applications/', import.meta.url);
const read = file => readFileSync(file, 'utf8');
const normalize = str => (str ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

test('the application directory, routes and US topic map cover the same pages', () => {
  const files = readdirSync(directory).filter(f => f.endsWith('.astro'));
  const slugs = industries.map(i => i.slug).sort();
  assert.deepEqual(files.sort(), slugs.map(s => s + '.astro'));
  assert.deepEqual(Object.keys(targets).sort(), slugs);
  assert.equal(new Set(industries.map(i => i.id)).size, industries.length);
  assert.equal(new Set(industries.map(i => i.inquiry)).size, industries.length);
  assert.equal(new Set(Object.values(targets).map(t => t[0])).size, slugs.length);
});

test('customer bookmarks still identify an industry', () => {
  for (const id of ['film', 'printing', 'plastics', 'smt', 'pcb', 'optical']) {
    assert.ok(industries.some(i => i.id === id), id);
  }
});

const sitemap = read(asset('sitemap.xml'));
for (const item of industries) {
  test(applicationPath(item) + ' pairs a distinct topic with a line check and an inquiry', () => {
    const src = read(new URL(item.slug + '.astro', directory));
    const [primary, supporting] = targets[item.slug];
    const prop = name => src.match(new RegExp('\\b' + name + '="([^"]+)"'))?.[1];
    assert.equal(prop('line'), item.id);
    assert.ok(['materials', 'electronics'].includes(item.group));
    for (const name of ['title', 'headline']) {
      assert.ok(normalize(prop(name)).includes(primary), name + ' should identify ' + primary);
    }
    // Include the reader-facing copy, excluding the metadata and image tags.
    const content = src.replace(/^---[\s\S]*?^---/m, '')
      .replace(/(?:title|description|alt)="[^"]*"/g, '').replace(/<!--[\s\S]*?-->/g, '');
    assert.ok(normalize(content).includes(supporting), supporting);
    assert.ok(item.alt.trim() && item.question.endsWith('?') && item.answer.trim());
    const fieldImages = Array.from(src.matchAll(/<img\b[^>]+src="([^"]+)"/g), m => m[1]);
    assert.ok(fieldImages.length, 'include an illustration of the actual check');
    for (const file of [...fieldImages, item.image + '.jpg', item.image + '.webp', 'downloads/' + item.record.file]) {
      assert.ok(existsSync(asset(file)), file);
    }
    // A process example can link to an extra trial record inside a disclosure.
    for (const [, file] of src.matchAll(/<a\b[^>]*href="(\/downloads\/[^"]+)"[^>]*\bdownload\b/g)) {
      assert.ok(existsSync(asset(file)), file);
    }
    const imageEntry = read(asset('sitemap-images.xml')).split('<url>').find(block =>
      block.includes('<loc>https://www.dg-sdk.com' + applicationPath(item) + '</loc>'));
    assert.ok(imageEntry, 'industry missing from the image sitemap');
    for (const file of [...fieldImages, item.image + '.webp']) {
      assert.ok(imageEntry.includes(file), 'missing sitemap image ' + file);
    }
    const href = new URL(applicationInquiry(item), 'https://www.dg-sdk.com');
    assert.equal(href.pathname, '/contact');
    assert.equal(href.searchParams.get('type'), 'selection');
    assert.equal(href.searchParams.get('product'), item.inquiry);
    const loc = '<loc>https://www.dg-sdk.com' + applicationPath(item) + '</loc>';
    assert.equal(sitemap.split(loc).length, 2, 'expected one canonical URL in the sitemap');
  });
}
