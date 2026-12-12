import React, { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { PositionControl, useTrip } from './context.jsx';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { foodAreas } from './restaurants.js';
import { diningList, distanceText, holidaySearch } from './dining.js';
import { External, mapSearch, NavigateLink } from './shared.jsx';

const sorts = {mixed:'综合推荐', distance:'距离最近', worth:'推荐程度'};
const areaDays = { hirosaki:3, castle:3, shichinohe:1, goshogawara:4, nakasato:4, shinAomori:4 };
const budgetText = item => '¥'+item.budget.map(n=>n.toLocaleString('en-US')).join('–');

export default function FoodPage({ day,stop }) {
  const { active, area, manualArea, gps, open, now } = useTrip();
  const event = days[day]?.events[stop];
  const context = event?.dining;
  const [selection, setSelection] = useState(context?.area || (foodAreas[manualArea] ? manualArea : ''));
  const [dateIndex, setDateIndex] = useState(context ? day : null);
  const [sort, setSort] = useState('mixed');
  const effectiveGPS = !selection && gps;
  const regional = selection || (effectiveGPS ? area : active?.anchor || 'aomori');
  const origin = effectiveGPS || locations[regional];
  // The dining date follows the civil day even during the New Year's countdown.
  const localDate = new Date(now + 9*3600000).toISOString().slice(0,10);
  const today = days.findIndex(d=>d.full===localDate);
  const index = dateIndex ?? (today>=0 ? today : areaDays[regional] ?? 0);
  const date = days[index];
  const meal = context && index===day && (effectiveGPS || selection===context.area) ? context.meal : null;
  const list = diningList({ origin, date:date.full, meal, sort });
  const regionName = foodAreas[regional] || locations[regional].name;
  function changeView(update, value) {
    update(value);
    window.scrollTo({top:0,behavior:'instant'});
  }
  return <div className="frame food-page">
    {context && <a className="back-meal text-link" href={'#day-'+(day+1)+'-'+stop}>
      <ArrowLeft size={15}/>{days[day].date}　{event.title}
    </a>}
    <div className="heading">
      <h1>美食</h1>
      <PositionControl options={foodAreas} selection={selection} onSelect={setSelection}
        autoLabel={effectiveGPS ? '当前位置' : regionName}/>
    </div>
    <div className="food-tools">
      <select aria-label="用餐日期" value={index} onChange={e=>changeView(setDateIndex,Number(e.target.value))}>
        {days.map((d,i)=><option key={d.full} value={i}>{d.date} {i===2?'跨年':i===3?'元日':d.week}</option>)}
      </select>
      <div className="sorts" role="group" aria-label="餐厅排序">
        {Object.entries(sorts).map(([key,label])=><button key={key} aria-pressed={key===sort} onClick={()=>changeView(setSort,key)}>{label}</button>)}
      </div>
    </div>
    <p className="food-key">直线距离 · 预估人均 · 年末年始可能调整常规时段</p>
    {regional==='nakasato' && date.full==='2027-01-02' && <p className="local-note">ピュア餐厅正月休业。站内先买暖炉列车票，午餐按计划自备。</p>}
    <div className="restaurant-list">
      {list.map(({id,item,meters,info},i)=><React.Fragment key={id}>
        {sort==='mixed' && meters>5000 && list[i-1]?.meters<=5000 && <h2 className="other-areas">其他地区</h2>}
        <article data-restaurant={id}>
        <div className="restaurant-main">
          <button className="restaurant-open" onClick={()=>open({place:id,date:date.full})}>
            <span lang="ja">{item.name}</span><ChevronRight size={16}/>
          </button>
          <p>{item.signature}</p>
          <div className="food-meta">
            <span>{foodAreas[item.area]} · {distanceText(meters)}</span>
            <span>{budgetText(item)}</span>
            <span className={info.closed || info.regularOff ? 'rest-day' : ''}>
              {info.unknown || item.archive && !info.closed && !info.source
                ? <External className="check-hours" href={holidaySearch(item,date.full)}>{info.unknown ? '查假期营业' : info.label}</External>
                : info.label}
            </span>
          </div>
        </div>
        <NavigateLink query={item.query}>导航</NavigateLink>
      </article>
      </React.Fragment>)}
    </div>
    <External href={mapSearch(effectiveGPS ? '飲食店 @'+gps.lat+','+gps.lng : locations[regional].query+' グルメ')}>在 Google Maps 查找更多餐厅</External>
  </div>;
}
