const byId = id => document.getElementById(id);
const phones = document.querySelectorAll('.phone');
const logo = '<img class="lotus" src="assets/lotus.svg" alt="">';

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
}

const destinations = [
  ['support', 'Support a friend', 'hand-heart', 'sage'],
  ['find', 'Find Landing Pad', 'map-pin', 'honey'],
  ['pairs', 'Interactions', 'blend', 'peach'],
  ['profiles', 'Substances', 'book-open', 'lime'],
  ['map', 'Festival map', 'map', 'lime'],
  ['care', 'Aftercare', 'sprout', 'sage']
];
const names = ['Alcohol', 'Cannabis', 'Cocaine', 'Dexamphetamine', 'Diazepam (Valium)',
  'DMT', 'GHB', 'Ketamine', 'LSD', 'MDMA', 'Mushrooms (psilocybin)', 'Oxycodone'];

function home() {
  const tiles = destinations.map(([id, label, symbol, tint]) => `
    <button class="tile ${tint}" data-go="${id}">
      ${icon(symbol)}${icon('arrow-right')}<span>${label}</span>
    </button>`);
  return `<div class="landscape">${logo}<h2>The Landing Pad</h2>
      <span class="stars" aria-hidden="true">✦</span></div>
    <div class="grid">${tiles.join('')}</div>
    <button class="link centre" data-go="about">${icon('info')} About this guide</button>`;
}

function row(symbol, title, detail) {
  return `<div class="row"><span>${icon(symbol)}</span>
    <div><h3>${title}</h3><p>${detail}</p></div></div>`;
}

const escalation = `<div class="alert"><h3>${icon('circle-alert')} Immediate danger?</h3>
  <p>Call <strong>000</strong> in Australia. Get a Ranger or Medic to help.</p></div>`;

function support() {
  return escalation +
    row('messages-square', 'Ask first', '“Would you like me to sit with you?” Give them time to answer.') +
    row('ear', 'Listen without judgement', 'Let them set the pace. It’s okay to sit together in silence.') +
    row('heart', 'Make space', 'Ask if they’d prefer somewhere quieter. Check before touching them.') +
    `<button class="link" data-go="find">${icon('map-pin')} Find Landing Pad ${icon('arrow-right')}</button>`;
}

function mapView(findCamp) {
  const illustration = `<div class="map">
    <img src="assets/example-map.svg" alt="Fictional camp at Gum Road near Sun Loop">
    <span class="pin">${logo}</span><span class="pin-label">Landing Pad</span>
    <span role="img" class="medic" aria-label="Medics">${icon('cross')}</span>
    <span class="sample">Fictional map</span></div>`;
  if (findCamp) {
    return illustration + `<h3 class="subhead">By the gum trees</h3>
      <p>From Sun Loop, follow Gum Road to the lotus flag. Ask a Ranger if unsure.</p>
      <button class="primary" data-go="location">${icon('locate-fixed')} Use my location</button>
      <button class="link centre" data-go="map">Map &amp; services ${icon('arrow-right')}</button>`;
  }
  return illustration + row('cross', 'Medics', 'Sun Loop · Look for the cross.') +
    row('map-pin', 'Landing Pad', 'Gum Road · Look for the lotus flag.') +
    `<button data-go="find" class="link">Camp directions ${icon('arrow-right')}</button>`;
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

function profiles() {
  return `<label class="search">${icon('search')}<input type="search" aria-label="Search by name or alias"
    placeholder="Search by name or alias"></label>
    <p class="small" role="status"></p>
    <div class="list">${names.map(name =>
      `<button data-go="profile" data-name="${name}">${name} ${icon('chevron-right')}</button>`
    ).join('')}</div>`;
}

function aftercare() {
  return `<p>If things still feel difficult after the festival, you can reach out for support.</p>
    <h3 class="subhead">Support in WA</h3>
    <details><summary>Perth and Peel</summary>Mental Health Emergency Response Line</details>
    <details><summary>Regional and remote WA</summary>Rurallink</details>
    <details><summary>Across Australia</summary>Lifeline and Beyond Blue</details>
    <p class="notice">Crew preview · Verified hours and contact options will appear here after review.</p>`;
}

const pages = {
  support: ['Support a friend', support],
  find: ['Find Landing Pad', () => mapView(true)],
  map: ['Festival map', () => mapView(false)],
  pairs: ['Interactions', pairs],
  profiles: ['Substances', profiles],
  care: ['Aftercare', aftercare],
  profile: ['', () => `<p class="notice">Draft profile · Awaiting review</p>
    <h3 class="subhead">Main concern</h3><p>Reviewed risk information will appear here.</p>
    <h3 class="subhead">Harm reduction</h3><p>Three practical points, timing and sources are pending review.</p>
    <button class="link" data-go="profiles">${icon('arrow-left')} All substances</button>`],
  location: ['Location unavailable', () => `<p>This preview keeps location off. You can still use the map or ask a Ranger for directions.</p>
    <button class="primary" data-go="find">${icon('map')} Back to directions</button>`],
  help: ['Get help now', () => escalation +
    row('life-buoy', 'No phone coverage?', 'Ask someone nearby to bring a Ranger or Medic. Tell them your nearest landmark.') +
    `<p class="notice">This preview cannot place a call or send your location.</p>
    <button class="primary" data-go="support">Support a friend ${icon('arrow-right')}</button>`],
  about: ['About this guide', () => `<p>A festival companion from The Landing Pad crew, in design review.</p>
    <details open><summary>Offline access</summary>The planned app will check every saved file before showing “Ready offline”. This preview demonstrates the screens only.</details>
    <details><summary>Privacy</summary>Lookups stay on this screen. This preview uses no sensors, accounts or trackers.</details>
    <details><summary>Sources &amp; licences</summary>Drafts draw on the workshop guide and crew brief. See the <a href="../CONTENT-LICENSES.md">rights register</a> and <a href="../docs/PRD.md">review plan</a>.</details>`]
};

function show(phone, page, focus = false, name = '') {
  const atHome = page === 'home';
  const heading = atHome ? 'The Landing Pad' : name || pages[page][0];
  phone.setAttribute('aria-label', heading);
  const content = atHome ? home() : `
    <div class="bar"><button data-go="home">${icon('arrow-left')} Home</button>${logo}</div>
    <div class="content"><h2>${heading}</h2>${pages[page][1]()}</div>`;
  phone.innerHTML = `<div class="scroll">${content}</div>
    ${page === 'help' ? '' : `<div class="dock">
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

for (const phone of phones) {
  phone.addEventListener('click', event => {
    const button = event.target.closest('[data-go]');
    if (button) show(phone, button.dataset.go, true, button.dataset.name);
  });
  phone.addEventListener('change', event => {
    if (event.target.matches('select')) updatePair(phone);
  });
  phone.addEventListener('input', event => {
    if (!event.target.matches('input')) return;
    const term = event.target.value.trim().toLowerCase();
    let count = 0;
    for (const button of phone.querySelectorAll('[data-name]')) {
      button.hidden = !button.dataset.name.toLowerCase().includes(term);
      if (!button.hidden) count++;
    }
    phone.querySelector('[role=status]').textContent = count ? '' : 'No matches. Try another name.';
  });
}

function renderGuide() {
  const colours = ['cream', 'olive', 'citron', 'ochre', 'gold', 'gum', 'clay', 'urgent'];
  const tokens = getComputedStyle(document.documentElement);
  byId('guide').innerHTML = `<div class="brand-panel">${logo}
      <h2>The Landing Pad</h2><p>Festival companion</p></div>
    <div class="type-panel"><small>Typography</small>
      <h2>Support a friend</h2><p>Fraunces · 800 · Headings</p>
      <h3>Would you like me to sit with you?</h3><p>DM Sans · 400 / 700 · Body and controls</p></div>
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
