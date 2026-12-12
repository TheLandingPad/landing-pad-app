import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, CircleAlert, Cross, Droplet, Ear, HandHeart, Heart, LifeBuoy,
  Map, MapPin, MessagesSquare, Moon, UsersRound, Utensils, type LucideIcon,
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

export function Support() {
  const navigate = useNavigate();
  return <ul className="tips">
    <Tip icon={Cross}>If there are concerning physical symptoms or immediate safety concerns, <strong>contact the Medics.</strong></Tip>
    <Tip icon={Ear}>Move somewhere <strong>quieter</strong> and less stimulating.</Tip>
    <Tip icon={Heart}>Stay with <strong>someone you trust.</strong></Tip>
    <Tip icon={MessagesSquare}><strong>Speak calmly</strong> and reassuringly.</Tip>
    <Tip icon={UsersRound}><strong>Avoid crowding,</strong> judging or overwhelming the person with questions.</Tip>
    <li>
      <button className="row camp-link" onClick={() => navigate('/find')}>
        <span><HandHeart className="icon" aria-hidden /></span>
        <span>Ask <strong>The Landing Pad</strong> for support.</span>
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
    <p className="notice">Check with a Ranger for current locations. These diagrams are from 2026.</p>
    <a className="map-source" href="https://blazingswan.com.au/event-map">Full Blazing Swan map · Online</a>
  </>;
}

export function Help() {
  const navigate = useNavigate();
  return <>
    <h2>Call 000 in an emergency</h2>
    <p>In Australia, ask for an ambulance if someone needs urgent medical help.</p>
    <a className="help call" href="tel:000">Call 000</a>
    <ul className="tips">
      <Tip icon={Cross}><strong>At the festival</strong> · Contact the Medics. Tell them what’s happening and where you are.</Tip>
      <Tip icon={LifeBuoy}><strong>No phone coverage?</strong> Ask someone nearby to bring a Ranger or Medic. Tell them your nearest landmark.</Tip>
      <Tip icon={CircleAlert}>The phone link opens your dialler. The guide cannot send your location or request help for you.</Tip>
    </ul>
    <button className="primary" onClick={() => navigate('/support')}>Support a friend</button>
  </>;
}

const waServices = 'https://emhs.health.wa.gov.au/Hospitals-and-Services/Mental-Health-Alcohol-and-Other-Drugs/Inpatient-and-Other-Services/';

export function Aftercare() {
  return <>
    <p className="urgent-signs"><strong>Call 000 for an ambulance</strong> if someone is struggling to breathe, having a seizure or hard to wake.</p>
    <h2 className="subhead">Settling back in</h2>
    <ul className="tips">
      <Tip icon={Moon}><strong>Make time to rest.</strong> Find a quiet spot. Even if you can’t sleep, you can lie down and take a break.</Tip>
      <Tip icon={Utensils}><strong>Start small.</strong> If a meal feels like too much, try a banana, yoghurt or wholegrain toast.</Tip>
      <Tip icon={Droplet}><strong>Sip water.</strong> Take small sips and avoid drinking a lot at once.</Tip>
      <Tip icon={MessagesSquare}><strong>Check in with a friend.</strong> Try “I’m feeling a bit flat. Can we talk?”</Tip>
    </ul>
    <h2 className="subhead">When to reach out</h2>
    <p>Talk to a GP if low mood, anxiety or changes in sleep worry you, get worse or make daily life harder.</p>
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
      </ul>
    </details>
  </>;
}
