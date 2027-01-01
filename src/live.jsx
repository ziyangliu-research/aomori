import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarPlus, Clock3, Locate, Mic, Navigation, Replace, Share2, SkipForward, Snowflake, Undo2, Volume2, X } from 'lucide-react';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { mapsDirection } from './shared.jsx';
import { useTrip } from './context.jsx';
import { distance, timeLabel, tripDay } from './trip.js';
import { lastDay, swans, reminders, googleCalendar } from './reminders.js';
import { activeStops, switchRoute, decodePlan, describePlan, encodePlan, leaveAdvice } from './plan.js';
import { replaceable, standing, suggest } from './ideas.js';
import { Recognition, speak, understand } from './voice.js';

const minute = 60000;
const target = e => e.spot || locations[e.place];
const span = ms => {
  const m = Math.max(0, Math.ceil(ms / minute));
  if (m >= 1440) return Math.floor(m / 1440) + ' 天 ' + Math.floor(m % 1440 / 60) + ' 小时';
  return m >= 60 ? Math.floor(m / 60) + ' 小时' + (m % 60 ? ' ' + m % 60 + ' 分' : '') : m + ' 分钟';
};
// Tentative rides vanish when their stop is skipped today.
const off = (r, lists) => r.tentative && (lists[r.day][r.index].skipped || lists[r.day][r.index].dropped);
const nextReminder = (now, lists) => reminders.find(r => r.start > now && !off(r, lists));

// JR East warned of cancellations for January 1 and 2.
const storm = { from: Date.parse('2026-12-31T12:00:00+09:00'), until: Date.parse('2027-01-02T19:32:00+09:00'), url: 'https://traininfo.jreast.co.jp/train_info/tohoku.aspx' };

function useSeconds() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => { if (!document.hidden) setNow(Date.now()); }, 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function GoPage() {
  const now = useSeconds();
  const { active, lists, gps, locate, geo, change, undo, canUndo, select, open } = useTrip();
  const [answer, setAnswer] = useState('');
  const [heading, setHeading] = useState(null);
  const [listening, setListening] = useState(false);
  // A plan change waiting for a tap: { type:'skip', stop } | { type:'move', stop } | { type:'late', min }
  // | { type:'visit', row, stop } | { type:'undo' }
  const [ask, setAsk] = useState(null);
  const session = useRef(null);
  useEffect(() => () => session.current?.abort(), []);
  useEffect(() => {
    if (!ask) return undefined;
    const timer = setTimeout(() => { setAsk(null); setAnswer('没有点确认，计划没变。'); }, 15000);
    return () => clearTimeout(timer);
  }, [ask]);
  useEffect(() => {
    if (!answer || listening) return undefined;
    const timer = setTimeout(() => setAnswer(''), 20000);
    return () => clearTimeout(timer);
  }, [answer, listening]);
  const ride = nextReminder(now, lists);
  const sameDay = ride && ride.day === tripDay(now);
  // Without a position, the plan says where the group should be.
  const advice = ride && leaveAdvice(ride, gps || (active && sameDay ? standing(active, null, now)?.origin : null));
  const near = ride && ride.start - now < 12 * 60 * minute;
  const slack = ride && advice.at - now;
  const mood = !ride || slack > 20 * minute ? 'calm' : slack > 0 ? 'soon' : 'rush';
  const current = active?.current;
  // Before the first departure of the day nothing is under way yet.
  const waiting = active && active.next?.index === active.index;
  const arrived = active && gps && lists[active.day].find(e => !e.skipped && !e.dropped && e.index !== active.index && e.kind !== 'transport' && !e.spot
    && distance(gps, locations[e.place]) < 250 && distance(gps, target(current)) > 400);

  const rideText = () => ride
    ? (sameDay ? '下一个要赶的是 ' : days[ride.day].date.replace('/', '月') + '日，') + timeLabel(ride.start) + ' ' + ride.title
      + '。还有 ' + span(ride.start - now) + '，' + (slack > 0 ? '最好 ' + timeLabel(advice.at) + ' 前动身。' : '现在就该动身了。')
    : '全部赶车都结束了。';
  const nowText = () => active
    ? (waiting ? '' : (active.between ? '上一项是 ' : '现在是 ') + current.title + '。') + (active.next ? '接下来是 ' + active.next.title + '。' : '') + rideText()
    : rideText();
  const say = (text, link = null) => { setAsk(null); setAnswer(text); setHeading(link); speak(text); };

  function late(min) {
    if (!active) return say('旅行当天才能调整。');
    const { after } = change(active.day, c => ({ ...c, late: [...c.late, { from: active.index, min }].slice(-12) }));
    const item = after.find(e => e.index === active.index);
    const missed = after.find(e => e.risk && e.index > active.index);
    const gone = after.filter(e => e.dropped && e.index > active.index);
    say(missed ? '可能赶不上 ' + missed.time.split(' – ')[0] + ' 的 ' + missed.title + '，看一下备选。'
      : item.clipped ? '最多只能待到 ' + timeLabel(item.endTime) + '，再晚就赶不上下一趟了。'
        : '好，往后推 ' + min + ' 分钟。' + (gone.length ? gone.map(e => e.title).join('、') + ' 放不下了，已经略过。' : '赶车时间不变。'));
  }
  function propose(request, heard) {
    if (request.type === 'undo' ? !canUndo : !active) return say(request.type === 'undo' ? '没有可以撤销的改动。' : '旅行当天才能调整。');
    if (request.type === 'skip') {
      const stop = active.between || current.fixed ? active.next : current;
      if (!stop || stop.fixed) return say((stop ? stop.title : '这一项') + ' 是固定的，不能跳过。');
      request = { ...request, stop };
    }
    if (request.type === 'visit') {
      const stop = replaceable(active);
      const name = locations[request.row.place].name;
      request = { ...request, stop, note: (stop ? '代替「' + stop.title + '」，' : '计划不变，') + '可以待到 ' + timeLabel(request.row.until) + '，赶车时间不动。' };
      setAnswer('');
      return setAsk({ ...request, question: '去 ' + name + '？' });
    }
    const question = { skip: () => '跳过 ' + request.stop.title + '？', move: () => '切到 ' + request.stop.title + '？', late: () => '往后推 ' + request.min + ' 分钟？', undo: () => '撤销上一次改动？' }[request.type]();
    setAnswer('');
    setAsk({ ...request, heard, question });
    speak(question);
  }
  const accept = () => ({ skip: () => skip(ask.stop), move: () => moveTo(ask.stop), late: () => late(ask.min), visit: () => visit(ask), undo: revert })[ask.type]();
  const revert = () => say(undo() ? '已经改回去了。' : '没有可以撤销的改动。');
  function visit({ row, stop }) {
    const spot = locations[row.place];
    if (!stop) { setAsk(null); location.assign(mapsDirection(spot.query)); return; }
    change(active.day, c => ({ ...c, swap: { ...c.swap, [stop.index]: { place: row.place } } }));
    select(active.day, stop.index);
    say('好，去 ' + spot.name + '。', mapsDirection(spot.query));
  }
  function skip(stop) {
    change(active.day, c => ({ ...c, skip: [...new Set([...c.skip, stop.index])] }));
    if (stop.index === active.index) select(active.day, null);
    say('跳过了 ' + stop.title + '。');
  }
  function done(heard) {
    if (!active) return say(rideText());
    if (waiting && !active.manual) return say(current.title + ' 还没开始。' + rideText());
    const next = waiting ? activeStops(lists[active.day]).find(e => e.index > active.index) : active.next;
    if (!next) return say('今天没有下一项了。');
    if (heard) return propose({ type: 'move', stop: next }, heard);
    moveTo(next);
  }
  function moveTo(stop) {
    select(active.day, stop.index);
    say('好，切到 ' + stop.title + '。');
  }
  function go(place) {
    const spot = place ? locations[place] : destination;
    speak('打开 ' + spot.name + ' 的导航');
    location.assign(mapsDirection(spot.query));
  }
  // Head for the platform once it is time, otherwise for the current plan.
  const destination = ride && (!active || waiting || mood !== 'calm') ? locations[ride.place]
    : active ? target(active.between && active.next ? active.next : current) : locations.ueno;

  function run(text) {
    const intent = understand(text);
    const actions = {
      departure: () => say(rideText()), now: () => say(nowText()), done: () => done(text),
      late: () => propose(intent, text), skip: () => propose(intent, text), undo: () => propose(intent, text),
      navigate: () => go(intent.place), food: () => { location.hash = 'food'; },
      locate: () => { say('正在定位。'); locate(); },
      ideas: () => {
        const names = suggest({ now, active, lists, ride, position: gps }).rows.filter(r => !r.unsure).map(r => locations[r.place].name);
        say(names.length ? '来得及去的有 ' + names.join('、') + '。在屏幕上点一个就行。' : '赶下一趟之前，没有来得及去的地方。');
      },
      backup: () => {
        const last = reminders.findLast(r => r.start <= now + 30 * minute && r.day === active?.day && r.backup) || (ride?.backup && ride);
        if (last) { say('备选打开了，看屏幕。'); open({ backup: last.backup }); }
        else say('这一段没有写备选。');
      },
      unknown: () => say('没听懂「' + text + '」。可以说：下一班车几点，晚二十分钟，跳过，导航。'),
    };
    actions[intent.type]();
  }
  function listen() {
    if (listening) return session.current?.stop();
    globalThis.speechSynthesis?.cancel();
    setAsk(null);
    if (!Recognition) return say('这个浏览器不支持语音识别，请换 Safari 或 Chrome。先为你念一遍：' + nowText());
    const heard = new Recognition();
    session.current = heard;
    heard.lang = 'zh-CN';
    heard.interimResults = true;
    let text = '';
    let failure = '';
    heard.onresult = e => {
      text = [...e.results].map(r => r[0].transcript).join('');
      setAnswer(text);
    };
    heard.onerror = e => { failure = e.error; };
    // Never keep listening to the conversation around the phone.
    const limit = setTimeout(() => heard.stop(), 8000);
    heard.onend = () => {
      clearTimeout(limit);
      setListening(false);
      if (text && failure !== 'aborted') return run(text);
      if (failure === 'aborted') return;
      say(failure === 'not-allowed' || failure === 'service-not-allowed' ? '没有麦克风权限，请在浏览器设置里打开。'
        : failure === 'network' ? '没有信号，语音识别用不了，请直接看屏幕。' : '没听清，再点一次试试。');
    };
    try { heard.start(); setListening(true); setAnswer(''); navigator.vibrate?.(30); }
    catch { say('语音没有启动，再点一次试试。'); }
  }

  const { rows, arriving, located } = suggest({ now, active, lists, ride, position: gps });
  const today = active ? activeStops(lists[active.day]) : ride ? activeStops(lists[ride.day]).slice(0, 4) : [];
  const later = active ? today.filter(e => waiting ? e.index >= active.index : e.index > active.index).slice(0, waiting ? 3 : 2) : today;
  const planDay = active?.day ?? ride?.day;
  // Two routes: offer the other one from the first question at the station until the outing would leave.
  const gate = active && lists[active.day].find(e => e.gate);
  const choice = gate && now > gate.start - 240 * minute && now < gate.start && gate.choice;
  const caption = listening ? answer || '在听，请说' : '点一下说话';

  return <div className="frame go-page">
    <h1 className="sr-only">首页</h1>
    <section className={'go-ride ' + mood} aria-label="下一个要赶的时间">
      {ride ? <>
        <p>{sameDay ? '下一个要赶的' : days[ride.day].date + ' 要赶的'}</p>
        <div className="go-time"><b>{timeLabel(ride.start)}</b>
          <strong role="timer">{near ? <><small>还有</small>{span(ride.start - now).replaceAll(' ', '')}</> : days[ride.day].week.split(' ')[0]}</strong></div>
        <h2>{ride.title}</h2>
        <p className="go-leave">{slack > 0 ? timeLabel(advice.at) + ' 前动身' : '现在就动身'}
          {advice.trip?.minutes > 2 && (gps || advice.at < ride.start - ride.leave * minute) && <small>离{locations[ride.place].name}约 {advice.trip.minutes} 分钟</small>}</p>
      </> : <h2>全部赶车都结束了</h2>}
    </section>

    {now > storm.from && now < storm.until && <a className="go-storm" href={storm.url} target="_blank" rel="noopener noreferrer">
      <Snowflake size={22}/><span>可能停运，出门前先看 JR</span><ArrowRight size={20}/></a>}

    {choice && <button className="go-storm" onClick={() => change(active.day, switchRoute(active.day))}>
      <Replace size={22}/><span>{choice}</span></button>}

    {(active || later.length > 0) && <ol className="go-today">
      {active && !waiting && <li className="on"><a href={'#day-' + (planDay + 1) + '-' + active.index}><b>{active.between ? '刚才' : '现在'}</b><span>{current.title}</span></a></li>}
      {later.map(e => <li key={e.index}><a href={'#day-' + (planDay + 1) + '-' + e.index}><b>{e.start ? timeLabel(e.start) : '之后'}</b><span>{e.title}</span></a></li>)}
    </ol>}

    {arrived && <button className="go-arrived" onClick={() => moveTo(arrived)}>
      <Locate size={24}/>你在{locations[arrived.place].name}附近，切到这一项</button>}

    {rows.length > 0 && <section className="go-ideas">
      <header><h2>{arriving ? '到了以后可以去' : '来得及去'}</h2>
        {!located && !arriving && <button onClick={() => locate()} disabled={geo === '定位中…'}><Locate size={18}/>{geo || '按我的位置'}</button>}</header>
      <ul>{rows.map(row => <li key={row.place}><button className={row.unsure ? 'unsure' : ''} onClick={() => row.unsure ? open({ place: row.place }) : propose({ type: 'visit', row })}>
        <span><strong>{locations[row.place].name}</strong><small>{row.why}</small></span>
        <span><b>{row.there ? (row.walking ? '步行 ' : '乘车 ') + row.there + ' 分' : '就在这里'}</b>
          <small>{row.unsure ? '营业未核实' : '待到 ' + timeLabel(row.until)}</small></span></button></li>)}</ul>
    </section>}

    <div className={'go-deck' + (listening ? ' on' : '')}>
      <svg className="rings" viewBox="-200 -100 400 200" aria-hidden="true">{[66, 79, 93, 108, 124, 141, 159, 178].map((r, i) =>
        <circle key={r} r={r} pathLength={Math.round(r * .7)} style={{ '--i': i }}/>)}</svg>
      <button className="side" onClick={() => say(nowText())}><Volume2 size={26}/><span>朗读</span></button>
      <button className="go-mic" aria-pressed={listening} aria-label={listening ? '停止听' : '说话'} onClick={listen}><Mic size={44} strokeWidth={1.6}/></button>
      <a className="side" href={mapsDirection(destination.query)} target="_blank" rel="noopener noreferrer" aria-label={'导航到' + destination.name}><Navigation size={26}/><span>导航</span></a>
      <p aria-live="polite">{caption}</p>
    </div>

    {active && <details className="go-edit">
      <summary>改计划</summary>
      <div>
        <button onClick={() => propose({ type: 'skip' })}><SkipForward size={26}/>跳过</button>
        <button onClick={() => late(15)}><Clock3 size={26}/>晚 15 分</button>
        <button onClick={() => done()} disabled={!active.next}><ArrowRight size={26}/>下一项</button>
      </div>
    </details>}

    {ask ? <section className="go-panel" role="alertdialog" aria-labelledby="go-question">
      {ask.heard && <p>听到「{ask.heard}」</p>}
      <h2 id="go-question">{ask.question}</h2>
      {ask.note && <p>{ask.note}</p>}
      <div><button onClick={() => say('好，计划没变。')}>{ask.type === 'visit' ? '不去' : '不改'}</button>
        <button className="yes" onClick={accept}>{{ skip: '跳过', move: '切换', late: '推迟', undo: '撤销', visit: '去这里' }[ask.type]}</button></div>
    </section> : answer && !listening && <section className="go-panel" role="status">
      <h2>{answer}</h2>
      <div>{canUndo && <button onClick={revert}>撤销改动</button>}{heading ? <a className="yes" href={heading} target="_blank" rel="noopener noreferrer">导航</a>
        : <button className={canUndo ? '' : 'wide'} onClick={() => setAnswer('')}>知道了</button>}</div>
    </section>}
  </div>;
}

export function Alarm() {
  const { now, lists } = useTrip();
  const [alert, setAlert] = useState(null);
  const fired = useRef(new Set());
  useEffect(() => {
    for (const r of reminders) for (const [i, minutes] of r.alarms.entries()) {
      const since = now - (r.start - minutes * minute);
      const key = r.id + '-' + i;
      if (since < 0 || since >= 2 * minute || fired.current.has(key)) continue;
      if (off(r, lists)) continue;
      fired.current.add(key);
      setAlert({ ...r, last: i === r.alarms.length - 1 });
      navigator.vibrate?.([400, 150, 400, 150, 400]);
      speak((i === r.alarms.length - 1 ? '该动身了。' : '准备一下。') + r.at + ' ' + r.title);
    }
  }, [now, lists]);
  // Choosing the other route also takes away the notice for the train that is no longer planned.
  if (!alert || now >= alert.start || off(alert, lists)) return null;
  return <div className="alarm" role="alert">
    <a href={mapsDirection(locations[alert.place].query)} target="_blank" rel="noopener noreferrer">
      <strong>{alert.last ? '该动身了' : '准备一下'}　{alert.at}</strong><span>{alert.title}</span></a>
    <button onClick={() => setAlert(null)} aria-label="知道了"><X size={28}/></button>
  </div>;
}

function Changes({ plan }) {
  return <ul className="changes">{describePlan(plan).map(({ day, text }) => <li key={day + text}><b>{days[day].date}</b>{text}</li>)}</ul>;
}

export function ImportPage({ code }) {
  const { replacePlan } = useTrip();
  const plan = decodePlan('plan-' + code);
  const empty = plan && !Object.keys(plan).length;
  return <div className="frame subpage import">
    <h1>同伴发来的计划</h1>
    {!plan ? <p>这个链接不完整，请同伴重新发一次。</p> : <>
      {empty ? <p>按原计划走，没有改动。</p> : <Changes plan={plan}/>}
      <p className="page-lead">采用后会替换你手机上的改动。赶车时间不受影响。</p>
      <button className="big primary" onClick={() => { replacePlan(plan); location.hash = 'go'; }}>采用这份计划</button>
    </>}
    <a className="big" href="#go">不用，保留我的</a>
  </div>;
}

export function Remind() {
  const { plan, now, replacePlan } = useTrip();
  const [status, setStatus] = useState('');
  const [android, setAndroid] = useState(/android/i.test(navigator.userAgent));
  const changed = Object.keys(plan).length > 0;
  async function share() {
    const url = location.href.split('#')[0] + '#plan-' + encodePlan(plan);
    try {
      if (navigator.share) await navigator.share({ title: '青森行程改动', url });
      else { await navigator.clipboard.writeText(url); setStatus('链接已复制，发到群里就行。'); }
    } catch (e) { if (e.name !== 'AbortError') setStatus('没能分享，请复制这个链接：' + url); }
  }
  return <div className="frame subpage remind">
    <div className="practical-grid">
      <section>
        <h1>赶车提醒</h1>
        <p className="page-lead">加进手机日历后，没信号、没开网页也会响。每班车提醒两次：先准备，再动身。</p>
        <p className="page-lead"><b>1/1 的车都坐完了：</b>日历里今天剩下的赶车提醒可以全删。1/2 下午改了，13:06 换成 16:16，旧的 13:06 也请删掉。</p>
        <div className="sorts platform" role="group" aria-label="手机类型">
          <button aria-pressed={!android} onClick={() => setAndroid(false)}>iPhone</button>
          <button aria-pressed={android} onClick={() => setAndroid(true)}>安卓</button>
        </div>
        {!android ? <>
          <a className="big primary" href="./reminders-swans.ics"><CalendarPlus size={26}/>1/2 下午新改的 {swans.length} 个</a>
          <a className="big" href="./reminders-0102.ics"><CalendarPlus size={26}/>1/2 没变的 {lastDay.length} 个，加过就不用点</a>
          <ol className="steps"><li>用 Safari 打开这一页，再点要加的按钮。微信里打不开。</li><li>点「全部添加」，只加一次，避免重复。</li>
            <li>在日历里点开一项，看到「提醒」就成功了。</li><li>打开「设置 → 通知 → 日历」的声音，关掉静音。</li></ol>
          <p className="page-lead">戴着手套时，可以直接问 Siri：「我接下来有什么日程」。</p>
        </> : <>
          <p className="page-lead">安卓的 Google 日历不能一次导入，逐个点开保存，并在「添加通知」里设好时间。</p>
          <ul className="calendar-list">{reminders.filter(r => r.start > now).map(r => <li key={r.id}>
            <a href={googleCalendar(r)} target="_blank" rel="noopener noreferrer"><span><b>{days[r.day].date} {r.at}</b>{r.title}<small>提前 {r.alarms.join(' 和 ')} 分钟提醒</small></span><CalendarPlus size={22}/></a></li>)}</ul>
        </>}
        <p className="page-lead">日历提醒只响一声。1/2 早上 09:50 那班请另外设一个闹钟。</p>
      </section>
      <section>
        <h2>把改动发给同伴</h2>
        {changed ? <Changes plan={plan}/> : <p className="page-lead">现在是原计划，没有改动。在每天的时间轴里点开一项，就能跳过、推迟或换地方。</p>}
        <button className="big" onClick={share} disabled={!changed}><Share2 size={24}/>发送我的改动</button>
        {changed && <button className="big" onClick={() => { replacePlan({}); setStatus('已经回到原计划。'); }}><Undo2 size={24}/>回到原计划</button>}
        <p className="go-note" role="status">{status}</p>
        <label className="note-control"><span>收到链接？粘贴在这里也可以</span>
          <input type="text" autoComplete="off" placeholder="粘贴同伴发来的链接" onChange={e => {
            const code = /plan-([\w-]+)/.exec(e.target.value)?.[1];
            if (code) location.hash = 'plan-' + code;
          }}/></label>
      </section>
    </div>
  </div>;
}
