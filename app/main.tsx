import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Blend, BookOpen, CircleCheck, CloudDownload, HandHeart,
  Heart, Info, LifeBuoy, MapPin, Moon, Sprout, Sun,
} from 'lucide-react';
import { Aftercare, Find, Help, OurApproach, Support } from './Guide';
import { Interactions, Substances, TripSitCredit } from './Substances';
import { useOffline } from './offline';
import lotus from '../design/assets/lotus.svg';
import fraunces from '../design/fonts/fraunces-OFL.txt?url';
import dmSans from '../design/fonts/dm-sans-OFL.txt?url';
import icons from '../design/assets/lucide-LICENSE.txt?url';
import '../design/tokens.css';
import '../design/components.css';
import './app.css';

const destinations = [
  { path: '/support', title: 'Support a friend', icon: HandHeart, tint: 'sage', screen: Support },
  { path: '/find', title: 'Find Landing Pad', icon: MapPin, tint: 'honey', screen: Find },
  { path: '/interactions', title: 'Interactions', icon: Blend, tint: 'peach', screen: Interactions },
  { path: '/substances', title: 'Substances', icon: BookOpen, tint: 'lime', screen: Substances },
  { path: '/aftercare', title: 'Aftercare', icon: Sprout, tint: 'sage', screen: Aftercare },
];

const approach = { path: '/our-approach', title: 'Our approach to drug harm reduction', screen: OurApproach };
const pages = [...destinations, approach];

function HelpButton() {
  const navigate = useNavigate();
  return <button className="help" onClick={() => navigate('/help')}>
    <LifeBuoy className="icon" aria-hidden /> Get help now
  </button>;
}

function Home() {
  const navigate = useNavigate();
  return <>
    <div className="hero">
      <img src={lotus} alt="" />
      <h1>The Landing Pad</h1>
      <p>Psycare at Blazing Swan</p>
    </div>
    <div className="grid">
      <HelpButton />
      {destinations.map(({ path, title, icon: Icon, tint }) =>
        <button key={path} className={`tile ${tint}`} onClick={() => navigate(path)}>
          <Icon className="icon" aria-hidden /><ArrowRight className="icon" aria-hidden />
          <span>{title}</span>
        </button>
      )}
    </div>
    <nav className="home-links" aria-label="About The Landing Pad">
      <Link to={approach.path}><Heart className="icon" aria-hidden /> {approach.title}</Link>
      <Link to="/about"><Info className="icon" aria-hidden /> About this guide</Link>
    </nav>
  </>;
}

function About({ status, retry }: ReturnType<typeof useOffline>) {
  return <>
    <p>Use this guide at Blazing Swan, at home, at parties or at other events. Where the right help differs, it says what to do at Blazing Swan and anywhere else.</p>
    <p className="about-approach"><Link to={approach.path}>{approach.title}</Link></p>
    <p>Crew edition 0.1 · December 2026. The profiles and peer support guidance are drafts awaiting review. The maps show the 2026 layout.</p>
    <h2 className="subhead">{status}</h2>
    {status === 'Save incomplete' ? <p>Some files could not be verified. Reconnect, check your device has space and choose Save again.</p>
      : status === 'Browser only' ? <p>This browser cannot save the guide offline. Try opening the secure site in Safari or Chrome.</p>
      : status === 'Dev mode' ? <p>Offline saving is available in the built preview.</p>
      : <p>Before leaving, open this guide online. Wait for “Ready offline”, then reopen it in flight mode and check both maps.</p>}
    <button className="primary" disabled={status === 'Saving' || status === 'Dev mode' || status === 'Browser only'}
      onClick={retry}>Save again</button>
    <details open>
      <summary>Add to Home Screen</summary>
      On iPhone, use Share in Safari. On Android, use the Chrome menu. Choose Add to Home Screen or Install app. Reopen from the icon while connected and check the saved status.
    </details>
    <details>
      <summary>Privacy</summary>
      Searches and pair choices stay on this screen and clear when you leave it. The app uses no accounts, analytics or location access. Your browser saves the app files for offline use. Clearing site data removes the download. The host receives requests for app files. Opening an external link visits another site.
    </details>
    <details>
      <summary>Research and credits</summary>
      Profile sources appear with each substance. Dose and duration figures come from
      {' '}<a href="https://psychonautwiki.org/wiki/Main_Page">PsychonautWiki</a> contributors under CC BY 4.0, with route notes under CC BY-SA 4.0.
      {' '}<TripSitCredit />
      <ul className="sources">
        <li><a href="https://blazingswan.com.au/event-map">Map reference · Blazing Swan 2026</a></li>
        <li><a href={fraunces}>Fraunces · OFL</a></li>
        <li><a href={dmSans}>DM Sans · OFL</a></li>
        <li><a href={icons}>Lucide and Feather icons</a></li>
        {import.meta.env.PROD && <li><a href="/dependencies.md">Software notices</a></li>}
        <li><a href="https://github.com/TheLandingPad/landing-pad-app">Source and corrections · Online</a></li>
      </ul>
    </details>
  </>;
}

function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const scroll = useRef<HTMLElement>(null);
  const [night, setNight] = useState(false);
  const offline = useOffline();
  const page = pages.find(item => item.path === pathname);
  const help = pathname === '/help';
  const about = pathname === '/about';
  const title = help ? 'Get help now' : about ? 'About this guide' : page?.title;

  useEffect(() => {
    document.title = title ? `${title} · The Landing Pad` : 'The Landing Pad';
    scroll.current?.scrollTo(0, 0);
    scroll.current?.focus({ preventScroll: true });
  }, [pathname, title]);

  const statusBar = <header className="status-bar">
    <span>Crew draft</span>
    <button onClick={() => navigate('/about')} aria-label={`Offline settings · ${offline.status}`}>
      {offline.status === 'Ready offline' ? <CircleCheck aria-hidden /> : <CloudDownload aria-hidden />}
      <span role="status">{offline.status}</span>
    </button>
    <button aria-label={night ? 'Use day colours' : 'Use night colours'} onClick={() => setNight(!night)}>
      {night ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </button>
  </header>;

  return <div className="app" data-theme={night ? 'night' : 'day'}>
    <div className="shell">
      {title && statusBar}
      <main className="scroll" tabIndex={-1} ref={scroll}>
        {title ? <>
          <div className="bar">
            <button onClick={() => navigate('/')}><ArrowLeft className="icon" aria-hidden />Home</button>
            <img src={lotus} alt="" />
          </div>
          <div className="content">
            <h1>{title}</h1>
            {page && <page.screen />}
            {help && <Help />}
            {about && <About {...offline} />}
          </div>
        </> : <>{statusBar}<Home /></>}
      </main>
      {title && !help && <div className="dock"><HelpButton /></div>}
    </div>
  </div>;
}

createRoot(document.getElementById('root')!).render(<HashRouter><App /></HashRouter>);
