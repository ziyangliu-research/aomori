import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Copy, Phone } from 'lucide-react';
import { appleLand, returnOptions, scenarios, sources, tasks, taxiScript, days } from './itinerary.js';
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

export function Prep() {
  const [checklist, setChecklist] = useState(() => readSaved().tasks ?? {});
  const [copyStatus, setCopyStatus] = useState('');
  function check(id, done) {
    setChecklist((current) => ({ ...current, [id]: done }));
    writeSaved('tasks', id, done);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(taxiScript);
      setCopyStatus('已复制');
    } catch {
      setCopyStatus('请长按话术手动复制');
    }
  }
  return <div className="frame subpage">
    <PageIntro title="行前准备" />
    <div className="practical-grid">
      <section aria-labelledby="check-title">
        <h2 id="check-title">待办与复核 <small>{tasks.filter(task=>checklist[task.id]).length} / {tasks.length}</small></h2>
        <progress className="done" aria-label="已完成待办" max={tasks.length} value={tasks.filter(task=>checklist[task.id]).length}/>
        <ul className="checklist">
          {tasks.map((task) => <li key={task.id}>
            <label><input name={task.id} type="checkbox" checked={Boolean(checklist[task.id])} onChange={(e) => check(task.id, e.target.checked)} />
              <span><strong>{task.title}</strong><small>{task.detail}</small></span>
            </label>
          </li>)}
        </ul>
        <Note id="overview" label="全程备注" />
      </section>
      <aside className="prep-aside">
        <section>
          <h2>1 月 2 日 · 出租车预约</h2>
          <p>つがる交通 · 两段均为 4 人</p>
          <CallLink number="0173-56-2261" />
          <dl className="taxi-legs"><dt>10:31</dt><dd>高山神社入口 → 高山稻荷神社</dd><dt>12:25</dt><dd>高山稻荷神社 → 津轻中里站</dd></dl>
          <details className="plain-details"><summary>日语预约话术<ChevronDown size={17} aria-hidden="true"/></summary>
            <pre lang="ja" className="taxi-script">{taxiScript}</pre>
            <button type="button" className="text-link" onClick={copy}><Copy size={15} aria-hidden="true" />复制</button>
          </details>
          <span className="copy-feedback" role="status">{copyStatus}</span>
        </section>
        <section>
          <h2>弘南巴士 · 正月班次</h2>
          <p>重点核实 1 月 2 日五所川原駅前 09:45 发车、10:31 到高山神社入口的班次。可查年末年始公告或拨打五所川原营业所。</p>
          <div className="action-links"><CallLink number="0173-35-3212" /><External href="https://www.konanbus.com/">弘南巴士官网</External></div>
        </section>
        <section>
          <h2>1 月 1 日 · Apple Land</h2>
          <p>日归 10:30–14:30，最晚 14:00 入场。官网休馆日不含元日。使用弘南线到平贺站可步行前往。</p>
          <div className="action-links"><CallLink number={appleLand.phone} /><External href={appleLand.website}>酒店官网</External><External href={appleLand.tourism}>青森县旅游资料</External></div>
        </section>
        <section>
          <h2>行程复核</h2>
          <ul className="check-notes">
            <li>1/1 按元日时刻核对弘南线往返平贺及抵达藤崎的 JR 班次，争取在 15:00 前到白鸟观赏广场。</li>
            <li>五所川原站的投币柜容量、元日及年末餐厅营业、12/31 深夜初诣开放情况。</li>
            <li>1/2 五所川原两次衔接为 19 分钟和 12 分钟。出发前复核当日班次与行李安排。</li>
          </ul>
          <a className="text-link" href="#sources">官方信息 <ArrowRight size={16} aria-hidden="true" /></a>
        </section>
      </aside>
    </div>
  </div>;
}

export function Backup() {
  return <div className="frame subpage">
    <PageIntro title="交通备选" lead="优先使用 JR Pass，必要时以出租车接驳。1 月 2 日新青森固定 19:32 发车。" />
    <div className="practical-grid backup-grid">
      <section>
        <h2>五所川原 → 新青森</h2>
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
