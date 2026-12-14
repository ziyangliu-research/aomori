import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import { ArrowUpRight,BedDouble,ChevronRight,Clock3,CloudSun,List } from 'lucide-react';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { dayPath, duration, focusIndex, framePoints, landmarks, paths, point } from './geography.js';
import { schedules,progress,stopForPlace,timeLabel,timelinePosition } from './trip.js';
import { External,NavigateLink,photo } from './shared.jsx';
import { Place,PositionControl,useTrip } from './context.jsx';
import { Note } from './practical.jsx';
import { Now,Line,Countdown,iconFor } from './day.jsx';
import { Dock } from './dock.jsx';
import Atlas from './atlas.jsx';
import FoodPage from './food.jsx';
import Ribbon from './ribbon.jsx';

function Dates({day,map=false}) {
  const {today}=useTrip();
  return <nav className="dates" aria-label="行程日期">
    <a href={map?'#map-all':'#overview'} aria-current={day===null?'date':undefined}>全程</a>
    {days.map((d,i)=><a key={i} href={'#'+(map?'map':'day')+'-'+(i+1)} aria-current={day===i?'date':undefined}>
      <small>{i===today?'今天':d.week.split(' ')[0]}</small>{d.date}
    </a>)}
  </nav>;
}

function Overview() {
  const {today,active}=useTrip();
  return <div className="scroll-area overview">
    {!active && <header className="trip-cover">
      <img src={photo('hero-small')} alt="八甲田树冰" width="600" height="200"/>
      <div><h1>青森，雪国跨年</h1><p>2026.12.29 — 2027.01.02</p></div>
      {today<0 && <span>距出发 <b>{-today}</b> 天</span>}
    </header>}
    {active && <Now state={active}/>}
    <div className="overview-title"><h2>五日行程</h2><span>4 人 · 4 晚</span><a href="#backup">交通备选 <ArrowUpRight size={15}/></a></div>
    {days.map((d,i)=><article className={'stage'+(today===i?' today':'')} key={d.full}>
      <img width="88" height="98" alt="" src={photo(d.image)}/>
      <div>
        <a className="chapter-link" href={'#day-'+(i+1)}>
          <span>{today===i?'今天 · ':''}{d.date}　{d.week}</span>
          <h3>{d.title}<ChevronRight size={18}/></h3>
        </a>
        <p>{d.keyTimes.split(/(\d{2}:\d{2})/).map((part,k)=>k%2?<b key={k}>{part}</b>:part)}</p>
        <div className="stops">{d.highlights.map(id=><Place key={id} id={id}/>)}</div>
        {d.stay && <div className="stay"><BedDouble size={14}/><Place id={d.stay}/></div>}
      </div>
    </article>)}
  </div>;
}

function Day({day,event,pick,state,height,setHeight}) {
  const {now,choices,open}=useTrip();
  const position=timelinePosition(day,now);
  const list=schedules[day];
  const stop=event.end||event.place;
  const image=locations[stop].image;
  const Icon=iconFor(event);
  const scroll=useRef(null);
  const common={day,now,position,marked:choices[day]===event.index};
  useLayoutEffect(()=>{
    const area=scroll.current;
    const item=area.querySelector('.focused');
    if(item) {
      // Keep the chosen stop visible without hiding the preceding connection.
      area.scrollTop=Math.max(0,item.offsetTop-(height==='high'?90:18));
    }
  },[day,event,height]);
  function choose(index) {
    pick(index);
    setHeight('mid');
  }
  const live=state.live||state.manual;
  const next=list[event.index+1];
  return <>
    <Dates day={day}/>
    <div className="day-heading">
      <h1>{days[day].title}</h1>
      <External icon={CloudSun} href="https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=020000">天气</External>
      <button className="list-button" onClick={()=>setHeight(height==='high'?'mid':'high')}><List size={16}/>{height==='high'?'收起':'全天'}</button>
    </div>
    {live && <button className="live-strip" onClick={()=>pick(state.index)}>
      <span>{state.manual?'当前选择':state.between?'上一项':'此时计划'} · {state.current.title}</span>
      {state.departure!=null && state.live && <><b>{timeLabel(state.departure)}</b><Countdown departure={state.departure}/></>}
    </button>}
    <Ribbon list={list} selected={event.index} onSelect={pick} position={position}/>
    <section className="spotlight" key={event.index}>
      <div className="spot-meta">
        <span>{event.time}</span>{duration(event) && <small><Clock3 size={13}/>{duration(event)}</small>}
        <small>{event.index+1} / {list.length}</small>
      </div>
      <div className={event.departure?"spot-main transit":"spot-main"}>
        <button className="spot-image" aria-label={locations[stop].name+'详情'} onClick={()=>open({place:stop})}>
          {image&&!event.departure?<img src={photo(image)} alt="" width="78" height="78"/>:<Icon size={29}/>}
        </button>
        <Line {...common} event={event} detail/>
      </div>
      {next && <button className="next-preview" onClick={()=>choose(next.index)}>
        <span>下一项</span><b>{next.start?timeLabel(next.start):next.time}</b>{next.title}<ChevronRight size={16}/>
      </button>}
    </section>
    <div className="scroll-area day-list" ref={scroll}>
      {live && <Now state={state}/>}
      {list.map(e=><Line {...common} event={e} key={e.index} marked={choices[day]===e.index}
        focus={e===event} onFocus={choose}/>)}
      <Note id={'day'+day} label="当天备注"/>
      {day<4 && <a className="text-link following" href={'#day-'+(day+2)}>{days[day+1].date}　{days[day+1].title} <ArrowUpRight size={17}/></a>}
    </div>
  </>;
}

function MapPanel({day,focus,pick}) {
  const items=dayPath(day);
  const others=Object.keys(locations).filter(id=>locations[id].kind==='amenity');
  const loc=locations[focus];
  return <div className="scroll-area map-sheet">
    <Dates day={day} map/>
    <div className="map-search">
      <select aria-label="切换地点" value={focus} onChange={e=>pick(e.target.value)}>
        {!items.includes(focus)&&!others.includes(focus)&&<option value={focus}>{loc.name}</option>}
        {items.map(id=><option key={id} value={id}>{locations[id].name}</option>)}
        <optgroup label="休息与问讯">{others.map(id=><option key={id} value={id}>{locations[id].name}</option>)}</optgroup>
      </select>
      <PositionControl/>
    </div>
    <section className="map-result" key={focus}>
      {loc.image && <img src={photo(loc.image)} alt="" width="380" height="196"/>}
      <div><h1><Place id={focus}/></h1><NavigateLink query={loc.query}>导航</NavigateLink></div>
      <p>{loc.text}</p>
      <div className="connections">{days.map((d,i)=>{
        const idx=stopForPlace(i,focus);
        return idx>=0 && (day===null||day===i) && <a href={'#day-'+(i+1)+'-'+idx} key={i}>{d.date} · {d.title}<ChevronRight size={15}/></a>;
      })}</div>
    </section>
  </div>;
}

export default function Journey({page,section,day,stop,views,route}) {
  const {now,active,choices,open,manualArea}=useTrip();
  const map=section==='map';
  const food=section==='food';
  if(map && page==='map-all') day=null;
  else if(map && day===null) day=active?.day??null;
  const daily=!food&&!map&&day!==null;
  const overview=!food&&!map&&!daily;
  const [height,setHeight]=useState('mid');
  const [full,setFull]=useState(false);
  const [choice,change]=useState(null);
  const [meals,setMeals]=useState(null);
  const [fit,setFit]=useState(false);
  const state=daily?progress(day,now,choices[day]):null;
  const defaultIndex=state && (state.live||state.manual?state.index:focusIndex(day));
  const selected=choice?.route===route?choice:null;
  const index=selected?.index??(schedules[day]?.[stop]?.index??defaultIndex);
  const event=daily?schedules[day][index]:null;
  const focus=food?meals?.focus:map?(selected?.id||landmarks[day]||'harbor'):event?.end||event?.place;
  const dragging=selected?.dragging;
  useLayoutEffect(()=>{
    setHeight('mid');setFull(false);setFit(false);change(null);
  },[route]);
  useEffect(()=>{
    const escape=e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))setFull(false);};
    window.addEventListener('keydown',escape);
    return ()=>window.removeEventListener('keydown',escape);
  },[]);
  function pick(i,drag=false) {
    setFit(false);
    change({route,index:i,dragging:drag});
  }
  function pickMap(id) {setFit(false);change({route,id});}
  function onPick(id) {
    if(food) {meals?.choose(id);setFull(false);setHeight('mid');return;}
    if(map) pickMap(id);
    if(daily) {
      const idx=stopForPlace(day,id);
      if(idx>=0)pick(idx);
    }
    open({place:id});
  }
  const view=useMemo(()=>{
    let points=framePoints(food?null:day,null);
    let zoom;
    if(fit && !food) points=paths(day).flatMap(l=>l.points);
    else if(food&&meals) {
      points=fit?meals.ids.map(point):[point(meals.focus)];
      zoom=14.6;
    } else if(map&&selected?.id) points=[point(selected.id)];
    else if(event) {
      points=framePoints(day,event);
      zoom=event.place==='hakkoda'||event.end==='oirase'?10.7:14;
      if(!selected && stop==null && !state.live && !state.manual) points=framePoints(day,null);
    }
    return {points,zoom,dragging,key:route+'-'+JSON.stringify(points)};
  },[route,day,fit,food,food?meals:null,map,selected,event,dragging,stop,state?.live,state?.manual]);
  useEffect(()=>{if(map&&manualArea)pickMap(manualArea);},[manualArea]);
  return <div className={'journey '+(food?'dining':map?'mapping':daily?'daily':'summary')+' level-'+height+(full?' fullscreen':'')}>
    <Atlas day={food?null:day} event={event} focus={focus} overview={overview} view={view}
      full={full} toggleFull={()=>setFull(!full)} onFit={()=>setFit(v=>!v)}
      onPick={onPick} foodIds={food?meals?.ids||[]:null}/>
    <Dock height={height} setHeight={setHeight}>
      {overview && <Overview/>}
      {daily && <Day key={day} day={day} state={state} event={event} pick={pick} height={height} setHeight={setHeight}/>}
      {map && <MapPanel day={day} focus={focus} pick={pickMap}/>}
      {food && <FoodPage key={route} day={day} stop={stop} views={views} route={route} setMeals={setMeals} onLocate={()=>{setHeight('mid');setFit(false);}}/>}
    </Dock>
  </div>;
}
