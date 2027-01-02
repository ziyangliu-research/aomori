import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { returnOptions, scenarios, sources, days } from './itinerary.js';
import { External, mapsDirection, photo, telephone } from './shared.jsx';

const storageKey = 'aomori-trip-v12';

function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}

function writeSaved(section, key, value) {
  try {
    const saved = readSaved();
    saved[section] = { ...saved[section], [key]: value };
    localStorage.setItem(storageKey, JSON.stringify(saved));
  } catch {
    // Keep the current form state available when browser storage is disabled.
  }
}

export function Note({ id, label = '旅行备注' }) {
  const [value, setValue] = useState(() => readSaved().notes?.[id] ?? '');
  return <label className="note-control"><span>{label}</span>
    <textarea name={id} autoComplete="off" value={value} rows={4} placeholder="写下想记住的地点或安排…" onChange={(event) => {
      setValue(event.target.value);
      writeSaved('notes', id, event.target.value);
    }} />
  </label>;
}

function PageIntro({ title, lead }) {
  return <div className="practical-intro">
    <h1>{title}</h1>{lead && <p className="page-lead">{lead}</p>}
  </div>;
}

function CallLink({ number }) {
  return <a className="external call-link" href={telephone(number)}><Phone size={16} aria-hidden="true" />{number}</a>;
}

export function Backup() {
  return <div className="frame subpage">
    <PageIntro title="交通备选" lead="优先使用 JR Pass，必要时打车，不用提前预约。" />
    <div className="practical-grid backup-grid">
      <section>
        <h2>1/2 去新青森</h2>
        <Returns/>
      </section>
      <section>
        <h2>巴士、缆车与列车</h2>
        {scenarios.map(({ day, title, detail, url, phone }) => <details className="plain-details scenario" key={title}>
          <summary><span><small>{days[day].date}</small>{title}</span><ChevronDown size={17} aria-hidden="true" /></summary>
          <div><p>{detail}</p><div className="action-links">{url && <External href={url}>官方信息</External>}{phone && <CallLink number={phone} />}</div></div>
        </details>)}
      </section>
    </div>
  </div>;
}

export function Sources() {
  return <div className="frame subpage">
    <PageIntro title="官方信息" />
    <div className="source-grid">
      {sources.map(({ name, url, detail }) => <article key={url}>
        <h2><External href={url}>{name}</External></h2><p>{detail}</p>
      </article>)}
    </div>
  </div>;
}

const photoCredits = [
  ['harbor', '青森海滨和纸灯饰', 49], ['river', '奥入濑溪流冰瀑', 8705],
  ['mountain', '八甲田缆车与树冰', 30], ['blossoms', '弘前冬季樱花点灯', 8008], ['apple-land', 'Apple Land 苹果浴', 2089], ['torii','高山稻荷神社的千本鸟居',8744],
  ['nebuta','睡魔之家',7344], ['ship','八甲田丸',89], ['castle','弘前城','https://commons.wikimedia.org/wiki/File:Hirosaki-castle-winter.JPG','Saalhaj','公有领域'], ['rail','暖炉列车车内',1039], ['factory','A-FACTORY',8651],
];

export function Credits() {
  return <div className="frame subpage">
    <PageIntro title="摄影来源" lead="摄影来自青森县官方旅游图库与 Wikimedia Commons。" />
    <div className="credits-grid">
      {photoCredits.map(([id, name, source, artist, license, licenseUrl]) => <figure key={id}>
        <img width="360" height="230" src={photo(id)} alt={name} loading="lazy" /><figcaption>
          <External href={typeof source === 'number' ? 'https://aomori-tourism.com/photos/detail_' + source + '.html' : source}>{name}</External>
          {artist && <p>{artist} · {licenseUrl ? <External href={licenseUrl}>{license}</External> : license} · 裁切与尺寸调整</p>}
        </figcaption>
      </figure>)}
    </div>
  </div>;
}

export function Returns() {
  return <>
        {returnOptions.map((option) => <article className="return-option" key={option.title}>
          <div><h3>{option.title}</h3>{option.arrival && <strong>{option.arrival}<small>抵达新青森</small></strong>}</div>
          <ul>{option.legs.map((leg) => <li key={leg}>{leg}</li>)}</ul><p>{option.detail}</p>
          {option.url && <External href={option.url}>线路官网</External>}
          {option.to && <External href={mapsDirection(option.to, option.from)}>Google Maps 路线</External>}
        </article>)}
  </>;
}
