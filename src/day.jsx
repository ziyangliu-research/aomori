import React, { useEffect, useState } from 'react';
import { BedDouble, BusFront, Car, Camera, Check, ChevronRight, Clock3, CloudSnow, Lock, Map, Navigation, Phone, Replace, SkipForward, TrainFront, Undo2, Utensils, Gamepad2 } from 'lucide-react';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { External, mapsDirection, NavigateLink, telephone } from './shared.jsx';
import { Place, PositionControl, useTrip } from './context.jsx';
import { Note } from './practical.jsx';
import { departureClock, timelinePosition, timeLabel } from './trip.js';
import { activeStops, canSwap, switchRoute } from './plan.js';
import { useSwipe } from './motion.js';
import TripMap from './trip-map.jsx';

const icons = { stay:BedDouble, transport:TrainFront, food:Utensils, visit:Camera };
const eventLink = (day,index) => '#day-'+(day+1)+'-'+index;

function BackupButton({ id }) {
  const { open } = useTrip();
  return id && <button className="text-link" onClick={()=>open({backup:id})}>备选</button>;
}

function Countdown({ departure }) {
  const [now,setNow] = useState(Date.now);
  useEffect(()=>{
    let timer;
    const tick = () => {
      clearTimeout(timer);
      if (document.hidden) return;
      const ms = Date.now();
      setNow(ms);
      // Only a manually retained, missed connection needs elapsed minutes.
      const interval = ms<departure ? 1000 : 60000;
      timer = setTimeout(tick,interval-ms%interval);
    };
    tick();
    document.addEventListener('visibilitychange',tick);
    return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',tick);};
  },[departure]);
  const late = now-departure>=1000;
  return <span className="departure-clock" role="timer">
    <small>{late?'已过计划时间':'距发车'}</small>
    <b>{late ? Math.ceil((now-departure)/60000)+' 分钟' : departureClock(departure,now)}</b>
  </span>;
}

function iconFor(event) {
  if (event.title.startsWith('出租车')) return Car;
  if (/巴士|はっこうだ号/.test(event.title) && event.departure) return BusFront;
  if (event.title.includes('maimai')) return Gamepad2;
  return icons[event.kind];
}

export function Now({ state }) {
  const { select, open } = useTrip();
  const { day, current, upcoming, manual, index, next, transport, departure, live } = state;
  const target = next || current;
  const destination = upcoming ? current.place : current.departure && current.end && !state.between ? current.end : target.place;
  const spot = !(current.departure && current.end && !upcoming && !state.between) && target.spot || locations[destination];
  const boarding = transport && transport.place!==destination && transport.place!==current.place;
  const backup = current.backup || transport?.backup;
  const Vehicle = transport && iconFor(transport);
  return <section className="now" aria-label="当前与下一项">
    <div className="row">
      <a href={'#day-'+(day+1)}>{live?'今天':days[day].date} · {days[day].title} <ChevronRight size={15}/></a>
      {manual && <button onClick={()=>select(day,null)}>{live?'跟随时间':'清除进度'}</button>}
    </div>
    <div className="live-plan" key={index+'-'+transport?.index}>
      <div className="current">
        <small>{manual?'当前选择':upcoming?'即将出发':state.between?'上一项计划':'此时计划'}</small>
        <a href={eventLink(day,index)}>{current.title}</a>
      </div>
      {!upcoming && next && next!==transport && <div className="current next">
        <small>下一项</small><a href={eventLink(day,next.index)}>{next.time.split(' – ')[0]} {next.title}</a>
      </div>}
      {transport && <a className="vehicle" href={eventLink(day,transport.index)}>
        <span>
          <small><Vehicle size={15}/>下一班{transport.estimated?' · 预计':''}</small>
          <b>{departure ? timeLabel(departure) : transport.time}</b>
          <strong>{transport===current && upcoming ? locations[transport.place].name : transport.title}</strong>
        </span>
        {live && departure!=null && <Countdown key={departure} departure={departure}/>}
      </a>}
    </div>
    <div className="now-tools">
      <div className="action-links">
        <NavigateLink query={spot.query}>去{spot.name}</NavigateLink>
        {boarding && <Place id={transport.place}>乘车点 · {locations[transport.place].name}</Place>}
        <BackupButton id={backup}/>
        {transport?.backup && backup!==transport.backup && <button className="text-link" onClick={()=>open({backup:transport.backup})}>乘车备选</button>}
      </div>
      {live && <PositionControl/>}
    </div>
  </section>;
}

function Timing({ time, clock }) {
  const [start, finish] = time.split(' – ');
  return <div className={/^[^0-9]/.test(start)?'timing relative':'timing'}>
    {start.split(' / ').map(value => {
      const [label, qualifier] = value.split(' ');
      return <strong key={value}>{label}{qualifier && <small>{qualifier}</small>}</strong>;
    })}
    {finish && <small>{finish}</small>}
    {clock && <time className="clock-label" aria-label={'日本时间 '+clock}>{clock}</time>}
  </div>;
}

const tags = { pass:'JR Pass', book:'预约制', reserved:'已订', pending:'待确认' };

function Line({ event, day, marked, focus, position, now }) {
  const { select, change, open:show } = useTrip();
  const { index, time, title, place, end, kind, summary, detail, departure, backup, price, phone, dining, status, alternative } = event;
  const Icon = iconFor(event);
  const here = position?.index===index;
  const elapsed = position?.index>index;
  const [open,setOpen] = useState(focus || here || marked);
  const destination = departure || kind==='visit' ? place : end || place;
  const url = event.url || (!event.swapped && !phone && (departure || kind==='visit' || kind==='stay') && locations[place].url);
  const spot = event.spot || locations[destination];
  const stops = event.spot ? [] : [...new Set([place,...(event.via||[]),end].filter(Boolean))];
  const off = event.skipped || event.dropped;
  const taxi = title.startsWith("出租车");
  const id = eventLink(day,index).slice(1);
  return <article id={id} className={'line '+kind+(marked?' marked':'')+(focus?' focused':'')+(here?' on-clock':'')+(elapsed?' elapsed':'')+(open?' open':'')+(off?' off':'')}
    aria-current={here?'time':undefined}>
    <Timing time={time} clock={here ? timeLabel(now) : null}/>
    <div className="symbol">
      <span className="track" aria-hidden="true">
        {elapsed && <i/>}
        {here && <span className="instant" style={{'--progress':position.fraction}}><i/></span>}
      </span>
      <Icon size={16}/>
    </div>
    <div className="entry">
      <button className="entry-toggle" aria-expanded={open} aria-controls={id+'-more'} onClick={()=>setOpen(!open)}>
        <span className="line-title">{title}</span>
        {summary && <span className="line-summary">{summary}</span>}
        <span className="tags">
          {event.fixed && <span className="tag"><Lock size={12}/>定时</span>}
          {event.skipped && <span className="tag pending">已跳过</span>}
          {event.dropped && <span className="tag pending">放不下，已略过</span>}
          {event.risk && <span className="tag pending">可能赶不上，看备选</span>}
          {(event.moved || event.swapped) && <span className="tag pending">已调整</span>}
          {Object.entries(tags).map(([key,label])=>status?.includes(key) && <span key={key} className={'tag '+key}>{label}</span>)}
          {price && <span className="tag">{price}</span>}
        </span>
      </button>
      <a className="go" href={mapsDirection(spot.query)} target="_blank" rel="noopener noreferrer"
        aria-label={'导航到'+spot.name}><Navigation size={18}/></a>
      <div className="entry-more" id={id+'-more'} inert={!open}><div>
        {detail && <p>{detail}</p>}
        <div className="chips">
          {stops.map(stop=><Place id={stop} key={stop}/>)}
          {alternative && <Place id={alternative}>备选 {locations[alternative].name}</Place>}
        </div>
        {event.choice && <div className="edit"><button onClick={()=>change(day,switchRoute(day))}><Replace size={18}/>{event.choice}</button></div>}
        {!event.fixed && <div className="edit">
          <button onClick={()=>change(day,c=>({...c,skip:event.skipped?c.skip.filter(i=>i!==index):[...c.skip,index]}))}>
            {event.skipped?<><Undo2 size={18}/>恢复</>:<><SkipForward size={18}/>跳过</>}</button>
          {!off && event.start!==null && <button onClick={()=>change(day,c=>({...c,late:[...c.late,{from:index,min:15}].slice(-12)}))}><Clock3 size={18}/>晚 15 分</button>}
          {!off && canSwap(event) && <button onClick={()=>show({swap:{day,index}})}><Replace size={18}/>换地方</button>}
          {event.swapped && <button onClick={()=>change(day,c=>({...c,swap:Object.fromEntries(Object.entries(c.swap).filter(([i])=>Number(i)!==index))}))}><Undo2 size={18}/>换回来</button>}
        </div>}
        <div className="action-links">
          {dining && <a className="text-link" href={'#food-'+(day+1)+'-'+index}><Utensils size={15}/>附近美食</a>}
          {taxi && <External href={mapsDirection(locations[end].query,locations[place].query)+'&travelmode=driving'}>路线</External>}
          {phone && <a href={telephone(phone)} className="text-link" aria-label={'电话 '+phone}><Phone size={15}/>{phone}</a>}
          {url && <External href={url}>{url.includes('timetable')?'时刻表':'官网'}</External>}
          <BackupButton id={backup}/>
          <button className="mark" aria-label={(marked?'取消当前 · ':'设为当前 · ')+title} aria-pressed={marked} onClick={()=>select(day,marked?null:index)}>{marked && <Check size={14}/>}{marked?'当前':'设为当前'}</button>
        </div>
      </div></div>
    </div>
  </article>;
}

export default function DayPage({ day, focus }) {
  const { now, today, chosen, stateFor, lists } = useTrip();
  const state = stateFor(day);
  const picked = chosen(day);
  const d = days[day];
  const position = timelinePosition(day,now,activeStops(lists[day]));
  const swipe = useSwipe(by=>{ if (days[day+by]) location.hash = 'day-'+(day+by+1); });
  return <div className="frame daily">
    <nav className="day-tabs" aria-label="日期">{days.map((item,i)=><a key={i} href={'#day-'+(i+1)} aria-current={i===day?'page':undefined}>
      <b>{item.date}</b><small>{today===i?'今天':item.week.split(' ')[0]}</small>
    </a>)}</nav>
    <div className="spread">
      <section {...swipe}>
        <div className="heading day-heading"><h1>{d.title}</h1>
          <a className="tool" href="https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=020000" target="_blank" rel="noopener noreferrer"><CloudSnow size={17}/>天气</a>
          <a className="tool" href={'#map-'+(day+1)}><Map size={17}/>地图</a></div>
        {(state.live || state.manual) && <Now state={state}/>}
        <div className="timeline">
          {lists[day].filter(event=>!event.hidden).map(event=><Line key={event.index} position={position} now={now} day={day} event={event} marked={picked===event.index} focus={focus===event.index}/>)}
        </div>
        <Note id={'day'+day} label="当天备注"/>
        {day<4 && <a className="open-day" href={'#day-'+(day+2)}>{days[day+1].date} {days[day+1].title}<ChevronRight size={19}/></a>}
      </section>
      <aside className="rail day-map"><TripMap compact initialDay={day}/></aside>
    </div>
  </div>;
}
