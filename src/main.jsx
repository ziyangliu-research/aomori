import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, BedDouble, CalendarDays, ChevronRight, Clock3, Ellipsis, Map, Utensils } from 'lucide-react';
import { days } from './itinerary.js';
import { Brand, photo } from './shared.jsx';
import { TripProvider, Place, useTrip } from './context.jsx';
import { timeLabel } from './trip.js';
import DayPage, { Now } from './day.jsx';
import { Sheet } from './sheet.jsx';
import FoodPage from './food.jsx';
import TripMap from './trip-map.jsx';
import { Backup, Credits, Prep, Sources } from './practical.jsx';
import './styles.css';

const auxiliary = { prep: ['预约与待办', Prep], backup: ['交通备选', Backup], sources: ['官方资料', Sources], credits: ['摄影来源', Credits] };
const nav = [['overview','行程',CalendarDays], ['map','地图',Map], ['food','美食',Utensils], ['prep','更多',Ellipsis]];

function Header({ section }) {
  const { now } = useTrip();
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand />
      <nav aria-label="主导航">
        {nav.map(([id,label,Icon]) => <a key={id} href={'#'+id} aria-current={section===id ? 'page' : undefined}>
          <Icon size={18} strokeWidth={1.7}/>{label}
        </a>)}
      </nav>
      <div className="clock"><Clock3 size={15}/>日本时间 <strong>{timeLabel(now)}</strong></div>
    </div>
  </header>;
}

function Overview() {
  const { today, active } = useTrip();
  return <>
    {!active && <div className="banner">
      <picture><source media="(max-width:640px)" srcSet={photo('hero-small')} />
        <img src={photo('hero')} fetchPriority="high" alt="八甲田山坡上的树冰群" /></picture>
      <div className="frame">
        <h1>青森，雪国跨年</h1>
        <p>2026.12.29 — 2027.01.02 <span>4 人 · 5 天 4 晚</span></p>
        {today<0 && <div className="countdown">距出发 <strong>{-today}</strong> 天</div>}
      </div>
    </div>}
    <div className="frame spread" id="itinerary">
      <section>
        {active && <Now state={active}/>}
        <div className="heading"><h2>五日行程</h2><a href="#backup" className="text-link">交通备选 <ArrowUpRight size={16}/></a></div>
        {days.map((d,i) => <article className={'chapter'+(today===i?' today':'')} key={d.full}>
          <img src={photo(d.image)} alt=""/>
          <div>
            <a href={'#day-'+(i+1)} className="chapter-link">
              <div className="date">{today===i?'今天 · ':''}{d.date}　{d.week}</div>
              <h3>{d.title}<ChevronRight size={20}/></h3>
            </a>
            <p>{d.keyTimes}</p>
            <div className="stops">{d.highlights.map(key => <Place id={key} key={key}/>)}</div>
            {d.stay && <div className="stay"><BedDouble size={15}/><Place id={d.stay}/></div>}
          </div>
        </article>)}
      </section>
      <aside className="rail">
        <div className="heading"><h2>路线地图</h2><a href="#map" className="text-link">展开地图 <ArrowUpRight size={16}/></a></div>
        <TripMap compact initialDay={active?.day ?? null} key={today}/>
      </aside>
    </div>
  </>;
}

function App() {
  const [hash, setHash] = useState(() => location.hash.slice(1));
  const { active, open } = useTrip();
  const [,page,number,stop] = /^(day|map|food)-([1-5])(?:-(\d+))?$/.exec(hash) || ['', hash==='nearby' ? 'food' : hash];
  const day = number ? Number(number)-1 : null;
  const more = Object.hasOwn(auxiliary,page);
  const section = more ? 'prep' : ['food','map'].includes(page) ? page : 'overview';
  const [title,Aux] = more ? auxiliary[page] : [(page==='day' && days[day]?.title) || nav.find(([id]) => id===section)[1]];
  useEffect(() => {
    const update = () => { open(null); setHash(location.hash.slice(1)); };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [open]);
  useEffect(() => {
    document.title = title+' · 青森冬行';
    const target = document.getElementById(hash);
    if (target) target.scrollIntoView({ block: 'start', behavior:'instant' });
    else window.scrollTo({top:0,behavior:'instant'});
  }, [hash,title]);
  const mapDay = day ?? active?.day ?? null;
  return <>
    <Header section={section}/>
    <main id="main-content">
      {section==='overview' && (page==='day' && day!==null ? <DayPage day={day} key={day} focus={Number(stop)}/> : <Overview/>)}
      {page==='map' && <div className="frame map-page"><TripMap key={mapDay} initialDay={mapDay}/></div>}
      {page==='food' && <FoodPage key={hash} day={day} stop={stop}/>}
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
