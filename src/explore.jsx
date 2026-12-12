import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Phone, X } from 'lucide-react';
import { PositionControl, useTrip } from './context.jsx';
import { locations } from './locations.js';
import { days, scenarios } from './itinerary.js';
import { nearby, schedules, stopForPlace, timeBudget, timeLabel } from './trip.js';
import { External, mapSearch, mapsDirection, NavigateLink, photo, telephone } from './shared.jsx';
import { Returns } from './practical.jsx';
import TripMap from './trip-map.jsx';

function Results({ origin, budget, when, exclude, limit, onChoose }) {
  const results = nearby(origin,budget,when,exclude).slice(0,limit);
  return <div className="results">
    {results.map(({id,meters,walk,total})=>{
      const item = locations[id];
      return <article key={id}>
        {item.image && <img src={photo(item.image)} alt=""/>}
        <div>
          <button className="result-title" onClick={()=>onChoose(id)}>{item.name}<ChevronRight size={17}/></button>
          <p>{item.text}</p>
          {item.hours && <small>{item.hours}</small>}
          <div className="row">
            <span>{meters<35?'同一地点':meters+' m · 步行约 '+walk+' 分'}　往返预留 {total} 分</span>
            <NavigateLink query={item.query}>导航</NavigateLink>
          </div>
        </div>
      </article>;
    })}
    {!results.length && <p className="empty">{budget<=20?'时间较短，留在乘车点附近。':'附近暂无符合时间的地点。'}</p>}
  </div>;
}

export function Explore({ context, onChoose }) {
  const { area, active, manualArea, gps, open, now } = useTrip();
  const [choice, setChoice] = useState('');
  const event = context && schedules[context.day][context.index];
  const local = context ? context.near : area;
  const origin = !context && !manualArea && gps ? gps : locations[local];
  const live = active && (!context || context.day===active.day && context.index===active.index);
  const when = live ? now : event?.start;
  const plan = event?.leisure ?? (event?.endTime ? (event.endTime-event.start)/60000 : Infinity);
  const available = live ? timeBudget(active,origin) : plan;
  const selected = Number(choice)<available ? choice : '';
  const budget = Math.min(available,Number(selected||Infinity));
  const name = locations[local].name;
  const search = origin===gps ? '飲食店 @'+gps.lat+','+gps.lng : locations[local].query+' 周辺 グルメ';
  return <>
    {!context && <div className="heading"><h1>附近探索</h1><PositionControl/></div>}
    <div className="explore-controls">
      <div>
        {when && <strong>{timeLabel(when)} · </strong>}
        {Number.isFinite(available)?'可用 '+available+' 分钟':origin===gps?'当前位置':name}
        {live && active.departure && <p>{active.remaining<0?'已过发车时间':'下一班'}　{timeLabel(active.departure)} {active.transport.title}</p>}
      </div>
      <select aria-label="可用时间" value={selected} onChange={e=>setChoice(e.target.value)}>
        <option value="">{Number.isFinite(available)?'按计划':'不限时间'}</option>
        {[20,40,60,90,120].filter(v=>v<available).map(v=><option key={v} value={v}>{v} 分钟</option>)}
      </select>
    </div>
    <p className="hint">直线距离 · 预留时间含往返步行、停留和 10 分钟余量</p>
    <Results origin={origin} when={when} budget={budget} onChoose={onChoose || (place=>open({place}))}/>
    {local==='nakasato' && <p className="hint">中泊的ピュア餐厅 12/31–1/3 休业。<External href="https://aomori-tourism.com/spot/detail_9049.html">营业日</External></p>}
    <External href={mapSearch(search)}>在 Google Maps 查看附近餐饮与营业时间</External>
  </>;
}

function Links({ data }) {
  return <>
    {data.url && <External href={data.url}>官方信息</External>}
    {data.phone && <a href={telephone(data.phone)} className="text-link"><Phone size={15}/>{data.phone}</a>}
  </>;
}

function Details({ id, onChoose }) {
  const { active, now, open } = useTrip();
  const place = locations[id];
  const directions = mapsDirection(place.query);
  const matches = days.flatMap((day,i)=>{
    const index = stopForPlace(i,id);
    return index<0 ? [] : [{day,i,index}];
  });
  return <>
    {place.image && <img className="detail-photo" src={photo(place.image)} alt={place.name}/>}
    {place.query!==place.name && <small lang="ja">{place.query}</small>}
    <p>{place.text}</p>
    {place.hours && <p className="hours">{place.hours}</p>}
    <div className="action-links">
      <NavigateLink query={place.query}>导航</NavigateLink>
      <External href={directions+'&travelmode=walking'}>步行</External>
      <External href={directions+'&travelmode=driving'}>驾车</External>
      <Links data={place}/>
    </div>
    <TripMap single={id} key={id}/>
    <div className="related">
      {matches.map(({day,i,index})=><a key={i} className="text-link" href={'#day-'+(i+1)+'-'+index} onClick={()=>open(null)}>
        {day.date} {day.title}<ArrowRight size={14}/>
      </a>)}
    </div>
    <h3>附近</h3>
    <Results origin={place} budget={active ? timeBudget(active,place) : Infinity} when={active?now:null} exclude={id} limit={3} onChoose={onChoose}/>
    <External href={mapSearch(place.query+' 周辺 グルメ')}>查找周边餐饮</External>
  </>;
}

function Panel({ initial }) {
  const { open } = useTrip();
  const [history,setHistory] = useState([initial]);
  const panel = history.at(-1);
  const ref = useRef();
  const choose = place => setHistory([...history,{place}]);
  const scenario = scenarios.find(s=>s.id===panel.backup);
  const title = panel.place ? locations[panel.place].name : panel.near ? locations[panel.near].name+'附近' : scenario?.title || '五所川原 → 新青森';
  React.useLayoutEffect(()=>{
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow='hidden';
    return ()=>{dialog.close(); document.body.style.overflow='';};
  },[]);
  useEffect(()=>{ref.current.scrollTop=0;},[panel]);
  return <dialog ref={ref} onCancel={()=>open(null)} onClick={e=>{if(e.target===ref.current) open(null);}} aria-labelledby="panel-title">
    <div className="sheet-heading">
      {history.length>1 && <button aria-label="返回" onClick={()=>setHistory(history.slice(0,-1))}><ArrowLeft size={20}/></button>}
      <h2 id="panel-title">{title}</h2>
      <button onClick={()=>open(null)} aria-label="关闭"><X size={21}/></button>
    </div>
    <div className="sheet-body">
      {panel.place && <Details id={panel.place} onChoose={choose}/>}
      {panel.near && <Explore context={panel} onChoose={choose}/>}
      {scenario && <><p>{scenario.detail}</p><div className="action-links"><Links data={scenario}/></div></>}
      {panel.backup==='return' && <Returns/>}
    </div>
  </dialog>;
}

export function Sheet() {
  const { panel } = useTrip();
  return panel && <Panel initial={panel}/>;
}
