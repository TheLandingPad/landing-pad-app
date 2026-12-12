import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Emergency } from './Guide';
import '../design/profiles.js';
import wiki from '../content/psychonautwiki.json';
import combos from '../content/tripsit-combos.json';

type SubstanceName = keyof typeof substanceDrafts;
type Route = { route: string; upstream?: string; note?: string | null; dose: Row[]; duration: Row[] };
type Row = { tier?: string; phase?: string; text: string };
type Wiki = (typeof wiki.substances)[keyof typeof wiki.substances];
const names = Object.keys(substanceDrafts) as SubstanceName[];
const figures = wiki.substances as Record<string, Wiki>;
const formatDate = (date: string) => new Date(date).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });

export function TripSitCredit() {
  return <>
    Combination ratings from <a href={combos.url}>TripSit’s drug combination chart</a>, retrieved {formatDate(combos.retrievedAt)}.
    {' '}{combos.notices.map(notice => <span key={notice}>{notice}. </span>)}
    Licensed under the <a href={combos.licence.url}>{combos.licence.name}</a>.
  </>;
}

// Source qualifiers such as standard drinks or warnings follow a middle dot.
function Value({ text }: { text: string }) {
  const [value, ...details] = text.split(' · ');
  return <td>{value}{details.map(detail => <span key={detail} className="detail">{detail}</span>)}</td>;
}

function Table({ title, route, rows }: { title: string; route?: string; rows: Row[] }) {
  return <table className="profile-table">
    <caption><span>{title}</span>{route && <span className="route">Route · {route}</span>}</caption>
    <tbody>{rows.map(row => <tr key={row.tier ?? row.phase}>
      <th scope="row">{row.tier ?? row.phase}</th><Value text={row.text} />
    </tr>)}</tbody>
  </table>;
}

function Figures({ name }: { name: SubstanceName }) {
  const source = figures[name];
  const routes = (source?.routes ?? []) as Route[];
  return <>
    <h2 className="subhead">Dose &amp; duration</h2>
    {routes.length === 0
      ? <p>There are no ranges for this substance yet.</p>
      : <>
        <p className="example-note">From PsychonautWiki · Not a recommendation</p>
        {routes.map(route => <div key={route.route}>
          {route.dose.length > 0 && <Table title="Dose" route={route.route} rows={route.dose} />}
          {route.duration.length > 0 && <Table title="Duration"
            route={routes.length > 1 || !route.dose.length ? route.route : undefined} rows={route.duration} />}
        </div>)}
      </>}
  </>;
}

function FiguresCredit({ name }: { name: SubstanceName }) {
  const source = figures[name];
  const routes = (source?.routes ?? []) as Route[];
  if (!routes.length) return null;
  return <>
    {routes.map(route => route.note && <p key={route.route} className="example-note">Source note · {route.note}</p>)}
    <p className="example-note">
      Figures by {wiki.credit}{routes.some(route => route.upstream) && ', who sourced them from TripSit'}, {source.title} revision {source.template.revision},
      retrieved {formatDate(wiki.retrievedAt)}. CC BY 4.0. Route notes CC BY-SA 4.0.
    </p>
  </>;
}

function Profile({ name }: { name: SubstanceName }) {
  const draft = substanceDrafts[name];
  const factSheet = `https://adf.org.au/drug-facts/${draft.factSheet}/`;
  return <div className="profile">
    <p className="category"><strong>Category</strong> {draft.category}</p>
    <p><strong>Effects</strong> {draft.effects}</p>
    <Figures name={name} />
    <h2 className="subhead">Main risk</h2>
    <p>{draft.risk}</p>
    <h2 className="subhead">Harm reduction tips</h2>
    <ol className="advice">
      {draft.tips.map(tip => <li key={tip}>{tip}</li>)}
    </ol>
    <Emergency />
    <details>
      <summary>Sources · Opens online</summary>
      <ul className="sources">
        <li><a href={factSheet}>Alcohol and Drug Foundation · {name}</a></li>
        {figures[name] && <li><a href={figures[name].template.url}>
          PsychonautWiki · {figures[name].title} dose data, revision {figures[name].template.revision}
        </a></li>}
        {draft.sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
      </ul>
    </details>
    <FiguresCredit name={name} />
  </div>;
}

export function Substances() {
  const [name, setName] = useState<SubstanceName>();
  const [query, setQuery] = useState('');
  const term = query.toLowerCase().trim();
  const results = names.filter(item =>
    `${item} ${substanceDrafts[item].category}`.toLowerCase().includes(term)
  );

  return <>
    <details className="picker" open={!name || undefined}>
      <summary>
        <span>{name || 'Choose a substance'}</span>
        <ChevronRight className="icon" aria-hidden />
      </summary>
      <label className="search">
        <Search className="icon" aria-hidden />
        <input type="search" aria-label="Search by name, alias or category"
          placeholder="Name, alias or category" autoComplete="off"
          value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <p role="status">{results.length === 0 && 'No matches. Try another name.'}</p>
      <div className="list">
        {results.map(item => <button key={item} onClick={event => {
          setName(item);
          setQuery('');
          const picker = event.currentTarget.closest('details')!;
          picker.open = false;
          picker.querySelector('summary')?.focus();
          picker.scrollIntoView({ block: 'nearest' });
        }}>
          {item} <ChevronRight className="icon" aria-hidden />
        </button>)}
      </div>
    </details>
    {name && <Profile key={name} name={name} />}
  </>;
}

type Combo = { status: string; notes: string[]; ratedAs: string[]; sources: { author: string; title: string; url: string }[] };
const ratings = combos.pairs as Record<string, Combo>;
const definitions = combos.definitions as Record<string, string>;
const serious = new Set(['Dangerous', 'Unsafe']);

function Pair({ first, second }: { first: string; second: string }) {
  const combo = ratings[[first, second].sort().join('|')];
  if (!combo) {
    return <div className="notice">
      <h2>No information for this pair</h2>
      <p>The risks are unknown. Missing information gives no assurance of safety.</p>
    </div>;
  }
  return <div className={`notice${serious.has(combo.status) ? ' serious' : ''}`}>
    <h2>{combo.status}</h2>
    <p>{definitions[combo.status]}</p>
    {combo.notes.map(note => <p key={note}>{note}</p>)}
    {combo.status.startsWith('Low Risk') &&
      <p>Low risk is not the same as safe.</p>}
    {combo.ratedAs.length > 0 &&
      <p className="example-note">TripSit rates this pair by drug group: {combo.ratedAs.join(' and ')}.</p>}
    {combo.sources.length > 0 && <ul className="sources">
      {combo.sources.map(source => <li key={source.url}><a href={source.url}>{source.title}</a></li>)}
    </ul>}
    <p className="example-note"><TripSitCredit /></p>
  </div>;
}

export function Interactions() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');

  function choices(excluded: string) {
    return names.map(name =>
      <option key={name} disabled={name === excluded}>{name}</option>
    );
  }

  return <>
    <p>Choose two substances to see how TripSit rates the combination.</p>
    <label>First substance
      <select value={first} onChange={event => setFirst(event.target.value)}>
        <option value="">Choose one</option>
        {choices(second)}
      </select>
    </label>
    <label>Second substance
      <select value={second} onChange={event => setSecond(event.target.value)}>
        <option value="">Choose another</option>
        {choices(first)}
      </select>
    </label>
    <div role="status">
      {first && second && <Pair first={first} second={second} />}
    </div>
    <button className="link" onClick={() => {
      setFirst('');
      setSecond('');
    }}>Clear both</button>
  </>;
}
