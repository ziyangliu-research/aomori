import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BedDouble, ChevronDown, MapPinned, TrainFront, Utensils, Camera } from 'lucide-react';
import { days, eventExtras, guides, scenarios } from './itinerary.js';
import { External, NavigateLink, mapsDirection, photo } from './shared.jsx';
import { Note } from './practical.jsx';

const eventKinds = {
  transport: ['交通', TrainFront],
  visit: ['游览', Camera],
  stay: ['住宿', BedDouble],
  food: ['餐饮 / 休息', Utensils],
};
const railTimetable = 'https://timetables.jreast.co.jp/';

function Event({ event, dayIndex, index }) {
  const { time, title, summary, kind, status = [], detail, from, to } = event;
  const { url = event.url, price = event.price } = eventExtras[dayIndex + '-' + index] ?? {};
  const [label, Icon] = eventKinds[kind];
  const emphasis = status.includes('fixed');
  return <details className={'timeline-event' + (emphasis ? ' timeline-fixed' : '')}>
    <summary>
      <span className="event-time">{time}</span>
      <span className={'event-icon event-' + kind} aria-label={label}><Icon size={16} strokeWidth={1.7} aria-hidden="true" /></span>
      <span className="event-info"><strong>{title}</strong><span>{summary}{price && <span className="event-price"> · {price}</span>}</span></span>
      <ChevronDown className="disclosure-icon" size={17} aria-hidden="true" />
    </summary>
    <div className="event-detail">
      <p>{detail}</p>
      {(status.includes('pass') || status.includes('book')) &&
        <p className="event-booking">{[status.includes('pass') && 'JR Pass', status.includes('book') && '已预约'].filter(Boolean).join(' · ')}</p>}
      <div className="action-links">
        {from && !to && <NavigateLink query={from} />}
        {from && to && <>
          <NavigateLink query={from}>出发地</NavigateLink>
          <NavigateLink query={to}>到达地</NavigateLink>
          <External href={mapsDirection(to, from)}>两地路线</External>
        </>}
        {url && <External href={url}>{kind === 'transport' ? '线路官网' : '景点 / 活动信息'}</External>}
        {!url && kind === 'transport' && status.includes('pass') && <External href={railTimetable}>JR 时刻表</External>}
      </div>
    </div>
  </details>;
}

function DayTabs({ active }) {
  return <nav className="day-tabs" aria-label="切换每日行程">
    <div className="frame day-tab-inner">
      {days.map((d, i) => <a href={'#day-' + (i + 1)} key={d.full} aria-current={active === i ? 'page' : undefined}>
        <span>DAY 0{i + 1}</span><strong>{d.date}</strong><span className="day-tab-title">{d.title}</span>
      </a>)}
    </div>
  </nav>;
}

function Timeline({ day, dayIndex }) {
  const [filter, setFilter] = useState('all');
  const visible = day.events.map((event, index) => ({ event, index })).filter(({ event }) => filter === 'all' || event.kind === filter);
  return <section className="timeline-block" aria-labelledby="timeline-heading">
    <div className="timeline-heading"><h2 id="timeline-heading">当天时间轴</h2><span>日本时间</span></div>
    <div className="filter-bar" aria-label="筛选行程">
      {Object.entries({ all: ['全部'], ...eventKinds }).map(([id, [label]]) =>
        <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
    </div>
    <div className="timeline">
      {visible.map(({ event, index }) => <Event key={index} event={event} index={index} dayIndex={dayIndex} />)}
    </div>
  </section>;
}

const highlights = {
  2: { time: '23:50 → 00:30', title: '八甲田丸跨年', aside: '青森港 · 跨至元日', link: 'https://www.city.aomori.aomori.jp/bunka_sports_kankou/bunka_geijutsu/events/1009345.html' },
  4: { time: '19:32 → 22:52', title: 'はやぶさ98号', aside: '新青森 → 东京', link: railTimetable },
};

export default function DayPage({ dayIndex, image, imageAlt }) {
  const day = days[dayIndex];
  const guide = guides[dayIndex];
  const featured = highlights[dayIndex];
  const hasBackup = scenarios.some((scenario) => scenario.day === dayIndex);
  const previous = days[dayIndex - 1];
  const next = days[dayIndex + 1];
  return <div className={'day-page day-theme-' + dayIndex}>
    <DayTabs active={dayIndex} />
    <div className="frame day-intro" key={day.full}>
      <div className="day-intro-copy">
        <div className="eyebrow">DAY 0{dayIndex + 1} / {day.date} · {day.week}</div>
        <h1>{day.title}</h1>
        <p>{guide.lead}</p>
        <a className="text-link" href={'#map-' + (dayIndex + 1)}><MapPinned size={17} aria-hidden="true" /> 查看当天路线 <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
      <figure className={'day-intro-image image-' + image}><img src={photo(image)} alt={imageAlt} /><figcaption>{guide.place}</figcaption></figure>
    </div>
    <div className="frame day-route-strip" aria-label="行程路线">
      {day.route.map((stop, i) => <React.Fragment key={i}>{i > 0 && <ArrowRight size={14} aria-hidden="true" />}<span>{stop}</span></React.Fragment>)}
    </div>
    {featured && <div className="frame"><div className="featured-time">
      <strong>{featured.time}</strong><span>{featured.title}<small>{featured.aside}</small></span>
      <External href={featured.link}>{dayIndex === 2 ? '活动公告' : 'JR 时刻表'}</External>
    </div></div>}
    <div className="frame day-content">
      <Timeline key={day.full} day={day} dayIndex={dayIndex} />
      <aside className="day-aside">
        <article className="day-guide">
          <img src={photo(guide.feature.image)} alt={guide.feature.imageAlt} loading="lazy" decoding="async" />
          <h2>{guide.feature.title}</h2>
          <p>{guide.feature.text}</p>
          <External href={guide.feature.url}>进一步了解</External>
        </article>
        <section className="day-optional">
          <h2>{['沿途选购', '出发前', '山顶摄影', '顺路可看', '鸟居摄影'][dayIndex]}</h2>
          <p>{guide.suggestion}</p>
        </section>
        <section className="day-stay">
          <BedDouble size={20} aria-hidden="true" /><div><h2>{dayIndex === 4 ? '抵达' : '当晚住宿'}</h2><p>{day.hotel}</p>
          <NavigateLink query={day.hotelMap} /></div>
        </section>
        <details className="plain-details">
          <summary>地点导航 <ChevronDown size={16} aria-hidden="true" /></summary>
          <div className="point-links">
            {day.places.map(([name, query]) => <NavigateLink query={query} key={query}>{name}</NavigateLink>)}
          </div>
        </details>
        {hasBackup && <a className="text-link day-backup" href="#backup">查看交通与天气备选 <ArrowRight size={17} aria-hidden="true" /></a>}
        <Note id={'day' + dayIndex} label="当天备注" />
      </aside>
    </div>
    <nav className="frame day-pagination" aria-label="相邻行程">
      <a href={previous ? '#day-' + dayIndex : '#overview'}><ArrowLeft size={18} aria-hidden="true" /><span>{previous ? previous.date + ' · ' + previous.title : '旅行总览'}</span></a>
      <a href={next ? '#day-' + (dayIndex + 2) : '#backup'}><span>{next ? next.date + ' · ' + next.title : '交通备选'}</span><ArrowRight size={18} aria-hidden="true" /></a>
    </nav>
  </div>;
}
