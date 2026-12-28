import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BedDouble, CalendarDays, ChevronRight, Ellipsis, House, Map as MapIcon, Utensils } from 'lucide-react';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { Brand } from './shared.jsx';
import { TripProvider, Place, useTrip } from './context.jsx';
import { departureClock, schedules, timeLabel } from './trip.js';
import { transition, useSwipe } from './motion.js';
import Terrain from './terrain.jsx';
import DayPage, { Now } from './day.jsx';
import { Sheet } from './sheet.jsx';
import FoodPage from './food.jsx';
import TripMap from './trip-map.jsx';
import { Backup, Credits, Prep, Sources } from './practical.jsx';
import { Appearance } from './appearance.jsx';
import { Alarm, GoPage, ImportPage, Remind } from './live.jsx';
import './styles.css';

const auxiliary = { remind: ['提醒与分享', Remind], prep: ['预约与待办', Prep], backup: ['交通备选', Backup], sources: ['资料', Sources], credits: ['摄影', Credits] };
const nav = [['go','首页',House], ['overview','行程',CalendarDays], ['map','地图',MapIcon], ['food','美食',Utensils], ['remind','更多',Ellipsis]];

function Header({ section }) {
  const { now } = useTrip();
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand href="#go"/>
      <nav aria-label="主导航">
        {nav.map(([id,label,Icon]) => <a key={id} href={'#'+id} aria-current={section===id ? 'page' : undefined}>
          <Icon size={21} strokeWidth={1.7}/>{label}
        </a>)}
      </nav>
      <div className="clock"><span>日本</span><strong>{timeLabel(now)}</strong><Appearance/></div>
    </div>
  </header>;
}

const departure = schedules[0][0].start;
function Launch() {
  const [now,setNow] = useState(Date.now);
  useEffect(()=>{
    const timer = setInterval(()=>{ if (!document.hidden) setNow(Date.now()); },1000);
    return ()=>clearInterval(timer);
  },[]);
  const left = departure-now;
  if (left<=0) return null;
  const whole = Math.floor(left/86400000);
  return <div className="launch" role="timer">
    <span>距 {timeLabel(departure)} 上野发车</span>
    <strong>{whole>0 && <>{whole}<small>天</small></>}{departureClock(departure-whole*86400000,now).padStart(8,'00:')}</strong>
  </div>;
}

function Overview() {
  const { today, active } = useTrip();
  const [day,setDay] = useState(()=>active?.day ?? 0);
  const step = by => setDay(value=>Math.max(0,Math.min(days.length-1,value+by)));
  const swipe = useSwipe(step);
  const d = days[day];
  return <div className={'frame home'+(active?' live':'')}>
    <h1 className="sr-only">青森冬行</h1>
    {active && <Now state={active}/>}
    <div className="stage">
      <Terrain day={day} here={active?.day===day ? active.anchor : null}/>
      {!active && <Launch/>}
    </div>
    <div className="board">
      <div className="dayline" role="group" aria-label="选择日期" style={{'--at':day}}>
        {days.map((item,i)=><button key={item.full} aria-pressed={day===i} onClick={()=>setDay(i)}>
          <b>{item.date}</b><small>{today===i?'今天':item.week.split(' ')[0]}</small>
        </button>)}
      </div>
      <section className="daycard" {...swipe} aria-live="polite">
        <div key={day} className="daycard-in">
          <h2>{d.title}</h2>
          <ol className="keytimes">{d.keyTimes.split(' · ').map(part=>{
            const [,about,time,label] = /^(约 )?(\d{2}:\d{2})?\s*(.*)$/.exec(part);
            return <li key={part}><b>{time}</b><span>{about && '左右，'}{label}</span></li>;
          })}</ol>
          <div className="stops">{d.highlights.map(key => <Place id={key} key={key}/>)}
            {d.stay && <Place id={d.stay} className="stay"><BedDouble size={14}/>{locations[d.stay].name}</Place>}</div>
        </div>
        <a className="open-day" href={'#day-'+(day+1)}>查看 {d.date} 时间轴<ChevronRight size={19}/></a>
      </section>
    </div>
  </div>;
}

function App() {
  const { active, open } = useTrip();
  // During the trip the site opens on the page that answers everything at a glance.
  const [hash, setHash] = useState(() => location.hash.slice(1) || (active ? 'go' : ''));
  const [,page,number,stop] = /^(day|map|food)-([1-5])(?:-(\d+))?$/.exec(hash) || ['', hash==='nearby' ? 'food' : hash];
  const day = number ? Number(number)-1 : null;
  const more = Object.hasOwn(auxiliary,page);
  const shared = /^plan-([\w-]+)$/.exec(hash)?.[1];
  const section = more ? 'remind' : ['food','map','go'].includes(page) ? page : shared ? 'go' : 'overview';
  const [title,Aux] = more ? auxiliary[page] : [(page==='day' && days[day]?.title) || nav.find(([id]) => id===section)[1]];
  useEffect(() => {
    const order = value => Number(/^day-([1-5])/.exec(value)?.[1] || 0);
    let previous = location.hash.slice(1);
    const update = () => {
      const next = location.hash.slice(1);
      const [from,to] = [order(previous),order(next)];
      previous = next;
      transition(()=>{ open(null); setHash(next); }, from && to && from!==to ? (to>from?'next':'back') : '');
    };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [open]);
  const offsets = useRef(new Map());
  const diningViews = useRef(new Map());
  const route = hash || 'overview';
  useLayoutEffect(() => {
    document.title = title+' · 青森冬行';
    const target = /^day-[1-5]-\d+$/.test(route) && document.getElementById(route);
    if (target) target.scrollIntoView({ block: 'start', behavior:'instant' });
    else window.scrollTo({top:offsets.current.get(route) || 0,behavior:'instant'});
    const remember = () => {
      if ((location.hash.slice(1) || 'overview')===route) offsets.current.set(route,scrollY);
    };
    window.addEventListener('scroll',remember,{passive:true});
    return ()=>window.removeEventListener('scroll',remember);
  }, [route,title]);
  const mapDay = day ?? active?.day ?? null;
  return <>
    <a className="skip" href="#main-content" onClick={e=>{
      e.preventDefault();
      document.getElementById('main-content').focus();
    }}>跳至内容</a>
    <Header section={section}/>
    <main id="main-content" tabIndex={-1} key={route}>
      {section==='overview' && (page==='day' && day!==null ? <DayPage day={day} key={day} focus={Number(stop)}/> : <Overview/>)}
      {page==='go' && <GoPage/>}
      {shared && <ImportPage code={shared} key={shared}/>}
      {page==='map' && <div className="frame map-page"><TripMap key={mapDay} initialDay={mapDay}/></div>}
      {page==='food' && <FoodPage views={diningViews.current} route={route} day={day} stop={stop}/>}
      {more && <><div className="frame subnav" role="navigation" aria-label="更多内容">{Object.entries(auxiliary).map(([id,[label]]) =>
        <a key={id} href={'#'+id} aria-current={id===page?'page':undefined}>{label}</a>)}</div><Aux/></>}
    </main>
    <Alarm/>
    <Sheet/>
  </>;
}

createRoot(document.getElementById('root')).render(<TripProvider><App/></TripProvider>);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js').catch(console.warn));
}
