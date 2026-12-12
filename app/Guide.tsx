import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, CircleAlert, Cross, Droplet, Ear, HandHeart, Heart, House,
  Map, MapPin, MessagesSquare, Moon, Phone, Tent, UsersRound, Utensils, type LucideIcon,
} from 'lucide-react';
import lotus from '../design/assets/lotus.svg';
import closeUp from '../design/assets/blazing-swan-2026.svg';
import overview from '../design/assets/blazing-swan-2026-overview.svg';

function Tip({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return <li className="row">
    <span><Icon className="icon" aria-hidden /></span>
    <p>{children}</p>
  </li>;
}

// The one escalation rule used across the guide: Medics at the festival, 000 anywhere else.
export function Emergency({ lead = 'Emergency?' }: { lead?: string }) {
  return <p className="emergency">
    <strong>{lead}</strong> At Blazing Swan, get the <strong>Medics</strong>.
    Anywhere else, call <a href="tel:000">000</a>.
  </p>;
}

export function Support() {
  const navigate = useNavigate();
  return <ul className="tips">
    <Tip icon={Cross}><strong>Physical symptoms or safety concerns?</strong> At Blazing Swan, get the <strong>Medics.</strong> Anywhere else, call <strong>000.</strong></Tip>
    <Tip icon={Ear}>Move somewhere <strong>quieter</strong> and less stimulating.</Tip>
    <Tip icon={Heart}>Stay with <strong>someone you trust.</strong></Tip>
    <Tip icon={MessagesSquare}><strong>Speak calmly</strong> and reassuringly.</Tip>
    <Tip icon={UsersRound}><strong>Avoid crowding,</strong> judging or overwhelming the person with questions.</Tip>
    <li>
      <button className="row camp-link" onClick={() => navigate('/find')}>
        <span><HandHeart className="icon" aria-hidden /></span>
        <span>At Blazing Swan, ask <strong>The Landing Pad</strong> for support.</span>
        <ChevronRight className="icon" aria-hidden />
      </button>
    </li>
  </ul>;
}

export function Find() {
  const [wide, setWide] = useState(false);
  return <>
    <p className="edition">Blazing Swan 2026 · Historical maps</p>
    <div className="map-switch" role="group" aria-label="Map view">
      <button aria-pressed={!wide} onClick={() => setWide(false)}>
        <MapPin className="icon" aria-hidden /> Close-up
      </button>
      <button aria-pressed={wide} onClick={() => setWide(true)}>
        <Map className="icon" aria-hidden /> Wider map
      </button>
    </div>
    <div className="map" data-map={wide ? 'wide' : 'near'}>
      <img src={wide ? overview : closeUp} alt={wide
        ? 'Music camps beside the Esplanade, above Landing Pad on the map.'
        : 'Landing Pad opposite Bliss Way on Swan Street. Rangers and Medics are to its left on the map.'} />
      <span className="pin"><img src={lotus} alt="" /></span>
      <span className="pin-label">Landing Pad</span>
    </div>
    {wide ? <>
      <h2 className="subhead">From the music camps</h2>
      <p>In 2026, the Esplanade linked 6105, Abode and Funkazba with Swan Street near the Effigy. Landing Pad was past Cross Road, opposite Bliss Way.</p>
    </> : <>
      <h2 className="subhead">Swan Street at Bliss Way</h2>
      <p>The 2026 map shows Landing Pad opposite Bliss Way near GC 19. Look for the Medics’ cross to the left of Rangers on the map.</p>
    </>}
    <a className="map-source" href="https://blazingswan.com.au/event-map">Full Blazing Swan map · Online</a>
  </>;
}

export function Help() {
  const navigate = useNavigate();
  return <>
    <section className="notice where festival" aria-labelledby="at-festival">
      <h2 id="at-festival"><Tent className="icon" aria-hidden /> At Blazing Swan</h2>
      <p><strong>Unwell, hurt or unsafe?</strong> Go to the Medics.</p>
      <p><strong>Having a hard time?</strong> Come to The Landing Pad.</p>
      <button className="primary" onClick={() => navigate('/find')}>
        <MapPin className="icon" aria-hidden /> Find them on the map
      </button>
    </section>
    <section className="notice where elsewhere" aria-labelledby="elsewhere">
      <h2 id="elsewhere"><House className="icon" aria-hidden /> Anywhere else</h2>
      <p>Home, parties and other events.</p>
      <a className="help call" href="tel:000"><Phone className="icon" aria-hidden /> Call 000</a>
    </section>
    <ul className="tips">
      <Tip icon={Cross}><strong>Can’t leave the person at Blazing Swan?</strong> Ask anyone nearby to bring a Medic or Ranger. Tell them your nearest landmark.</Tip>
      <Tip icon={Phone}><strong>Not sure if it’s serious?</strong> Call Poisons Information on <a href="tel:131126">13 11 26</a>, 24 hours a day.</Tip>
      <Tip icon={CircleAlert}>Phone links open your dialler. The guide can’t send your location or call for help for you.</Tip>
    </ul>
    <button className="primary" onClick={() => navigate('/support')}>Support a friend</button>
  </>;
}

const waServices = 'https://emhs.health.wa.gov.au/Hospitals-and-Services/Mental-Health-Alcohol-and-Other-Drugs/Inpatient-and-Other-Services/';

export function Aftercare() {
  return <>
    <p className="urgent-signs"><strong>Get emergency help</strong> if someone is struggling to breathe, having a seizure or hard to wake. At Blazing Swan, get the Medics. Anywhere else, call <a href="tel:000">000</a>.</p>
    <h2 className="subhead">Settling back in</h2>
    <ul className="tips">
      <Tip icon={Moon}><strong>Make time to rest.</strong> Find a quiet spot. Even if you can’t sleep, you can lie down and take a break.</Tip>
      <Tip icon={Utensils}><strong>Start small.</strong> If a meal feels like too much, try a banana, yoghurt or wholegrain toast.</Tip>
      <Tip icon={Droplet}><strong>Sip water.</strong> Take small sips and avoid drinking a lot at once.</Tip>
      <Tip icon={MessagesSquare}><strong>Check in with a friend.</strong> Try “I’m feeling a bit flat. Can we talk?”</Tip>
    </ul>
    <h2 className="subhead">When to reach out</h2>
    <p>Talk to a GP if low mood, anxiety or changes in sleep worry you, get worse or make daily life harder.</p>
    <h2 className="subhead">Someone to talk to</h2>
    <ul className="sources">
      <li><a href="tel:131114">Lifeline · 13 11 14</a> · Crisis support, 24 hours</li>
      <li><a href="tel:1800250015">Alcohol and Other Drug Hotline · 1800 250 015</a> · 24 hours</li>
    </ul>
    <h2 className="subhead">Support in WA · Online</h2>
    <ul className="sources">
      <li><a href={waServices + 'MHERL'}>Perth and Peel · Mental Health Emergency Response Line</a></li>
      <li><a href={waServices + 'Rurallink'}>Regional and remote WA · Rurallink</a></li>
    </ul>
    <details>
      <summary>Sources · Opens online</summary>
      <ul className="sources">
        <li><a href="https://adf.org.au/insights/alcohol-drugs-partying/">Alcohol and Drug Foundation · After a big weekend</a></li>
        <li><a href="https://www.healthdirect.gov.au/symptoms/changes-to-your-appetite">Healthdirect · Changes to your appetite</a></li>
        <li><a href="https://yourroom.health.nsw.gov.au/stayok">NSW Health · Water at festivals</a></li>
        <li><a href="https://www.healthdirect.gov.au/symptoms/signs-of-mental-health-issues">Healthdirect · Mental health signs</a></li>
        <li><a href="https://www.healthdirect.gov.au/healthy-living/alcohol-and-drugs/drug-overdose">Healthdirect · Overdose signs</a></li>
        <li><a href="https://www.healthdirect.gov.au/poisoning">Healthdirect · Poisons Information Centre</a></li>
        <li><a href="https://www.lifeline.org.au/">Lifeline</a></li>
        <li><a href="https://www.health.gov.au/contacts/national-alcohol-and-other-drug-hotline">Australian Government · National Alcohol and Other Drug Hotline</a></li>
      </ul>
    </details>
  </>;
}
