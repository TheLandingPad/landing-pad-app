// Editorial tool. Fetches PsychonautWiki dose and duration fields for the guide.
// The installed app never contacts PsychonautWiki.
//
//   node scripts/psychonautwiki.mjs            fetch the latest revisions
//   node scripts/psychonautwiki.mjs --pinned   refetch the revisions already recorded
//
// Routes whose template says the figures came from TripSit keep them, credited to TripSit.
// Combination ratings come from TripSit directly: see scripts/tripsit.mjs.
import { readFile, writeFile } from 'node:fs/promises';

const OUTPUT = new URL('../content/psychonautwiki.json', import.meta.url);
const API = 'https://psychonautwiki.org/w/api.php';
const AGENT = 'landing-pad-research/0.1 (editorial fetch)';

// Guide display name → PsychonautWiki page title and the most common route, which is the only one kept.
const PAGES = {
  Alcohol: ['Alcohol', 'Oral'],
  Cannabis: ['Cannabis', 'Smoked'],
  Cocaine: ['Cocaine', 'Insufflated'],
  Dexamphetamine: ['Dextroamphetamine', 'Oral'],
  'Diazepam (Valium)': ['Diazepam', 'Oral'],
  DMT: ['DMT', 'Smoked'],
  GHB: ['GHB', 'Oral'],
  Ketamine: ['Ketamine', 'Insufflated'],
  LSD: ['LSD', 'Sublingual'],
  MDMA: ['MDMA', 'Oral'],
  'Mushrooms (psilocybin)': ['Psilocybin mushrooms', 'Oral'],
  Oxycodone: ['Oxycodone', 'Oral'],
};
const ROUTE_LABELS = { Oral: 'Swallowed', Smoked: 'Smoked', Insufflated: 'Snorted', Sublingual: 'Under the tongue' };

const TIERS = [['Threshold', 'threshold'], ['Light', 'light'], ['Common', 'common'], ['Strong', 'strong'], ['Heavy', 'heavy']];
const PHASES = [
  ['Total', 'Duration', 'total'], ['Onset', 'Onset', 'onset'], ['Come up', 'Comeup', 'comeup'],
  ['Peak', 'Peak', 'peak'], ['Offset', 'Offset', 'offset'], ['After effects', 'Aftereffects', 'afterglow'],
];
const MINUTES = { seconds: 1 / 60, minutes: 1, hours: 60, days: 1440 };
const SHORT = { seconds: 's', minutes: 'min', hours: 'h', days: 'days' };

async function query(params) {
  const url = new URL(API);
  for (const [key, value] of Object.entries({ action: 'query', format: 'json', formatversion: '2', ...params })) {
    url.searchParams.set(key, value);
  }
  const response = await fetch(url, { headers: { 'user-agent': AGENT } });
  if (!response.ok) throw new Error(`PsychonautWiki ${response.status} for ${url}`);
  return response.json();
}

async function revisions({ titles, revids }) {
  const data = await query({
    prop: 'revisions', rvprop: 'ids|timestamp|content', rvslots: 'main',
    ...(revids ? { revids: revids.join('|') } : { titles: titles.join('|') }),
  });
  const pages = new Map();
  for (const page of data.query.pages) {
    if (page.missing || !page.revisions) throw new Error(`Missing page ${page.title}`);
    const [revision] = page.revisions;
    pages.set(page.title, {
      title: page.title,
      revision: revision.revid,
      timestamp: revision.timestamp,
      url: `https://psychonautwiki.org/w/index.php?oldid=${revision.revid}`,
      text: revision.slots.main.content,
    });
  }
  return pages;
}

// Template parameters are one per line: |Name=value, values may continue onto following lines.
function parameters(text) {
  const result = {};
  let key;
  for (const line of text.split('\n')) {
    const match = line.match(/^\s*\|([\w]+)=(.*)$/);
    if (match) result[key = match[1]] = match[2];
    else if (key && !/^\s*(<!--.*-->)?\s*$/.test(line) && !line.startsWith('}}')) result[key] += ` ${line}`;
  }
  return result;
}

function plain(value = '') {
  let text = value
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*\/>/g, '')
    .replace(/<ref[\s\S]*?<\/ref>/g, '')
    .replace(/\{\{citation needed[^}]*\}\}/gi, '');
  // Innermost links first, so nested anchors around semantic values collapse cleanly.
  for (let previous; previous !== text;) {
    previous = text;
    text = text
      .replace(/\[\[[^\[\]]*?::([^\[\]|]*)(\|[^\[\]]*)?\]\]/g, '$1')
      .replace(/\[\[[^\[\]|]*\|([^\[\]]*)\]\]/g, '$1')
      .replace(/\[\[([^\[\]]*)\]\]/g, '$1');
  }
  return text
    .replace(/\{\{abbr\|([^|}]*)\|([^}]*)\}\}/gi, '$1 · $2')
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/'{2,}/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/(\d)\s*-\s*(\d)/g, '$1–$2')
    .replace(/(\d)(mg|µg|g)\b/g, '$1 $2')
    .replace(/\s*See responsible use section\./gi, '')
    .replace(/(\d)\s+\+/g, '$1+')
    .replace(/(\d)\s*((?:mg|g|µg)(?: [A-Za-z]+)?)\s*\+/g, '$1+ $2')
    .replace(/\s+Warning:/g, ' · Warning:')
    .replace(/^\s*\*\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function number(text, property) {
  const match = text.match(new RegExp(`\\[\\[\\s*${property}\\s*::\\s*([\\d.]+)\\s*\\]\\]`, 'i'));
  return match ? Number(match[1]) : null;
}

function unit(text, property) {
  const match = text.match(new RegExp(`\\[\\[\\s*${property}\\s*::\\s*([^\\]|]+?)\\s*\\]\\]`, 'i'));
  return match ? match[1].trim() : null;
}

const stripRefs = text => text.replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '');

function routes(box) {
  const params = parameters(stripRefs(box.text));
  const found = [];
  for (const [key, value] of Object.entries(params)) {
    const match = key.match(/^(\w+?)ROA$/);
    if (!match || value.trim() !== 'true') continue;
    const prefix = match[1];
    const label = prefix.replace(/([a-z])([A-Z])/g, '$1 $2');
    const field = name => params[`${prefix}ROA_${name}`] ?? '';
    const routeText = Object.entries(params).filter(([name]) => name.startsWith(`${prefix}ROA_`)).map(([, text]) => text).join(' ');
    const upstream = /tripsit\.me/i.test(routeText) ? 'TripSit' : null;
    const doseUnit = unit(Object.values(params).join(' '), `${label} dose units`);
    const dose = TIERS.flatMap(([tier, property]) => {
      const raw = field(tier);
      if (!/::/.test(raw)) return [];
      const point = number(raw, `${label} ${property} dose`);
      const min = point ?? number(raw, `${label} min ${property} dose`);
      const max = property === 'heavy' ? null : point ?? number(raw, `${label} max ${property} dose`);
      return [{ tier, text: plain(raw), min, max, unit: doseUnit }];
    });
    const duration = PHASES.flatMap(([phase, name, property]) => {
      const raw = field(name);
      if (!/::/.test(raw)) return [];
      const min = number(raw, `${label} min ${property} time`);
      const max = number(raw, `${label} max ${property} time`);
      const timeUnit = unit(raw, `${label} ${property} time units`);
      const scale = MINUTES[timeUnit];
      if (!scale) throw new Error(`${box.title} ${label} ${phase}: unknown unit ${timeUnit}`);
      const span = min === max || max === null ? `${min}` : `${min}–${max}`;
      return [{
        phase, text: `${span} ${SHORT[timeUnit]}`, min, max, unit: timeUnit,
        minutes: [min * scale, (max ?? min) * scale],
      }];
    });
    for (const row of [...dose, ...duration]) {
      if (row.min !== null && row.max !== null && row.min > row.max) {
        throw new Error(`${box.title} ${label} ${row.tier ?? row.phase}: reversed bounds`);
      }
    }
    if (dose.length || duration.length) {
      found.push({
        route: label,
        ...(upstream && { upstream }),
        note: plain(field('Caption').replace(/This dosage and duration information has been sourced from \[[^\]]*\]/i, '')) || null,
        bioavailability: plain(field('Bioavailability')) || null,
        dose,
        duration,
      });
    }
  }
  return found;
}

const pinned = process.argv.includes('--pinned');
const previous = pinned ? JSON.parse(await readFile(OUTPUT, 'utf8')) : null;
const titles = Object.values(PAGES).map(([title]) => title);
const pages = await revisions(pinned
  ? { revids: Object.values(previous.substances).map(item => item.page.revision) }
  : { titles });
const boxes = await revisions(pinned
  ? { revids: Object.values(previous.substances).map(item => item.template.revision) }
  : { titles: titles.map(title => `Template:SubstanceBox/${title}`) });

const substances = {};
for (const [name, [title, main]] of Object.entries(PAGES)) {
  const page = pages.get(title);
  const box = boxes.get(`Template:SubstanceBox/${title}`);
  if (!page || !box) throw new Error(`Missing ${title}`);
  substances[name] = {
    title,
    page: { revision: page.revision, timestamp: page.timestamp, url: page.url },
    template: { title: box.title, revision: box.revision, timestamp: box.timestamp, url: box.url },
    routes: routes(box).filter(route => route.route === main)
      .map(route => ({ ...route, sourceRoute: route.route, route: ROUTE_LABELS[main] })),
  };
}

await writeFile(OUTPUT, JSON.stringify({
  provider: 'PsychonautWiki',
  retrievedAt: previous?.retrievedAt && pinned ? previous.retrievedAt : new Date().toISOString().slice(0, 10),
  terms: 'Dose and duration values are PsychonautWiki semantic data (CC BY 4.0). Route notes and qualifiers come from template text (CC BY-SA 4.0).',
  credit: 'PsychonautWiki contributors',
  changes: 'Selected dose and duration fields only. Wiki markup removed and ranges reformatted.',
  substances,
}, null, 2) + '\n');
console.log(`Wrote ${Object.keys(substances).length} substances to ${OUTPUT.pathname}`);
