import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto } from 'node:crypto';

const script = readFileSync(new URL('../public/js/measurement.js', import.meta.url), 'utf8');
const url = 'https://www.dg-sdk.com/static-eliminator-manufacturer?gclid=Test_123&utm_source=google&utm_medium=cpc&utm_campaign=us_ionbars_30d&private=SECRET&utm_term=SECRET';

function storage() {
  const map = new Map();
  return {
    getItem: key => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: key => map.delete(key)
  };
}

function page(href = url, localStorage = storage(), sessionStorage = storage()) {
  const listeners = {};
  const inputs = {};
  const scripts = [];
  const addEventListener = (name, fn) => { listeners[name] = fn; };
  const document = {
    addEventListener, cookie: '', referrer: 'https://source.example/?email=SECRET',
    head: { appendChild: el => scripts.push(el.src) }, createElement: () => ({}),
    querySelector: key => inputs[key] ??= {}
  };
  const window = { crypto: webcrypto, addEventListener };
  runInNewContext(script, {
    document, window, location: new URL(href), URL, URLSearchParams, crypto: webcrypto,
    localStorage, sessionStorage, setTimeout: () => 1, clearTimeout: () => {}
  });
  const choose = (analytics, ads) => {
    inputs['#dg-analytics'].checked = analytics;
    inputs['#dg-ads'].checked = ads;
    listeners.click({ target: { closest: () => ({ dataset: { consent: 'save' } }) } });
  };
  const click = (href, cta) => listeners.click({
    target: { closest: selector => selector === 'a[href]' ? Object.assign(new URL(href), { closest: () => null, dataset: { cta } }) : null }
  });
  const submit = (where='contact', type='quote', product='ST-G Ionizing Bar SECRET') => {
    const body = new FormData();
    const token = window.dgAttribution.prepare(body, where, type, product);
    return { body, accepted: () => window.dgAttribution.success(token) };
  };
  const commands = () => window.dataLayer.filter(c => c[0] === 'event');
  return { choose, scripts, submit, click, commands, localStorage, sessionStorage, window };
}

test('only the canonical origin can measure visits and attach campaign details', () => {
  for (const origin of [
    'https://dg-sdk.vercel.app', 'https://dg-preview.vercel.app',
    'http://localhost:4321', 'http://127.0.0.1:4321', 'https://www.dg-sdk.com.example',
    'https://www.dg-sdk.com:4321', 'http://www.dg-sdk.com'
  ]) {
    const testURL = url.replace('https://www.dg-sdk.com', origin);
    const p = page(testURL);
    p.choose(true, true);
    const revisit = page(testURL, p.localStorage, p.sessionStorage);
    for (const visit of [p, revisit]) {
      assert.deepEqual(visit.scripts, [], origin);
      assert.equal(visit.sessionStorage.getItem('dgsdk.us.ionbars.v1'), null);
      visit.click('mailto:test@example.com');
      visit.submit('home', 'other').accepted();
      const lead = visit.submit();
      lead.accepted();
      assert.equal(lead.body.has('lead_id'), false);
      assert.equal(lead.body.has('gclid'), false);
      assert.equal(visit.commands().length, 0);
      assert.equal(visit.window['ga-disable-G-1VWCSVC2C5'], true);
    }
  }
});

test('the bar catalog retains only consented, approved campaign values on a selection request', () => {
  const path = '/products/static-eliminator/ionizing-bars';
  const landing = page(url.replace('/static-eliminator-manufacturer', path));
  landing.choose(true, true);
  const contact = page('https://www.dg-sdk.com/contact', landing.localStorage, landing.sessionStorage);
  const lead = contact.submit('contact', 'selection', 'Ionizing Bar');
  assert.equal(lead.body.get('landing_path'), path);
  assert.equal(lead.body.get('gclid'), 'Test_123');
  assert.equal(lead.body.has('private'), false);
  assert.equal(lead.body.has('utm_term'), false);
  lead.accepted();
  assert.equal(contact.commands().length, 1);
  assert.equal(contact.commands()[0][2].product_family, 'ionizing_bar');
});

test('optional measurements default off, with independent controls', () => {
  const p = page();
  assert.deepEqual(p.scripts, []);
  assert.equal(p.submit().body.has('gclid'), false);
  p.choose(false, true);
  const adOnly = p.submit();
  assert.equal(adOnly.body.get('gclid'), 'Test_123');
  adOnly.accepted();
  assert.equal(p.commands().length, 0);
  assert.deepEqual(p.scripts, []);
  p.choose(true, false);
  p.choose(true, false);
  assert.equal(p.scripts.length, 1);
  assert.equal(p.submit().body.has('gclid'), false);
  assert.doesNotMatch(JSON.stringify(p.window.dataLayer), /Test_123|SECRET/);
});

test('clean cross-page campaign and accepted lead only once, even with duplicate callbacks', () => {
  const first = page();
  first.choose(true, true);
  const p = page('https://www.dg-sdk.com/contact', first.localStorage, first.sessionStorage);
  const a = p.submit('contact','selection');
  assert.equal(a.body.get('gclid'), 'Test_123');
  assert.equal(a.body.get('landing_path'), '/static-eliminator-manufacturer');
  assert.equal(a.body.has('utm_term'), false);
  assert.equal(p.commands().length, 0);
  a.accepted();
  a.accepted();
  const [[,name,params]] = p.commands();
  assert.equal(p.commands().length, 1);
  assert.equal(name, 'generate_lead');
  assert.equal(params.inquiry_type, 'selection');
  assert.equal(params.product_family, 'ionizing_bar');
  assert.equal(params.lead_id, a.body.get('lead_id'));
  assert.doesNotMatch(JSON.stringify(params), /Test_123|SECRET/);
});

test('home, support, email and WhatsApp remain distinct from quote conversions', () => {
  const p = page();
  p.choose(true, true);
  p.submit('home','other').accepted();
  p.submit('contact','support').accepted();
  p.submit('contact','other').accepted();
  p.click('mailto:SECRET@example.com');
  p.click('https://api.whatsapp.com/message/SECRET');
  p.click('tel:5550000');
  p.submit('product').accepted();
  assert.deepEqual(Array.from(p.commands(), c => c[1]), [
    'dg_home_inquiry', 'email_click', 'whatsapp_click', 'phone_click', 'generate_lead'
  ]);
  assert.doesNotMatch(JSON.stringify(p.commands()), /SECRET|5550000/);
});

test('catalogue clicks respect consent and never mix with successful inquiries', () => {
  const link = 'https://www.dg-sdk.com/contact?type=selection&product=PRIVATE#ct-form';
  const p = page();
  p.click(link, 'ion-blower-quote');
  p.choose(false, true);
  p.click(link, 'cleaner-selection');
  assert.equal(p.commands().length, 0);
  p.choose(true, false);
  for (const family of ['ion-bar', 'ion-blower', 'cleaner']) {
    for (const type of ['quote', 'selection']) p.click(link, family + '-' + type);
  }
  p.click(link, 'ion-bar-quote-PRIVATE');
  p.click(link, 'generate_lead');
  p.click(link);
  assert.deepEqual(Array.from(p.commands(), c => c[1]), [
    'ion_bar_quote_click', 'ion_bar_selection_click', 'ion_blower_quote_click',
    'ion_blower_selection_click', 'cleaner_quote_click', 'cleaner_selection_click'
  ]);
  assert.doesNotMatch(JSON.stringify(p.commands()), /PRIVATE|generate_lead|ct-form/);
});

test('catalogue quotes and editable selection referrals emit only a fixed product family', () => {
  const p = page();
  p.choose(true, false);
  const groups = {
    ionizing_bar: ['ST-G', 'ST-E', 'ST-F', 'Ionizing Bars', 'Ioniser bar', 'Static eliminator bar for PCB'],
    ionizing_blower: [
      'Ionizing Air Blowers', 'ESD ionizer fan', 'ionising blower', 'ST-S200 Compact Anti-Static Blower',
      'ST101A', 'ST104A', 'ST1200', 'ST-104A', 'ST‑S200', 'Anti static blower for PCB'
    ],
    web_cleaner: [
      'Web Cleaning Application', 'Web Cleaning Machine for Optical and Protective Film',
      'Paper Web Cleaning Trial', 'Film Web Cleaning Trial',
      'Web Cleaning System Review', 'Film converting and web cleaning', 'Contact web cleaner',
      'Roll-to-roll cleaner', 'Film Cleanliness Before Lamination', 'Continuous Web Cleaning for Optical Film'
    ],
    sheet_cleaner: [
      'STFK', 'Backlight Panel Cleaning Machine', 'LCM Module Cleaning Machine', 'Polarizer Cleaning Machine',
      'Inspection Stage Cleaning Machine for AOI', 'Pre-AOI Surface Cleaning', 'Coated Optical Film Cleaning Trial',
      'Cut Sheet Cleaning for Optical Film'
    ],
    pcb_cleaner: [
      'FPC 4-Axis Cleaning Machine', 'SMT600', 'STKF', 'PCB Vertical Cleaning Machine',
      'CCL Cleaning Machine', 'Circuit board cleaner', 'Brush and Vacuum Cleaning Machine',
      'PCB, FPC and copper-clad laminate cleaning', 'SMT board cleaning and component handling'
    ],
    web_sheet_cleaner: ['Contact Web Cleaners and Panel Cleaning Machines', 'Roll and Sheet Film Cleaning'],
    surface_cleaner: ['Dry Surface Cleaning'],
    other: ['Contact Cleaning Machine', 'PCB fixture', 'ST-G and ST1200', 'Household fan',
      'static control', 'STFK9', 'ST101A2', 'film', 'web design', 'SECRET@example.com'],
    unknown: ['', '   ', null]
  };
  for (const [group, names] of Object.entries(groups)) {
    for (const name of names) {
      for (const [where, type] of [['contact', 'selection'], ['product', 'quote']]) {
        const before = p.commands().length;
        const { body, accepted } = p.submit(where, type, name?.trim() ? name + ' SECRET' : name);
        assert.equal(p.commands().length, before);
        assert.equal(body.has('product_family'), false);
        accepted();
        accepted();
        assert.equal(p.commands().length, before + 1);
        const [,event,params] = p.commands().at(-1);
        assert.equal(event, 'generate_lead');
        assert.deepEqual({...params}, { send_to: 'G-1VWCSVC2C5', form_location: where,
          inquiry_type: type, product_family: group }, String(name));
      }
    }
  }
  assert.doesNotMatch(JSON.stringify(p.window.dataLayer), /SECRET/);
});

test('denied and withdrawn analytics suppress new families, and the generic home event stays unclassified', () => {
  const p = page();
  p.choose(false, false);
  p.submit('product','quote','ST104A').accepted();
  p.choose(true, false);
  const request = p.submit('contact','selection','Web Cleaning Application');
  p.choose(false, true);
  request.accepted();
  p.submit('product','quote','STKF').accepted();
  p.choose(true, false);
  p.submit('home','other','ST104A').accepted();
  assert.equal(p.commands().length, 1);
  assert.equal(p.commands()[0][1], 'dg_home_inquiry');
  assert.equal('product_family' in p.commands()[0][2], false);
});

test('withdrawal cancels in-flight conversions and removes attribution, even after opting back in', () => {
  const p = page();
  p.choose(true, true);
  const pending = p.submit();
  p.choose(false, false);
  p.click('mailto:test@example.com');
  assert.equal(p.sessionStorage.getItem('dgsdk.us.ionbars.v1'), null);
  p.choose(true, false);
  pending.accepted();
  assert.equal(p.commands().length, 0);
  assert.equal(p.scripts.length, 1);
});

test('an inaccessible browser store cannot block the inquiry flow', () => {
  const fail = () => { throw Error('Storage unavailable'); };
  const denied = { getItem: fail, setItem: fail, removeItem: fail };
  const p = page(url, denied, denied);
  p.choose(false, false);
  p.submit().accepted();
  assert.equal(p.scripts.length, 0);
  p.choose(true, false);
  p.submit().accepted();
  assert.equal(p.commands().length, 1);
});
