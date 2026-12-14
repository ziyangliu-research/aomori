import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, Clock3, Ellipsis, Map as MapIcon, Utensils } from 'lucide-react';
import { days } from './itinerary.js';
import { Brand } from './shared.jsx';
import { TripProvider, useTrip } from './context.jsx';
import { timeLabel } from './trip.js';
import Journey from './journey.jsx';
import { Sheet } from './sheet.jsx';


import { Backup, Credits, Prep, Sources } from './practical.jsx';
import { Appearance } from './appearance.jsx';
import './styles.css';
import './journey.css';

const auxiliary = { prep: ['预约与待办', Prep], backup: ['交通备选', Backup], sources: ['官方资料', Sources], credits: ['摄影来源', Credits] };
const nav = [['overview','行程',CalendarDays], ['map','地图',MapIcon], ['food','美食',Utensils], ['prep','更多',Ellipsis]];

function Header({ section,day }) {
  const { now } = useTrip();
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand />
      <nav aria-label="主导航">
        {nav.map(([id,label,Icon]) => <a key={id} href={id==='map'&&day!=null?'#map-'+(day+1):'#'+id} aria-current={section===id ? 'page' : undefined}>
          <Icon size={19} strokeWidth={1.8}/>{label}
        </a>)}
      </nav>
      <div className="clock"><Clock3 size={15}/><span>日本时间</span><strong>{timeLabel(now)}</strong><Appearance/></div>
    </div>
  </header>;
}

function App() {
  const [hash, setHash] = useState(() => location.hash.slice(1));
  const { open } = useTrip();
  const [,page,number,stop] = /^(day|map|food)-([1-5])(?:-(\d+))?$/.exec(hash) || ['', hash==='nearby' ? 'food' : hash];
  const day = number ? Number(number)-1 : null;
  const more = Object.hasOwn(auxiliary,page);
  const section = page==='map-all'?'map':more ? 'prep' : ['food','map'].includes(page) ? page : 'overview';
  const [title,Aux] = more ? auxiliary[page] : [(page==='day' && days[day]?.title) || nav.find(([id]) => id===section)[1]];
  useEffect(() => {
    const update = () => { open(null); setHash(location.hash.slice(1)); };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [open]);
  const offsets = useRef(new Map());
  const diningViews = useRef(new Map());
  const route = hash || 'overview';
  useLayoutEffect(() => {
    document.title = title+' · 青森冬行';
    window.scrollTo({top:offsets.current.get(route) || 0,behavior:'instant'});
    const remember = () => {
      if ((location.hash.slice(1) || 'overview')===route) offsets.current.set(route,scrollY);
    };
    window.addEventListener('scroll',remember,{passive:true});
    return ()=>window.removeEventListener('scroll',remember);
  }, [route,title]);

  return <>
    <a className="skip" href="#main-content" onClick={e=>{
      e.preventDefault();
      document.getElementById('main-content').focus();
    }}>跳至内容</a>
    <Header section={section} day={page==='day'?day:null}/>
    <main id="main-content" tabIndex={-1} className={more?'':'spatial'}>
      {!more && <Journey page={page} section={section} day={day} stop={stop} views={diningViews.current} route={route}/>}
      {more && <><div className="frame subnav">{Object.entries(auxiliary).map(([id,[label]]) =>
        <a key={id} href={'#'+id} aria-current={id===page?'page':undefined}>{label}</a>)}</div><Aux/></>}
    </main>
    <Sheet/>
  </>;
}

createRoot(document.getElementById('root')).render(<TripProvider><App/></TripProvider>);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js').catch(console.warn));
}
