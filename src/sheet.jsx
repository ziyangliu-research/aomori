import React, { useLayoutEffect, useRef, useState } from 'react';
import { canAnimate, drawerEase, easeOut } from './motion.js';
import { ArrowRight, Phone, X } from 'lucide-react';
import { useTrip } from './context.jsx';
import { locations } from './locations.js';
import { days, scenarios } from './itinerary.js';
import { openHours } from './ideas.js';
import { distance, stopForPlace } from './trip.js';
import { External, mapSearch, mapsDirection, NavigateLink, photo, telephone } from './shared.jsx';
import { Returns } from './practical.jsx';
import { distanceText, service, usualRest, holidaySearch } from './dining.js';
import TripMap from './trip-map.jsx';

function Links({ data }) {
  return <>
    {data.url && <External href={data.url}>官方信息</External>}
    {data.phone && <a href={telephone(data.phone)} className="text-link"><Phone size={15}/>{data.phone}</a>}
  </>;
}

function RestaurantDetails({ item, date }) {
  const status = service(item,date);
  const name = encodeURIComponent(item.name+' '+item.address);
  const label = days.find(d=>d.full===date)?.date;
  const review = 'https://tabelog.com/aomori/rstLst/?sk='+encodeURIComponent(item.name);
  return <>
    <small lang="ja">{item.address}</small>
    <p className="dish">{item.signature}</p>
    <p>{item.text}</p>
    <dl className="service">
      <dt>{label}</dt><dd>{status.label}</dd>
      <dt>定休</dt><dd>{usualRest(item)}</dd>
      {(status.closed || status.regularOff || status.source) && item.hours &&
        <><dt>常规</dt><dd>{item.hours}</dd></>}
    </dl>
    <div className="action-links">
      {item.phone && <a href={telephone(item.phone)} className="text-link"><Phone size={15}/>{item.phone}</a>}
      {item.url && <External href={item.url}>官网</External>}
      {status.source ? <External href={status.source}>假期公告</External>
        : !status.closed && <External href={holidaySearch(item,date)}>查假期营业</External>}
      {item.source && <External href={item.source}>青森县资料</External>}
    </div>
    <div className="action-links">
      <External href={item.menuSource || 'https://www.google.com/search?q='+name+'+メニュー'}>{item.menuSource?'菜品介绍':'查菜单'}</External>
      {item.dishSource && <External href={item.dishSource}>乡土菜介绍</External>}
      <External href={review}>食べログ</External>
      <External href={mapSearch(item.query)}>地图评价</External>
    </div>
  </>;
}

function Details({ id, date }) {
  const { open } = useTrip();
  const place = locations[id];
  const directions = mapsDirection(place.query);
  const matches = days.flatMap((day,i)=>{
    const index = stopForPlace(i,id);
    return index<0 ? [] : [{day,i,index}];
  });
  return <>
    {place.kind==='food' ? <RestaurantDetails item={place} date={date}/> : <>
      {place.image && <img className="detail-photo" width="650" height="310" src={photo(place.image)} alt={place.name}/>}
      {place.query!==place.name && <small lang="ja">{place.query}</small>}
      <p>{place.text}</p>
      {place.hours && <p className="hours">{place.hours}</p>}
    </>}
    <div className="action-links">
      <NavigateLink query={place.query}>导航</NavigateLink>
      <External href={directions+'&travelmode=walking'}>步行</External>
      <External href={directions+'&travelmode=driving'}>驾车</External>
      {place.kind!=='food' && <Links data={place}/>}
    </div>
    <TripMap single={id} key={id}/>
    {matches.length>0 && <div className="related">
      {matches.map(({day,i,index})=><a key={i} className="text-link" href={'#day-'+(i+1)+'-'+index} onClick={()=>open(null)}>
        {day.date} {day.title}<ArrowRight size={14}/>
      </a>)}
    </div>}
  </>;
}

function SwapPicker({ day, index }) {
  const { lists, change, open, gps } = useTrip();
  const [title,setTitle] = useState('');
  const origin = gps || locations[lists[day][index].place];
  const choices = Object.entries(locations).filter(([,p])=>!['station','hotel'].includes(p.kind))
    
    .map(([id,p])=>({id,p,meters:distance(origin,p),closed:p.kind==='food' ? !!service(p,days[day].full).closed : openHours(id,day)?.hours===null}))
    .sort((a,b)=>a.closed-b.closed || a.meters-b.meters).slice(0,24);
  const use = value => { change(day,c=>({...c,swap:{...c.swap,[index]:value}})); open(null); };
  return <>
    <form className="swap-form" onSubmit={e=>{e.preventDefault(); if(title.trim()) use({title:title.trim()});}}>
      <input type="text" aria-label="地点名称" placeholder="写地名，最好用日文" autoComplete="off" maxLength={40} value={title} onChange={e=>setTitle(e.target.value)}/>
      <button disabled={!title.trim()}>就去这里</button>
    </form>
    <ul className="swap-list">{choices.map(({id,p,meters,closed})=><li key={id}><button disabled={closed} onClick={()=>use({place:id})}>
      <span>{p.name}</span><small>{closed ? '当日休' : distanceText(meters)}</small></button></li>)}</ul>
  </>;
}

function Panel({ panel }) {
  const { open } = useTrip();
  const ref = useRef();
  const scenario = scenarios.find(s=>s.id===panel.backup);
  const title = panel.swap ? '换去哪里' : panel.place ? locations[panel.place].name : scenario?.title || '五所川原 → 新青森';
  const drag = useRef(null);
  const closing = useRef(false);
  useLayoutEffect(()=>{
    const dialog = ref.current;
    const previous = document.activeElement;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    dialog.showModal();
    return ()=>{
      dialog.close();
      document.documentElement.style.overflow=overflow;
      previous?.focus({preventScroll:true});
    };
  },[]);

  function dismiss() {
    if (closing.current) return;
    if (!canAnimate()) return open(null);
    closing.current = true;
    const dialog = ref.current;
    const mobile = matchMedia('(max-width:720px)').matches;
    const exit = dialog.animate([
      {transform:getComputedStyle(dialog).transform,opacity:1},
      {transform:mobile?'translateY(100%)':'translateY(6px) scale(.985)',opacity:mobile?1:0}
    ],{duration:mobile?185:125,easing:drawerEase,fill:'forwards'});
    dialog.classList.add('closing');
    exit.onfinish=()=>open(null);
  }

  function begin(e) {
    if (closing.current || !e.isPrimary || e.button!==0 || e.target.closest('button') || !matchMedia('(max-width:720px)').matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const dialog = ref.current;
    const y = new DOMMatrix(getComputedStyle(dialog).transform).m42;
    dialog.getAnimations().forEach(a=>a.cancel());
    drag.current={id:e.pointerId,origin:e.clientY-y,start:e.timeStamp,height:dialog.offsetHeight};
  }
  function move(e) {
    const d = drag.current;
    if (!d || d.id!==e.pointerId) return;
    const offset = Math.max(0,e.clientY-d.origin);
    ref.current.style.transform='translateY('+offset+'px)';
  }
  function release(e) {
    const d = drag.current;
    if (!d || d.id!==e.pointerId) return;
    drag.current=null;
    const y = e.clientY-d.origin;
    const speed = y/Math.max(1,e.timeStamp-d.start);
    if (e.type==='pointerup' && (y>d.height*.28 || (y>35 && speed>.65))) return dismiss();
    const dialog = ref.current;
    const from = dialog.style.transform;
    dialog.style.transform='';
    if (from && canAnimate()) dialog.animate([{transform:from},{transform:'translateY(0)'}],{duration:200,easing:easeOut});
  }

  return <dialog ref={ref} onCancel={e=>{e.preventDefault();dismiss();}}
    onClick={e=>{if(e.target===ref.current) dismiss();}} aria-labelledby="panel-title">
    <div className="sheet-heading" onPointerDown={begin} onPointerMove={move}
      onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
      <h2 id="panel-title">{title}</h2>
      <button onClick={dismiss} aria-label="关闭"><X size={21}/></button>
    </div>
    <div className="sheet-body">
      {panel.place && <Details id={panel.place} date={panel.date}/>}
      {panel.swap && <SwapPicker {...panel.swap}/>}
      {scenario && <><p>{scenario.detail}</p><div className="action-links"><Links data={scenario}/></div></>}
      {panel.backup==='return' && <Returns/>}
    </div>
  </dialog>;
}

export function Sheet() {
  const { panel } = useTrip();
  return panel && <Panel panel={panel}/>;
}
