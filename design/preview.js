const byId = id => document.getElementById(id);
const phones = [...document.querySelectorAll('.phone')];
const logo = '<img class="lotus" src="assets/lotus.svg" alt="">';

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
}

const destinations = [
  ['support', 'Support a friend', 'hand-heart', 'sage'],
  ['find', 'Find Landing Pad', 'map-pin', 'honey'],
  ['pairs', 'Interactions', 'blend', 'peach'],
  ['profiles', 'Substances', 'book-open', 'lime'],
  ['care', 'Aftercare', 'sprout', 'sage']
];
const names = Object.keys(substanceDrafts);

function home() {
  const tiles = destinations.map(([id, label, symbol, tint]) => `
    <button class="tile ${tint}" data-go="${id}">
      ${icon(symbol)}${icon('arrow-right')}<span>${label}</span>
    </button>`);
  return `<div class="hero">${logo}<h2>The Landing Pad</h2><p>Psycare at Blazing Swan</p></div>
    <div class="grid">
      <button class="help" data-go="help">${icon('life-buoy')} Get help now</button>
      ${tiles.join('')}
    </div>
    <button class="link centre" data-go="about">${icon('info')} About this guide</button>`;
}

function row(symbol, title, detail) {
  return `<div class="row"><span>${icon(symbol)}</span>
    <div><h3>${title}</h3><p>${detail}</p></div></div>`;
}

function tip(symbol, text) {
  return `<li class="row"><span>${icon(symbol)}</span><p>${text}</p></li>`;
}

function support() {
  return `<ul class="tips">
      ${tip('cross', '<strong>Physical symptoms or safety concerns?</strong> At Blazing Swan, get the <strong>Medics.</strong> Anywhere else, call <strong>000.</strong>')}
      ${tip('ear', 'Move somewhere <strong>quieter</strong> and less stimulating.')}
      ${tip('heart', 'Stay with <strong>someone you trust.</strong>')}
      ${tip('messages-square', '<strong>Speak calmly</strong> and reassuringly.')}
      ${tip('users-round', '<strong>Avoid crowding,</strong> judging or overwhelming the person with questions.')}
      <li><button class="row camp-link" data-go="find" aria-label="At Blazing Swan, ask The Landing Pad for support. Find Landing Pad">
        <span>${icon('hand-heart')}</span>
        <span>At Blazing Swan, ask <strong>The Landing Pad</strong> for support.</span>
        ${icon('chevron-right')}
      </button></li>
    </ul>`;
}

function mapView() {
  const marker = `<span class="pin">${logo}</span><span class="pin-label">Landing Pad</span>`;
  return `<p class="edition">Blazing Swan 2026 · Simplified maps</p>
    <div class="map-switch" role="group" aria-label="Map view">
      <button data-view="near" aria-pressed="true">${icon('map-pin')} Close-up</button>
      <button data-view="wide" aria-pressed="false">${icon('map')} Wider map</button>
    </div>
    <div data-map="near">
      <div class="map">
        <img src="assets/blazing-swan-2026.svg" alt="Landing Pad opposite Bliss Way on Swan Street. Rangers and Medics are to its left on this map.">
        ${marker}
      </div>
      <h3 class="subhead">Swan Street at Bliss Way</h3>
      <p>Look opposite Bliss Way near GC 19.</p>
      <button class="primary" data-go="location">${icon('locate-fixed')} Use my location</button>
      ${row('cross', 'Medics', 'Look for the cross to the left of Rangers on this map.')}
    </div>
    <div data-map="wide" hidden>
      <div class="map">
        <img src="assets/blazing-swan-2026-overview.svg" alt="The Esplanade curves around Cave Rock past the Temple and Effigy. Music camps are on the right. Landing Pad is below the Effigy, across from Bliss Way.">
        ${marker}
      </div>
      <h3 class="subhead">From the music camps</h3>
      <p>From 6105, Abode or Funkazba, look for Swan Street on the Esplanade near the Effigy. Landing Pad is past Cross Road, opposite Bliss Way.</p>
    </div>
    <a class="map-source" href="https://blazingswan.com.au/event-map">Full Blazing Swan map · Online</a>`;
}

function pairs() {
  const options = names.map(name => `<option>${name}</option>`).join('');
  return `<p>Choose two substances to check for a reviewed assessment.</p>
    <label>First substance<select><option value="">Choose one</option>${options}</select></label>
    <label>Second substance<select><option value="">Choose another</option>${options}</select></label>
    <div role="status"></div><button class="link" data-go="pairs">Clear both</button>`;
}

function updatePair(phone) {
  const [first, second] = phone.querySelectorAll('select');
  for (const select of [first, second]) {
    const other = select === first ? second : first;
    for (const option of select.options) {
      option.disabled = Boolean(option.value) && option.value === other.value;
    }
  }
  phone.querySelector('[role=status]').innerHTML = first.value && second.value
    ? `<div class="notice"><h3>No reviewed information for this pair</h3>
       <p>The risks are unknown. A missing assessment gives no assurance of safety.</p></div>` : '';
}

// The reference image identifies neither a substance nor a route.
const exampleRoutes = [{
  route: 'Unspecified',
  doses: [
    ['Threshold', '5 mg'],
    ['Light', '10–15 mg'],
    ['Common', '15–25 mg'],
    ['Strong', '25–45 mg'],
    ['Heavy', '45+ mg']
  ],
  duration: [
    ['Total', '5–7 h'],
    ['Onset', '20–40 min'],
    ['Come up', '60–90 min'],
    ['Peak', '60–90 min'],
    ['Offset', '2.5–3.5 h'],
    ['After effects', '2–4 h']
  ]
}];

function profileTable(title, route, rows) {
  return `<table class="profile-table">
    <caption><span>${title}</span>${route ? `<span class="route">Route · ${route}</span>` : ''}</caption>
    <tbody>${rows.map(([label, value]) =>
      `<tr><th scope="row">${label}</th><td>${value}</td></tr>`
    ).join('')}</tbody>
  </table>`;
}

function routeTables(routes) {
  return routes.map(({route, doses, duration}) =>
    profileTable('Dose', route, doses) +
    profileTable('Duration', routes.length > 1 ? route : '', duration)
  ).join('');
}

const exampleProfile = {
  category: 'Unspecified',
  effects: 'The substance is unknown. These figures alone can’t tell you what effects to expect.',
  risk: 'An unknown substance may have different contents or strength than expected.',
  tips: [
    'Avoid taking anything you can’t identify.',
    'Stay with someone you trust.',
    'If you feel unwell, get emergency help and tell them what you know.'
  ],
  sources: [festivalGuide, emergencyGuide]
};

function profile(name) {
  const example = name === 'Example profile';
  const data = example ? exampleProfile : substanceDrafts[name];
  const sources = [...data.sources];
  if (data.factSheet) {
    sources.unshift([`Alcohol and Drug Foundation · ${name}`, `https://adf.org.au/drug-facts/${data.factSheet}/`]);
  }
  return `${example ? '<p class="example-note">Design example only · Unverified figures</p>' : ''}
    <p class="category"><strong>Category</strong> ${data.category}</p>
    <p><strong>Effects</strong> ${data.effects}</p>
    ${example ? routeTables(exampleRoutes) : `<h3 class="subhead">Dose &amp; duration</h3>
      <p>There are no reviewed ranges for this substance yet.</p>`}
    <h3 class="subhead">Main risk</h3>
    <p>${data.risk}</p>
    <h3 class="subhead">Harm reduction tips</h3>
    <ol class="advice">${data.tips.map(text => `<li>${text}</li>`).join('')}</ol>
    <details><summary>Sources · Opens online</summary>
      <ul class="sources">${sources.map(([title, url]) =>
        `<li><a href="${url}">${title}</a></li>`).join('')}</ul>
    </details>`;
}

function profiles() {
  return `<details class="picker">
      <summary><span class="sr">Choose a substance. Selected </span><span class="selection">Example profile</span>${icon('chevron-right')}</summary>
      <label class="search">${icon('search')}<input type="search" aria-label="Search by name or alias"
        placeholder="Search by name or alias"></label>
      <p role="status"></p>
      <div class="list">${['Example profile', ...names].map(name =>
        `<button data-name="${name}">${name}</button>`
      ).join('')}</div>
    </details>
    <div class="profile">${profile('Example profile')}</div>`;
}

function aftercare() {
  return `<p>For the first few days after leaving Blazing Swan.</p>
    <h3 class="subhead">Settling back in</h3>
    <ul class="tips">
      ${tip('moon', '<strong>Make time to rest.</strong> Find a quiet spot. Even if you can’t sleep, you can lie down and take a break.')}
      ${tip('utensils', '<strong>Look after the basics.</strong> Eat nourishing food and drink enough water.')}
      ${tip('sprout', '<strong>Get some fresh air.</strong> If you feel up to it, spend some time in nature. Sit in a garden or take a gentle walk somewhere green.')}
      ${tip('heart', '<strong>Give your body a break.</strong> If you’re coming down, avoid using alcohol or other recreational drugs to get through it.')}
      ${tip('messages-square', '<strong>Check in with a friend.</strong> Try “I’m feeling a bit flat. Can we talk?”')}
    </ul>
    <h3 class="subhead">When to reach out</h3>
    <p>Talk to a GP if low mood, anxiety or changes in sleep worry you, get worse or make daily life harder.</p>
    <h3 class="subhead">Support in WA</h3>
    <details><summary>Perth and Peel</summary>Mental Health Emergency Response Line</details>
    <details><summary>Regional and remote WA</summary>Rurallink</details>
    <details><summary>Across Australia</summary>Lifeline and Beyond Blue</details>
    <p class="notice">Crew preview · Verified hours and contact options will appear here after review.</p>
    <p class="aftercare-emergency">If someone has trouble breathing, has a seizure or is hard to wake, call 000 for an ambulance.</p>
    <details><summary>Sources · Opens online</summary>
      <ul class="sources">
        <li><a href="https://adf.org.au/insights/alcohol-drugs-partying/">Alcohol and Drug Foundation · After a big weekend</a></li>
        <li><a href="https://adf.org.au/insights/drug-comedowns/">Alcohol and Drug Foundation · Drug comedowns</a></li>
        <li><a href="https://www.eatforhealth.gov.au/guidelines/australian-guide-healthy-eating">Eat for Health · Australian guide to healthy eating</a></li>
        <li><a href="https://www.healthdirect.gov.au/symptoms/signs-of-mental-health-issues">Healthdirect · Mental health signs</a></li>
        <li><a href="https://www.healthdirect.gov.au/healthy-living/alcohol-and-drugs/drug-overdose">Healthdirect · Overdose signs</a></li>
      </ul>
    </details>`;
}

const pages = {
  support: ['Support a friend', support],
  find: ['Find Landing Pad', mapView],
  pairs: ['Interactions', pairs],
  profiles: ['Substances', profiles],
  care: ['Aftercare', aftercare],
  location: ['Location unavailable', () => `<p>Use the landmarks on the map to find Swan Street at Bliss Way.</p>
    <button class="primary" data-go="find">${icon('map')} Back to directions</button>`],
  help: ['Get help now', () => `<section class="notice where festival">
      <h3>${icon('tent')} At Blazing Swan</h3>
      <p><strong>Unwell, hurt or unsafe?</strong> Go to the Medics.</p>
      <p><strong>Having a hard time?</strong> Come to The Landing Pad.</p>
      <button class="primary" data-go="find">${icon('map-pin')} Find them on the map</button>
    </section>
    <section class="notice where elsewhere">
      <h3>${icon('house')} Anywhere else</h3>
      <p>Home, parties and other events.</p>
      <button class="help call">${icon('phone')} Call 000</button>
    </section>
    <ul class="tips">
      ${tip('cross', '<strong>Can’t leave the person at Blazing Swan?</strong> Ask anyone nearby to bring a Medic or Ranger. Tell them your nearest landmark.')}
      ${tip('phone', '<strong>Not sure if it’s serious?</strong> Call Poisons Information on 13 11 26, 24 hours a day.')}
    </ul>
    <p class="notice">This preview cannot place a call or send your location.</p>
    <button class="primary" data-go="support">Support a friend ${icon('arrow-right')}</button>`],
  about: ['About this guide', () => `<p>A harm reduction companion from The Landing Pad crew for Blazing Swan, home, parties and other events. In design review.</p>
    <details open><summary>Offline access</summary>The planned app will check every saved file before showing “Ready offline”. This preview demonstrates the screens only.</details>
    <details><summary>Privacy</summary>Lookups stay on this screen. This preview uses no sensors, accounts or trackers.</details>
    <details><summary>Sources &amp; licences</summary>Drafts draw on the workshop guide and crew brief. See the <a href="../CONTENT-LICENSES.md">rights register</a> and <a href="../docs/PRD.md">review plan</a>.</details>`]
};

function show(phone, page, focus = false) {
  const atHome = page === 'home';
  const heading = atHome ? 'The Landing Pad' : pages[page][0];
  phone.setAttribute('aria-label', `${heading} · Preview ${phones.indexOf(phone) + 1}`);
  const content = atHome ? home() : `
    <div class="bar"><button data-go="home">${icon('arrow-left')} Home</button>${logo}</div>
    <div class="content"><h2>${heading}</h2>${pages[page][1]()}</div>`;
  phone.innerHTML = `<div class="scroll">${content}</div>
    ${atHome || page === 'help' ? '' : `<div class="dock">
      <button class="help" data-go="help">${icon('life-buoy')} Get help now</button></div>`}`;
  if (focus) {
    const title = phone.querySelector('h2');
    title.tabIndex = -1;
    title.focus({preventScroll: true});
  }
}

function reset() {
  for (const phone of phones) show(phone, phone.dataset.start);
}

function filterProfiles(picker) {
  const term = picker.querySelector('input').value.trim().toLowerCase();
  let count = 0;
  for (const button of picker.querySelectorAll('[data-name]')) {
    button.hidden = !button.dataset.name.toLowerCase().includes(term);
    if (!button.hidden) count++;
  }
  picker.querySelector('[role=status]').textContent = count ? '' : 'No matches. Try another name.';
}

for (const phone of phones) {
  phone.addEventListener('click', event => {
    const button = event.target.closest('[data-go]');
    if (button) return show(phone, button.dataset.go, true);

    const view = event.target.closest('[data-view]');
    if (view) {
      for (const control of phone.querySelectorAll('[data-view]')) {
        control.setAttribute('aria-pressed', String(control === view));
      }
      for (const panel of phone.querySelectorAll('[data-map]')) {
        panel.hidden = panel.dataset.map !== view.dataset.view;
      }
      return;
    }

    const option = event.target.closest('[data-name]');
    if (!option) return;
    const picker = option.closest('.picker');
    picker.querySelector('.selection').textContent = option.dataset.name;
    phone.querySelector('.profile').innerHTML = profile(option.dataset.name);
    picker.open = false;
    picker.querySelector('input').value = '';
    filterProfiles(picker);
    picker.querySelector('summary').focus();
    phone.querySelector('.scroll').scrollTop = 0;
  });
  phone.addEventListener('change', event => {
    if (event.target.matches('select')) updatePair(phone);
  });
  phone.addEventListener('input', event => {
    if (event.target.matches('.picker input')) filterProfiles(event.target.closest('.picker'));
  });
}

function renderGuide() {
  const colours = ['cream', 'olive', 'citron', 'ochre', 'gold', 'gum', 'clay', 'urgent'];
  const tokens = getComputedStyle(document.documentElement);
  byId('guide').innerHTML = `<div class="brand-panel">${logo}
      <h2>The Landing Pad</h2><p>Festival companion</p></div>
    <div class="type-panel"><small>Typography</small>
      <h2>Support a friend</h2><p>Fraunces · 800 · Headings</p>
      <h3>Stay with someone you trust.</h3><p>DM Sans · 400 / 700 · Body and controls</p></div>
    <div class="palette">${colours.map(key => `<div><div class="swatch" style="background:var(--${key})"></div>
      <b>${key}</b><code>${tokens.getPropertyValue('--'+key).trim()}</code></div>`).join('')}</div>
    <div class="pattern"><small>Action hierarchy</small>
      <div class="primary">${icon('locate-fixed')} Use my location</div>
      <div class="help">${icon('life-buoy')} Get help now</div>
      <p>Reserve terracotta for urgent help. Use words with every icon.</p></div>
    <div class="pattern"><small>Offline status</small>
      ${row('circle-check', 'Ready offline', 'All files for this edition are saved.')}
      ${row('circle-alert', 'Save incomplete', 'Reconnect and try again.')}</div>`;
}

function switchView(guide) {
  byId('gallery').hidden = guide;
  byId('guide').hidden = !guide;
  byId('reset').hidden = guide;
  byId('system').setAttribute('aria-pressed', String(guide));
  byId('screens').setAttribute('aria-pressed', String(!guide));
  if (guide) renderGuide();
}

function theme(night) {
  document.documentElement.dataset.theme = night ? 'night' : 'day';
  const label = night ? 'Use day colours' : 'Use night colours';
  byId('theme').setAttribute('aria-label', label);
  byId('theme').title = label;
  byId('theme').innerHTML = icon(night ? 'sun' : 'moon');
  if (!byId('guide').hidden) renderGuide();
}

byId('reset').innerHTML = icon('rotate-ccw');
byId('reset').onclick = reset;
byId('screens').onclick = () => switchView(false);
byId('system').onclick = () => switchView(true);
byId('theme').onclick = () => theme(document.documentElement.dataset.theme !== 'night');
theme(false);
reset();
