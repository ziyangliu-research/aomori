import React, { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, ClipboardList, Clock3, MapPinned, Moon, Route, TrainFront } from 'lucide-react';
import { days, guides, stays } from './itinerary.js';
import { Brand, NavigateLink, SectionHead, photo } from './shared.jsx';
import DayPage from './day.jsx';
import { Backup, Credits, Prep, Sources } from './practical.jsx';
import './styles.css';

const TripMap = lazy(() => import('./trip-map.jsx'));
const pageNames = { overview: '青森冬行 · 雪国跨年', map: '路线地图', prep: '行前准备', backup: '交通备选', sources: '官方信息', credits: '摄影来源' };
const chapterImages = ['harbor', 'river', 'mountain', 'blossoms', 'torii'];
const chapterAlts = ['青森湾大桥前雪地上的发光和纸灯饰', '溪谷中被冰幕包围的瀑布', '驶过树冰群的八甲田缆车', '粉色灯光照亮积雪的弘前公园外濠', '从高处俯瞰雪中的高山稻荷神社千本鸟居'];
const chapterPlaces = ['青森港', '奥入濑溪流', '八甲田山', '弘前公园', '高山稻荷神社'];

function useRoute() {
  const read = () => location.hash.slice(1);
  const [hash, setHash] = useState(read);
  useEffect(() => {
    const update = () => setHash(read());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  if (/^day-[1-5]$/.test(hash)) return { page: 'day', day: Number(hash.slice(-1)) - 1, hash };
  if (/^map-[1-5]$/.test(hash)) return { page: 'map', day: Number(hash.slice(-1)) - 1, hash };
  return { page: Object.hasOwn(pageNames, hash) ? hash : 'overview', day: null, hash };
}

function Header({ current }) {
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand />
      <nav aria-label="主导航">
        <a href="#overview" aria-current={current === 'overview' ? 'page' : undefined}>旅行总览</a>
        <a href="#day-1" aria-current={current === 'day' ? 'page' : undefined}>每日行程</a>
        <a href="#map" aria-current={current === 'map' ? 'page' : undefined}>路线地图</a>
      </nav>
      <a className="prep-nav" href="#prep" aria-current={current === 'prep' ? 'page' : undefined}>
        <ClipboardList size={16} aria-hidden="true" /><span>行前准备</span>
      </a>
    </div>
  </header>;
}

function countdown(now = new Date()) {
  const fields = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo', year: 'numeric', month: 'numeric', day: 'numeric',
  }).formatToParts(now);
  const item = (key) => Number(fields.find((field) => field.type === key).value);
  const midnight = Date.UTC(item('year'), item('month') - 1, item('day'));
  const daysToGo = (Date.UTC(2026, 11, 29) - midnight) / 86400000;
  if (daysToGo > 0) return ['距出发', daysToGo + ' 天'];
  if (daysToGo >= -4) return ['旅行进行中', 'Day ' + (1 - daysToGo)];
  return ['2026–27', '旅程结束'];
}

function Hero() {
  const [dateStatus, setDateStatus] = useState(countdown);
  useEffect(() => {
    const interval = setInterval(() => setDateStatus(countdown()), 60000);
    return () => clearInterval(interval);
  }, []);
  return <section className="hero" aria-labelledby="hero-title">
    <picture className="hero-visual">
      <source media="(max-width: 640px)" srcSet={photo('hero-small')} />
      <img src={photo('hero')} alt="八甲田山坡上的树冰群与远处的山脊" fetchPriority="high" />
    </picture>
    <div className="hero-inner frame">
      <div className="hero-copy">
        <div className="eyebrow hero-kicker"><span /> 日本东北 · 2026 / 27</div>
        <h1 id="hero-title">青森，<br />雪国跨年</h1>
        <p>从陆奥湾到津轻平原，在雪山、冰瀑与港湾汽笛之间迎接新年。</p>
        <div className="hero-actions">
          <a className="button button-red" href="#itinerary">探索五日行程 <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="button button-light" href="#map"><MapPinned size={17} aria-hidden="true" />路线地图</a>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-meta">
          <div><CalendarDays aria-hidden="true" /><span>旅行日期<strong>2026.12.29 – 2027.01.02</strong></span></div>
          <div><Moon aria-hidden="true" /><span>旅行时长<strong>5 天 4 晚 · 4 人</strong></span></div>
          <div><Clock3 aria-hidden="true" /><span>{dateStatus[0]}<strong>{dateStatus[1]}</strong></span></div>
        </div>
        <div className="hero-caption"><MapPinned size={14} aria-hidden="true" /> 八甲田山 · HAKKŌDA</div>
      </div>
    </div>
  </section>;
}

function Overview() {
  return <>
    <Hero />
    <section className="overview-itinerary frame" id="itinerary" aria-labelledby="chapters">
      <div className="section-head">
        <div><div className="eyebrow">THE ITINERARY</div><h2 id="chapters">五天雪国之旅</h2></div>
        <p>青森港出发，经奥入濑、八甲田与弘前，最后循五能线走进津轻。</p>
      </div>
      <div className="chapter-grid">
        {days.map((day, index) => <a href={'#day-' + (index + 1)} className="chapter" key={day.full}>
          <div className={'chapter-image image-' + chapterImages[index]}>
            <img src={photo(chapterImages[index])} alt={chapterAlts[index]} loading={index > 2 ? 'lazy' : 'eager'} decoding="async" />
            <span className="day-number">DAY 0{index + 1}</span>
          </div>
          <div className="chapter-copy">
            <div className="chapter-date"><time dateTime={day.full}>{day.date}</time><span>{day.week} · {chapterPlaces[index]}</span></div>
            <h3>{day.title}<ArrowUpRight size={21} strokeWidth={1.5} aria-hidden="true" /></h3>
            <p>{guides[index].title}</p>
          </div>
        </a>)}
      </div>
    </section>
    <section className="overview-route">
      <div className="frame overview-route-inner">
        <SectionHead label="THE ROUTE" title="从东京到陆奥湾">
          <a className="text-link" href="#map">打开交互地图 <ArrowRight size={17} aria-hidden="true" /></a>
        </SectionHead>
        <Suspense fallback={<div className="map-loading">载入路线地图…</div>}><TripMap compact /></Suspense>
      </div>
    </section>
    <section className="overview-stay frame">
      <SectionHead label="WHERE WE STAY" title="四晚住宿" />
      <div className="stay-grid">
        {stays.map((stay) => <article key={stay.name}>
          <p className="stay-dates">{stay.dates} <span>{stay.nights}</span></p>
          <h3>{stay.name}</h3>
          <p>{stay.address}</p>
          <NavigateLink query={stay.map} />
        </article>)}
      </div>
      <div className="overview-transport"><TrainFront size={23} aria-hidden="true" /><p>全国版 JR Pass 已购。JR 列车和八甲田 JR 巴士优先使用通票，弘南巴士、缆车、暖炉列车及出租车另付。</p>
        <a className="text-link" href="#backup">交通备选 <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  </>;
}

function Footer() {
  return <footer className="site-footer"><div className="frame footer-inner">
    <Brand />
    <div className="footer-links">
      <a href="#backup">交通备选</a><a href="#sources">官方信息</a><a href="#credits">摄影来源</a>
    </div>
    <p>12.29.2026 — 01.02.2027</p>
  </div></footer>;
}

function App() {
  const { page, day, hash } = useRoute();
  useEffect(() => {
    const title = page === 'day' ? days[day].title : pageNames[page];
    document.title = page === 'overview' ? title : title + ' · 青森冬行';
    if (hash === 'itinerary') {
      document.getElementById('itinerary')?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [page, day, hash]);
  return <>
    <Header current={page} />
    <main id="main-content" key={page}>
      {page === 'overview' && <Overview />}
      {page === 'day' && <DayPage dayIndex={day} image={chapterImages[day]} imageAlt={chapterAlts[day]} />}
      {page === 'map' && <div className="frame map-page subpage">
        <div className="eyebrow"><Route size={16} aria-hidden="true" /> WINTER ROUTE</div>
        <h1>路线地图</h1><p className="page-lead">切换日期查看当天的车站、景点和住宿，也可缩放到东京段。</p>
        <Suspense fallback={<div className="map-loading">载入路线地图…</div>}><TripMap key={day ?? 'all'} initialDay={day} /></Suspense>
      </div>}
      {page === 'prep' && <Prep />}
      {page === 'backup' && <Backup />}
      {page === 'sources' && <Sources />}
      {page === 'credits' && <Credits />}
    </main>
    <Footer />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch((error) => {
      console.warn('离线资源安装失败', error);
    });
  });
}
