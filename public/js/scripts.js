/*!
* Start Bootstrap - Agency v7.0.12 (https://startbootstrap.com/theme/agency)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
*/
window.addEventListener("DOMContentLoaded",e=>{var n=function(){const e=document.body.querySelector("#mainNav");e&&(window.scrollY<=80?e.classList.remove("navbar-shrink"):e.classList.add("navbar-shrink"))};requestAnimationFrame(n),document.addEventListener("scroll",n);document.body.querySelector("#mainNav")&&new bootstrap.ScrollSpy(document.body,{target:"#mainNav",rootMargin:"0px 0px -40%"});const a=document.body.querySelector(".navbar-toggler");[].slice.call(document.querySelectorAll("#navbarResponsive .nav-link")).map(function(e){e.addEventListener("click",()=>{e.classList.contains("dropdown-toggle")||e.classList.contains("nav-icon-btn")||"none"!==window.getComputedStyle(a).display&&a.click()})})});

// The catalog names and URLs are verified against the built pages by sync-search.js.
document.addEventListener("DOMContentLoaded", function () {
  const box = document.getElementById("searchBox");
  const input = box && box.querySelector("input");
  if (!input) return;
  const toggle = document.getElementById("searchToggle");
  const dropdown = document.getElementById("searchDropdown");
  const products = [
    {name:"Industrial Static Eliminators",kw:"static control industrial static eliminator static eliminators industrial ionizers anti static ionizers bar or blower",url:"/products/static-eliminator",cat:"Static Control"},
    {name:"Ionizing Bars for Film and Assembly Lines",kw:"ionizing bar ionizer bar ion bar anti static bar anti-static bar antistatic bar static eliminator bar assembly line ionizer bars compare bars film web conveyor",url:"/products/static-eliminator/ionizing-bars",cat:"Ionizing Bars"},
    {name:"Ionizing Air Blowers for ESD Workstations",kw:"industrial ionizing air blowers & esd ionizer fans ionizer air fan ionizing air blower ionizing blower ionizer blower ion blower ioniser fan static eliminator fans static ionizer fan bench blower compare blowers ionized air blowers anti static blower",url:"/products/static-eliminator/ionizing-air-blowers",cat:"Ionizing Air Blowers"},
    {name:"Circuit Board Cleaning Machines and Film Cleaners",kw:"industrial cleaning machines surface cleaning pcb cleaning machine film cleaner contact roller brush vacuum",url:"/products/cleaning-machine",cat:"Cleaning Machines"},
    {name:"ST-G Intelligent Ionizing Bar",kw:"st-g intelligent ionizing bar with tungsten alloy electrodes ion bar ionizer bar anti static bar antistatic bar static eliminator bar static control bar esd pulsed ac assembly line ionizer bars bar ionizer ionizing bar static eliminator ionizing bar electrode stg st g",url:"/products/static-eliminator/st-g-series",cat:"Ionizing Bars"},
    {name:"ST-E Intelligent Ionizing Bar",kw:"ion bar ionizer bar anti static bar antistatic bar static eliminator bar static control bar esd assembly line ionizer bars bar ionizer wide web ste st e",url:"/products/static-eliminator/st-e-series",cat:"Ionizing Bars"},
    {name:"ST-F Intelligent Ionizing Bar",kw:"ion bar ionizer bar anti static bar antistatic bar static eliminator bar static control bar esd assembly line ionizer bars bar ionizer high speed stf st f",url:"/products/static-eliminator/st-f-series",cat:"Ionizing Bars"},
    {name:"ST-S200 Compact Anti-Static Blower for Enclosures",kw:"ion blower ionizer fan ionizing fan air ionizer mini compact static eliminator esd mini ionizer fan machine enclosure 24 v dc 24v st-s200 compact fan ionizer compact ionizing blower anti static blower esd blower enclosure ionizer sts200 st s200",url:"/products/static-eliminator/st-s200",cat:"Ionizing Air Blowers"},
    {name:"ST101A Benchtop Ionizing Blower",kw:"ion blower ionizer fan ionizing fan air ionizer bench top desktop static eliminator esd desktop ionizing air blower benchtop ionizer bench top ionizer st101a benchtop ionizer benchtop ionizing blowers bench ionizer anti static blower st-101a st 101a",url:"/products/static-eliminator/st-101a",cat:"Ionizing Air Blowers"},
    {name:"ST104A Horizontal Ionizing Air Blower",kw:"ion blower ionizer fan ionizing fan air ionizer horizontal static eliminator esd horizontal ion blower shared bench st-104a st 104a",url:"/products/static-eliminator/st-104a",cat:"Ionizing Air Blowers"},
    {name:"ST1200 Overhead Ionizing Air Blower",kw:"ion blower ionizer fan ionizing fan air ionizer horizontal overhead static eliminator esd horizontal ion fan wide area overhead ionizer suspended blower bench mount st-1200 st 1200",url:"/products/static-eliminator/st-1200",cat:"Ionizing Air Blowers"},
    {name:"Web Cleaning Machine for Roll-to-Roll Film",kw:"roller web cleaner dust removal particle removal universal roll chip universal cleaning machine roll-to-roll cleaner optical film protective film roll and sheet continuous web cleaner web cleaner for optical and protective film web cleaning machine for optical and protective film web cleaning equipment web cleaner machine web cleaning system film web cleaner web cleaning machine for film rolls roll to roll film cleaner roll-to-roll web cleaner film cleaning machine film web cleaning",url:"/products/cleaning-machine/roll-chip-cleaner",cat:"Cleaning Machine"},
    {name:"Contact Web Cleaners and Panel Cleaners",kw:"adhesive roller sticky roller tacky roller elastomer roller contact cleaner web cleaner dust removal particle removal web cleaning system for paper and film web cleaning downtime calculator contact web cleaner contact web cleaning contact cleaning machine for webs and panels web cleaning equipment web cleaning machine paper web cleaning",url:"/products/cleaning-machine/contact-cleaning-machine",cat:"Cleaning Machine"},
    {name:"Brush and Vacuum Cleaning Machine",kw:"vacuum brush non contact non-contact noncontact brush and vacuum adhesive-free cleaner dry cleaner pcb brush cleaner dust removal particle removal stmt750",url:"/products/cleaning-machine/non-contact-cleaning-machine",cat:"Cleaning Machine"},
    {name:"Polarizer Precision Cleaning Machine",kw:"polariser optical film polarizer cleaner dust removal particle removal",url:"/products/cleaning-machine/polarizer-cleaner",cat:"Cleaning Machine"},
    {name:"FPC 4-Axis Cleaning Machine (STXT Series)",kw:"flexible printed circuit fpc fpc cleaner stxt640 stxt840 dust removal particle removal",url:"/products/cleaning-machine/fpc-4-axis-cleaner",cat:"Cleaning Machine"},
    {name:"FPC 8-Axis Cleaning Machine (STXS Series)",kw:"flexible printed circuit fpc fpc cleaner stxs640 stxs840 dust removal particle removal",url:"/products/cleaning-machine/fpc-8-axis-cleaner",cat:"Cleaning Machine"},
    {name:"STFK Sheet Cleaning Machine for Optical Film",kw:"cut sheet cleaner film cleaner dust removal particle removal large format large size optical film cleaning machine sheet cleaner stfk sheet cleaner",url:"/products/cleaning-machine/optical-film-cleaner",cat:"Cleaning Machine"},
    {name:"LCM Module Industrial Cleaning Machine",kw:"liquid crystal module display lcm cleaner dust removal particle removal lcd module cleaning machine lcm machine lcm cleaning module cleaner lcd panel cleaner",url:"/products/cleaning-machine/lcm-cleaner",cat:"Cleaning Machine"},
    {name:"STKF Dry PCB Cleaning Machine for Rigid Panels",kw:"stkf dry circuit board cleaning machine for rigid panels printed circuit board cleaning machine pcb cleaner pcb cleaning equipment surface cleaner dust removal particle removal rigid panels stkf pcb surface cleaning machine bare board rigid panel cleaner stkf series pcb cleaning machine for rigid panels pcb board cleaning machine circuit board cleaner st kf",url:"/products/cleaning-machine/pcb-cleaner",cat:"Cleaning Machine"},
    {name:"PCB Vertical Cleaning System",kw:"printed circuit board vertical vertical pcb cleaner stc-640 dust removal particle removal",url:"/products/cleaning-machine/pcb-vertical-cleaner",cat:"Cleaning Machine"},
    {name:"SMT600 Inline SMT Cleaning Machine for Bare PCBs",kw:"surface mount technology smt inline cleaner smt pcb cleaner pcb cleaning equipment before solder paste printing dust removal particle removal inline pcb cleaner pre-print bare board smt600 inline pcb cleaning machine smt stencil printer infeed smt pcb cleaning machine",url:"/products/cleaning-machine/smt-cleaner",cat:"Cleaning Machine"},
    {name:"Backlight Panel Cleaning Machine",kw:"back light panel display backlight cleaner dust removal particle removal",url:"/products/cleaning-machine/backlight-cleaner",cat:"Cleaning Machine"},
    {name:"CCL Cleaning Machine ST DT1340",kw:"copper clad laminate ccl cleaner dust removal particle removal",url:"/products/cleaning-machine/ccl-cleaner",cat:"Cleaning Machine"},
    {name:"Inspection Stage Cleaning Machine",kw:"inspection stage table panel cleaner dust removal particle removal stxt",url:"/products/cleaning-machine/inspection-cleaner",cat:"Cleaning Machine"}
  ];

  // Keep non-product destinations separate from the canonical product index.
  const home = { name: "Shidike", url: "/", cat: "Home" };
  const about = { name: "About Shidike", url: "/about", cat: "Company" };
  const contact = { name: "Contact Shidike", url: "/contact", cat: "Sales and support" };
  const guides = { name: "Shidike tools and guides", url: "/resources", cat: "Resources" };

  function normalize(text) {
    return text.normalize("NFKC").toLowerCase()
      .replace(/[\s\u2010-\u2015\u2212-]+/g, " ").trim()
      .replace(/\b(st|smt) (?=[a-z]?\d|[gef]\b|kf\b|fk\b)/g, "$1");
  }

  const index = products.map(item => ({
    item, terms: [item.name, item.cat, item.kw].map(normalize)
  }));

  function results(text) {
    // The brand can precede or follow a model number copied from a quote.
    const full = normalize(text);
    const query = full.replace(/\b(?:shi ?di ?ke|(?:https?:\/\/)?(?:www\.)?dg ?sdk(?:\.com\/?)?)\b\/?|史帝克/g, " ")
      .replace(/\s+/g, " ").trim();
    if (query !== full) {
      if (!query || query === "home") return [home, about, contact, guides];
      if (/^(about( us)?|company|factory)$/.test(query)) return [about, contact];
      if (/^(contact( us)?|email|phone|whatsapp|support|address|manuals?|quote)$/.test(query)) return [contact];
      if (/^(resources|guides?|downloads?)$/.test(query)) return [guides];
    }
    if (!query) return [];
    let hits = index.filter(({ terms }) => terms.some(value => value.includes(query)));
    // A model followed by a product type can omit an adjective in the full name.
    if (!hits.length && /^(?:st[a-z]{0,3}\d+[a-z]*|st[gfe]|st[kf]{2}|smt\d+) /.test(query)) {
      const words = query.split(" ").filter(word => !/^(series|specs|specifications|datasheet)$/.test(word));
      hits = index.filter(({ terms }) => {
        const tokens = terms.join(" ").split(" ");
        return words.every(word => tokens.includes(word));
      });
    }
    return hits.slice(0, 8).map(hit => hit.item);
  }

  input.id = "searchInput";
  input.setAttribute("autocomplete", "off");
  const list = document.createElement("ul");
  list.id = "searchResults";
  list.className = "search-results";
  box.appendChild(list);

  function showResults() {
    list.innerHTML = "";
    if (!input.value.trim()) {
      list.style.display = "none";
      return;
    }
    const matches = results(input.value);
    if (!matches.length) list.innerHTML = '<li class="search-no-result">No products found</li>';
    for (const item of matches) {
      const row = document.createElement("li");
      row.innerHTML = '<a href="' + item.url + '"><span class="sr-name">' + item.name +
        '</span><span class="sr-cat">' + item.cat + '</span></a>';
      list.appendChild(row);
    }
    list.style.display = "block";
  }

  function close() {
    list.style.display = "none";
    dropdown?.classList.remove("active");
    toggle?.setAttribute("aria-expanded", "false");
  }

  toggle?.addEventListener("click", function (event) {
    event.stopPropagation();
    if (dropdown.classList.contains("active")) return close();
    dropdown.classList.add("active");
    toggle.setAttribute("aria-expanded", "true");
    showResults();
    input.focus();
  });
  input.addEventListener("focus", showResults);
  input.addEventListener("input", showResults);
  input.addEventListener("keydown", function (event) {
    if (event.isComposing) return;
    if (event.key === "Enter" && list.style.display === "block") {
      const first = list.querySelector("a");
      if (first) window.location.href = first.href;
    }
    if (event.key === "Escape") {
      close();
      toggle?.focus();
    }
  });
  box.addEventListener("click", event => event.stopPropagation());
  document.addEventListener("click", close);
});

document.addEventListener("DOMContentLoaded",function(){if(!(window.innerWidth>=768)){var e=document.querySelector(".floating-social:not(.floating-top-only)");if(e){var n=["email","whatsapp","top"],a=Array.from(e.querySelectorAll(".float-btn")),t=a.filter(function(e){return n.some(function(n){return e.classList.contains(n)})}),i=a.filter(function(e){return!n.some(function(n){return e.classList.contains(n)})}),c=document.createElement("div");c.className="float-social-group",c.style.cssText="display:none;flex-direction:column;gap:8px;",i.forEach(function(e){c.appendChild(e)});var r=document.createElement("button");r.className="float-btn float-toggle",r.setAttribute("aria-label","More social links"),r.innerHTML='<i class="fas fa-plus"></i>',r.addEventListener("click",function(){var e="flex"===c.style.display;c.style.display=e?"none":"flex",r.classList.toggle("open",!e),r.innerHTML=e?'<i class="fas fa-plus"></i>':'<i class="fas fa-times"></i>'}),e.innerHTML="",e.appendChild(c),e.appendChild(r),t.forEach(function(n){e.appendChild(n)})}}});
