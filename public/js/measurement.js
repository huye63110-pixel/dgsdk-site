(() => {
  'use strict';

  const stream = 'G-1VWCSVC2C5';
  // A preview uses the same static assets as production. Keep the consent
  // controls testable there without sending visits or attributing test leads.
  const production = location.origin === 'https://www.dg-sdk.com';
  const consentKey = 'dgsdk.consent.v1';
  const attributionKey = 'dgsdk.us.ionbars.v1';
  const lifetime = 180 * 86400;
  const windowMs = 30 * 60 * 1000;
  const banner = document.querySelector('#dg-consent');
  const dialog = document.querySelector('#dg-settings');
  const analyticsBox = document.querySelector('#dg-analytics');
  const adsBox = document.querySelector('#dg-ads');
  let choice;
  let firstTouch;
  let loaded = false;
  let revision = 0;
  let cleanupTimer;

  // Only recognise fields used by the US bar campaign. Never copy the raw
  // query, an arbitrary product description or an inquiry into a Google event.
  const terms = new Set([
    'ionizing bar manufacturer', 'ionizing bar supplier', 'ionizing bar price',
    'static eliminator bar manufacturer', 'anti static bar supplier',
    'ionizer bar manufacturer', 'custom ionizing bar', 'static eliminator bar',
    'ionizing bar static eliminator', 'assembly line ionizer bars', 'anti static bar',
    'ionizing bar for film', 'ionizing bar', 'ionizing bar for packaging',
    'pulsed ac ionizing bar'
  ]);
  const clickId = /^[A-Za-z0-9_-]{1,512}$/;
  const fields = {
    utm_source: /^google$/, utm_medium: /^cpc$/, utm_campaign: /^us_ionbars_30d$/,
    utm_content: /^\d{1,20}-\d{1,20}$/, device: /^[mct]$/, matchtype: /^[epb]$/,
    gclid: clickId, gbraid: clickId, wbraid: clickId,
    landing_path: /^\/(?:static-eliminator-manufacturer|products\/static-eliminator(?:\/(?:ionizing-bars|st-[gef]-series))?|contact)?$/
  };

  function read(key) {
    try {
      const storage = key === consentKey ? localStorage : sessionStorage;
      return JSON.parse(storage.getItem(key));
    } catch { return null; }
  }
  function write(key, value) {
    try {
      const storage = key === consentKey ? localStorage : sessionStorage;
      if (value) storage.setItem(key, JSON.stringify(value));
      else storage.removeItem(key);
    } catch { /* In private browsing keep choices in this document only. */ }
  }

  function campaign(get) {
    const safe = {};
    for (const [key, pattern] of Object.entries(fields)) {
      const value = get(key);
      if (typeof value === 'string' && pattern.test(value)) safe[key] = value;
    }
    const term = get('utm_term');
    if (typeof term === 'string' && terms.has(term.trim().toLowerCase())) {
      safe.utm_term = term.trim().toLowerCase();
    }
    if (safe.landing_path && (safe.gclid || safe.gbraid || safe.wbraid ||
        (safe.utm_source && safe.utm_medium && safe.utm_campaign))) return safe;
    return null;
  }

  function currentCampaign() {
    if (!choice?.ads) return null;
    const query = new URLSearchParams(location.search);
    return campaign(key => key === 'landing_path'
      ? location.pathname.replace(/\/$/, '') || '/' : query.get(key));
  }

  function forgetCampaign() {
    clearTimeout(cleanupTimer);
    firstTouch = null;
    write(attributionKey, null);
  }
  function rememberCampaign() {
    const saved = firstTouch || read(attributionKey);
    const now = Date.now();
    const valid = saved?.expires > now && saved.expires <= now + windowMs &&
      campaign(key => saved.data?.[key]);
    const data = valid || currentCampaign();
    forgetCampaign();
    if (!data) return;
    const expires = valid ? saved.expires : now + windowMs;
    firstTouch = { data, expires };
    write(attributionKey, firstTouch);
    cleanupTimer = setTimeout(forgetCampaign, expires - now);
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  function permissions(analytics, ads) {
    return {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: ads ? 'granted' : 'denied',
      ad_user_data: ads ? 'granted' : 'denied',
      ad_personalization: 'denied'
    };
  }
  gtag('consent', 'default', permissions(false, false));

  function configureTag() {
    const analytics = production && !!choice?.analytics;
    const ads = analytics && choice.ads;
    window['ga-disable-' + stream] = !analytics;
    const url = new URL(location.origin + location.pathname);
    if (ads) {
      for (const [key, value] of Object.entries(currentCampaign() || {})) {
        if (key !== 'landing_path') url.searchParams.set(key, value);
      }
    }
    let referrer = '';
    try { referrer = new URL(document.referrer).origin + '/'; } catch { /* direct visit */ }
    gtag('set', {
      page_location: url.href, page_referrer: referrer,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      ads_data_redaction: !ads, cookie_expires: lifetime, cookie_update: false
    });
    gtag('consent', 'update', permissions(analytics, ads));
    if (!analytics || loaded) return;
    loaded = true;
    // This published GTM container already configures the GA4 stream.
    // A second Google tag or a second page_view would inflate the results.
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-N7LNCMJ4';
    document.head.appendChild(script);
  }

  function clearCookies(pattern) {
    try {
      for (const pair of document.cookie.split(';')) {
        const name = pair.trim().split('=')[0];
        if (!pattern.test(name)) continue;
        for (const domain of ['', '; Domain=' + location.hostname, '; Domain=dg-sdk.com']) {
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
        }
      }
    } catch { /* Storage may be unavailable. */ }
  }
  function apply(next) {
    revision++;
    const old = choice;
    choice = next;
    banner.hidden = !!choice;
    if (production && choice?.ads) rememberCampaign();
    else if (old?.ads || read(attributionKey)) forgetCampaign();
    if (loaded || choice?.analytics) configureTag();
    if (!choice?.analytics) clearCookies(/^_ga(?:_|$)/);
    if (!choice?.ads || !choice.analytics) clearCookies(/^_gcl_/);
  }
  function restore() {
    const saved = read(consentKey);
    const valid = typeof saved?.analytics === 'boolean' && typeof saved.ads === 'boolean'
      && saved.expires > Date.now() && saved.expires <= Date.now() + lifetime * 1000;
    apply(valid ? saved : null);
  }
  function choose(analytics, ads) {
    const next = { analytics, ads, expires: Date.now() + lifetime * 1000 };
    if (dialog.open) dialog.close();
    write(consentKey, next);
    apply(next);
  }
  function track(name, params) {
    if (production && choice?.analytics && choice.expires > Date.now()) {
      gtag('event', name, { send_to: stream, ...params });
    }
  }

  // The editable product field may contain personal details. Return only a
  // fixed category, never a model, query string or part of the input.
  function productFamily(product) {
    const name = typeof product === 'string' ? product.trim().replace(/\s+/g, ' ').replace(/[‑–]/g, '-') : '';
    if (!name) return 'unknown';
    const bar = /\b(?:ioni[zs](?:ing|er) bars?|static eliminator bars?|st-[gef])\b/i.test(name);
    const blower = /\b(?:(?:ioni[zs](?:ing|er)|anti[- ]?static|static eliminator) (?:air )?(?:blowers?|fans?)|st-?(?:s200|101a|104a|1200))\b/i.test(name);
    const web = /\b(?:(?:web|roll[- ]to[- ]roll) clean(?:ing|ers?)|film cleanliness before lamination)\b/i.test(name);
    const sheet = /\b(?:(?:sheet|panel|polarizer|lcm module|inspection stage) clean(?:ing|ers?)|optical film cleaning trial|pre-aoi surface cleaning|stfk)\b/i.test(name);
    // PCB and film alone can also describe the workpiece for an ionizer.
    const pcb = /\b(?:smt600|stkf|stxt|stxs|stc-640|st-dt1340|stmt750|brush and vacuum cleaning machine)\b/i.test(name)
      || /\b(?:pcb|fpc|ccl|circuit board|smt board|copper-clad laminate) (?:(?:4-axis|8-axis|vertical|roller|surface) )?clean(?:ing|ers?)\b/i.test(name);
    const both = /\broll and sheet film cleaning\b/i.test(name) || (web && sheet);
    const families = [];
    if (/^dry surface cleaning\b/i.test(name)) families.push('surface_cleaner');
    if (bar) families.push('ionizing_bar');
    if (blower) families.push('ionizing_blower');
    if (pcb) families.push('pcb_cleaner');
    if (both) families.push('web_sheet_cleaner');
    else if (web) families.push('web_cleaner');
    else if (sheet) families.push('sheet_cleaner');
    return families.length === 1 ? families[0] : 'other';
  }

  // Callers keep the token private and call success only after Formspree
  // accepts the POST. A retry, revocation or double callback cannot replay it.
  const pending = new WeakMap();
  window.dgAttribution = {
    prepare(body, location, type, product) {
      if (!production || !choice || choice.expires <= Date.now()) return;
      const home = location === 'home';
      if (!home && (!['product','contact'].includes(location) ||
          !['quote','selection'].includes(type))) return;
      const params = { form_location: location };
      if (!home) {
        params.inquiry_type = type;
        params.product_family = productFamily(product);
      }
      if (choice.ads && firstTouch?.expires > Date.now()) {
        if (!body.has('lead_id') && window.crypto?.randomUUID) {
          params.lead_id = crypto.randomUUID();
          body.append('lead_id', params.lead_id);
        }
        for (const [key, value] of Object.entries(firstTouch.data)) {
          if (!body.has(key)) body.append(key, value);
        }
      }
      if (!choice.analytics) return;
      const token = {};
      pending.set(token, { revision, name: home ? 'dg_home_inquiry' : 'generate_lead', params });
      return token;
    },
    success(token) {
      const event = pending.get(token);
      pending.delete(token);
      if (event?.revision === revision) track(event.name, event.params);
    }
  };

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-consent]');
    if (button) {
      switch (button.dataset.consent) {
        case 'settings':
          analyticsBox.checked = !!choice?.analytics;
          adsBox.checked = !!choice?.ads;
          dialog.showModal();
          break;
        case 'close': dialog.close(); break;
        case 'accept': choose(true, true); break;
        case 'reject': choose(false, false); break;
        case 'save': choose(analyticsBox.checked, adsBox.checked); break;
      }
      return;
    }
    const link = event.target.closest('a[href]');
    if (!link || !choice?.analytics) return;
    const area = link.closest('footer') ? 'footer' : link.closest('header') ? 'header' : 'content';
    const params = { link_area: area };
    if (link.protocol === 'mailto:') track('email_click', params);
    else if (link.protocol === 'tel:') track('phone_click', params);
    else if (['wa.me','whatsapp.com','api.whatsapp.com','web.whatsapp.com'].includes(link.hostname)) {
      track('whatsapp_click', params);
    } else {
      // Contact intent is separate from an accepted form. Never pass link
      // labels, destinations or arbitrary attribute values into Analytics.
      const action = link.dataset.cta;
      if (/^(ion-bar|ion-blower|cleaner)-(quote|selection)$/.test(action)) {
        track(action.replaceAll('-', '_') + '_click', params);
      }
    }
  }, true);

  window.addEventListener('storage', event => {
    if (event.key === consentKey || event.key === null) restore();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  restore();
})();
