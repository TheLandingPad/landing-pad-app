import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import '../design/profiles.js';

type SubstanceName = keyof typeof substanceDrafts;
const names = Object.keys(substanceDrafts) as SubstanceName[];

function Profile({ name }: { name: SubstanceName }) {
  const draft = substanceDrafts[name];
  const factSheet = `https://adf.org.au/drug-facts/${draft.factSheet}/`;
  return <div className="profile">
    <p className="example-note">Draft · Awaiting clinical review</p>
    <p className="category"><strong>Category</strong> {draft.category}</p>
    <p><strong>Effects</strong> {draft.effects}</p>
    <h2 className="subhead">Dose &amp; duration</h2>
    <p>There are no reviewed ranges for this substance yet.</p>
    <h2 className="subhead">Main risk</h2>
    <p>{draft.risk}</p>
    <h2 className="subhead">3 harm reduction tips</h2>
    <ol className="advice">
      {draft.tips.map(tip => <li key={tip}>{tip}</li>)}
    </ol>
    <details>
      <summary>Sources · Opens online</summary>
      <ul className="sources">
        <li><a href={factSheet}>Alcohol and Drug Foundation · {name}</a></li>
        {draft.sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
      </ul>
    </details>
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

export function Interactions() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');

  function choices(excluded: string) {
    return names.map(name =>
      <option key={name} disabled={name === excluded}>{name}</option>
    );
  }

  return <>
    <p>This crew edition has no approved pair assessments yet.</p>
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
      {first && second && <div className="notice">
        <h2>No reviewed information for this pair</h2>
        <p>The risks are unknown. A missing assessment gives no assurance of safety.</p>
      </div>}
    </div>
    <button className="link" onClick={() => {
      setFirst('');
      setSecond('');
    }}>Clear both</button>
  </>;
}
