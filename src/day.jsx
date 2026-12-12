import React from 'react';
import { ArrowUpRight, BedDouble, Camera, Check, ChevronRight, Map, Phone, TrainFront, Utensils } from 'lucide-react';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { External, mapsDirection, NavigateLink, telephone } from './shared.jsx';
import { Place, PositionControl, useTrip } from './context.jsx';
import { Note } from './practical.jsx';
import { progress, timeLabel } from './trip.js';
import TripMap from './trip-map.jsx';

const icons = { stay:BedDouble, transport:TrainFront, food:Utensils, visit:Camera };
const eventLink = (day,index) => '#day-'+(day+1)+'-'+index;

function BackupButton({ id }) {
  const { open } = useTrip();
  return id && <button className="text-link" onClick={()=>open({backup:id})}>备选</button>;
}

export function Now({ state }) {
  const { select, open } = useTrip();
  const { day, current, upcoming, manual, index, next, transport, remaining, departure, live } = state;
  const target = next || current;
  const destination = upcoming ? current.place : current.departure && current.end && !state.between ? current.end : target.place;
  const boarding = transport && transport.place!==destination && transport.place!==current.place;
  const backup = current.backup || transport?.backup;
  return <section className="now">
    <div className="row">
      <a href={'#day-'+(day+1)}>{live?'今天':days[day].date} · {days[day].title} <ChevronRight size={15}/></a>
      {manual && <button onClick={()=>select(day,null)}>{live?'跟随时间':'清除进度'}</button>}
    </div>
    <div className="current">
      <small>{manual?'当前选择':upcoming?'即将出发':state.between?'上一项计划':'此时计划'}</small>
      <a href={eventLink(day,index)}>{current.title}</a>
    </div>
    {!upcoming && next && next!==transport && <p>下一项　<a href={eventLink(day,next.index)}>{next.time.split(' – ')[0]} {next.title}</a></p>}
    {transport && <p className="vehicle"><TrainFront size={16}/>
      <a href={eventLink(day,transport.index)}>
        {next===transport?'下一班　':''}{transport.estimated?'计划 ':''}{departure ? timeLabel(departure) : transport.time} {transport===current && upcoming ? locations[transport.place].name : transport.title}
        {live && remaining!==null && <b> · {remaining<0?'已过 '+(-remaining):'还有 '+remaining} 分钟</b>}
      </a>
    </p>}
    <div className="action-links">
      <NavigateLink query={locations[destination].query}>去{locations[destination].name}</NavigateLink>
      {boarding && <Place id={transport.place}>乘车点 · {locations[transport.place].name}</Place>}
      <BackupButton id={backup}/>
      {transport?.backup && backup!==transport.backup && <button className="text-link" onClick={()=>open({backup:transport.backup})}>乘车备选</button>}
    </div>
    {live && <PositionControl/>}
  </section>;
}

function Timing({ time }) {
  const [start, finish] = time.split(' – ');
  return <div className={/^[^0-9]/.test(start)?'timing relative':'timing'}>
    {start.split(' / ').map(value => {
      const [label, qualifier] = value.split(' ');
      return <strong key={value}>{label}{qualifier && <small>{qualifier}</small>}</strong>;
    })}
    {finish && <small>{finish}</small>}
  </div>;
}

function Line({ event, day, marked, focus }) {
  const { select, open } = useTrip();
  const { index, time, title, place, end, kind, summary, departure, backup, price, phone, explore, status, alternative } = event;
  const Icon = icons[kind];
  const destination = departure || kind==='visit' ? place : end || place;
  const url = event.url || (!phone && (departure || kind==='visit' || kind==='stay') && locations[place].url);
  const endpoints = kind==='transport' && end;
  const route = endpoints && <><Place id={place}/>{event.via?.map(id=><React.Fragment key={id}> → <Place id={id}/></React.Fragment>)} → <Place id={end}/></>;
  const named = !title.includes('→');
  const taxi = title.startsWith("出租车");
  return <article id={eventLink(day,index).slice(1)} className={'line'+(marked?' marked':'')+(focus?' focused':'')}>
    <Timing time={time}/>
    <div className="symbol"><Icon size={16}/></div>
    <div className="entry">
      <div className="line-title">{endpoints ? (named ? title : route) : <Place id={end||place}>{title}</Place>}</div>
      {endpoints && named && <div className="endpoints">{route}</div>}
      <p>{summary}{status?.includes('pass') && <span className="pass">JR Pass</span>}{price && <span className="price">{price}</span>}</p>
      <div className="action-links">
        <NavigateLink query={locations[destination].query}>{departure?'去乘车点':kind==='visit' && end?'去集合点':'导航'}</NavigateLink>
        {taxi && <External href={mapsDirection(locations[end].query,locations[place].query)+'&travelmode=driving'}>路线</External>}
        {url && <External href={url}>{url.includes('timetable')?'时刻表':'官网'}</External>}
        {phone && <a href={telephone(phone)} className="text-link" aria-label={'电话 '+phone}><Phone size={15}/>电话</a>}
        {backup && <BackupButton id={backup}/>}
        {alternative && <Place id={alternative}>备选神社</Place>}
        {explore && <button className="text-link" onClick={()=>open({near:explore,day,index})}>附近{kind==='food'?'美食':'探索'}</button>}
        <button className="mark" aria-pressed={marked} onClick={()=>select(day,marked?null:index)}>{marked && <Check size={14}/>}{marked?'当前':'设为当前'}</button>
      </div>
    </div>
  </article>;
}

export default function DayPage({ day, focus }) {
  const { now, today, choices } = useTrip();
  const state = progress(day,now,choices[day]);
  const d = days[day];
  return <div className="frame daily">
    <div className="day-tabs">{days.map((item,i)=><a key={i} href={'#day-'+(i+1)} aria-current={i===day?'page':undefined}>
      <small>{today===i?'今天':'Day '+(i+1)}</small>{item.date}
    </a>)}</div>
    <div className="spread">
      <section>
        <div className="heading"><h1>{d.title} <small>{d.week}</small></h1>
          <External className="weather" href="https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=020000">天气</External>
          <a href={'#map-'+(day+1)} className="text-link"><Map size={16}/>当日地图</a></div>
        {(state.live || state.manual) && <Now state={state}/>}
        {d.events.map((event,index)=><Line key={index} day={day} event={{...event,index}} marked={choices[day]===index} focus={focus===index}/>)}
        <Note id={'day'+day} label="当天备注"/>
        {day<4 && <a className="text-link following" href={'#day-'+(day+2)}>{days[day+1].date}　{days[day+1].title} <ArrowUpRight size={17}/></a>}
      </section>
      <aside className="rail day-map"><TripMap compact initialDay={day}/></aside>
    </div>
  </div>;
}
