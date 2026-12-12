// Editorial tool. Extracts TripSit combination ratings for the substances in the guide.
// The installed app never contacts TripSit or GitHub.
//
//   node scripts/tripsit.mjs            fetch the latest commit on main
//   node scripts/tripsit.mjs --pinned   refetch the commit already recorded
//
// TripSit's data is licensed under PolyForm Noncommercial 1.0.0. Anyone who receives it
// must also receive the licence URL and every "Required Notice:" line. The app shows both.
import { readFile, writeFile } from 'node:fs/promises';

const OUTPUT = new URL('../content/tripsit-combos.json', import.meta.url);
const LICENCE_COPY = new URL('../content/TRIPSIT-LICENSE.md', import.meta.url);
const REPO = 'TripSit/drugs';
const AGENT = 'landing-pad-research/0.1 (editorial fetch)';

// Guide display name → TripSit combination key. Some entries are rated as a class.
const KEYS = {
  Alcohol: 'alcohol',
  Cannabis: 'cannabis',
  Cocaine: 'cocaine',
  Dexamphetamine: 'amphetamines',
  'Diazepam (Valium)': 'benzodiazepines',
  DMT: 'dmt',
  GHB: 'ghb/gbl',
  Ketamine: 'ketamine',
  LSD: 'lsd',
  MDMA: 'mdma',
  'Mushrooms (psilocybin)': 'mushrooms',
  Oxycodone: 'opioids',
};
const LABELS = {
  amphetamines: 'Amphetamines', benzodiazepines: 'Benzodiazepines', 'ghb/gbl': 'GHB/GBL', opioids: 'Opioids',
};

async function get(url, json = true) {
  const response = await fetch(url, { headers: { 'user-agent': AGENT } });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return json ? response.json() : response.text();
}

const pinned = process.argv.includes('--pinned');
const previous = pinned ? JSON.parse(await readFile(OUTPUT, 'utf8')) : null;
const commit = previous?.commit
  ?? (await get(`https://api.github.com/repos/${REPO}/commits/main`)).sha;
const raw = file => `https://raw.githubusercontent.com/${REPO}/${commit}/${file}`;
const [combos, definitions, licence] = await Promise.all([
  get(raw('combos.json')), get(raw('combo_definitions.json')), get(raw('LICENSE.md'), false),
]);

const notices = licence.split('\n').filter(line => line.startsWith('Required Notice:')).map(line => line.trim());
const licenceUrl = licence.match(/<(https:\/\/polyformproject\.org\/licenses\/[^>]+)>/)?.[1];
if (!notices.length || !licenceUrl) throw new Error('TripSit licence notice or URL not found; review the terms');

const names = Object.keys(KEYS).sort();
const pairs = {};
for (const [index, first] of names.entries()) {
  for (const second of names.slice(index + 1)) {
    const forward = combos[KEYS[first]]?.[KEYS[second]];
    const reverse = combos[KEYS[second]]?.[KEYS[first]];
    if (!forward && !reverse) continue;
    if (forward && reverse && forward.status !== reverse.status) {
      throw new Error(`${first} + ${second}: TripSit statuses differ by direction`);
    }
    const entry = forward ?? reverse;
    const sources = [...forward?.sources ?? [], ...reverse?.sources ?? []]
      .filter((source, i, all) => all.findIndex(other => other.url === source.url) === i)
      .map(({ author, title, url }) => ({ author, title, url }));
    pairs[`${first}|${second}`] = {
      status: entry.status,
      notes: [...new Set([forward?.note, reverse?.note].filter(Boolean).map(note => note.trim()))],
      ratedAs: [first, second].map(name => LABELS[KEYS[name]]).filter(Boolean),
      sources,
    };
  }
}

await writeFile(LICENCE_COPY, licence);
await writeFile(OUTPUT, JSON.stringify({
  provider: 'TripSit',
  repository: `https://github.com/${REPO}`,
  commit,
  url: `https://github.com/${REPO}/blob/${commit}/combos.json`,
  retrievedAt: previous?.retrievedAt ?? new Date().toISOString().slice(0, 10),
  licence: { name: 'PolyForm Noncommercial License 1.0.0', url: licenceUrl },
  notices,
  changes: 'Selected the pairs for the substances in this guide. Combined both directions of each pair. Mapped guide names to TripSit categories.',
  definitions: Object.fromEntries(definitions.map(({ status, definition }) =>
    [status, definition.replace(/\s+/g, ' ').trim()])),
  pairs,
}, null, 2) + '\n');
console.log(`Wrote ${Object.keys(pairs).length} pairs from ${REPO}@${commit.slice(0, 7)}`);
