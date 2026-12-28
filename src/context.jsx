import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { LocateFixed } from 'lucide-react';
import { days } from './itinerary.js';
import { areas, locations } from './locations.js';
import { distance, nearest, progress, suggestedIndex, tripDay } from './trip.js';
import { activeStops, cleanPlan, planDay } from './plan.js';

const Trip = createContext();
export const useTrip = () => useContext(Trip);
const planKey = 'aomori-plan';
const blank = { skip:[], swap:{}, late:[] };

export function TripProvider({ children }) {
  const [now, setNow] = useState(Date.now);
  const [position, setPosition] = useState(null);
  const [manualArea, setArea] = useState('');
  const [geo, setGeo] = useState('');
  const [panel, open] = useState(null);
  const [choices, setChoices] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aomori-current')) || {}; }
    catch { return {}; }
  });
  const [plan,setPlan] = useState(() => {
    try { return cleanPlan(JSON.parse(localStorage.getItem(planKey))); }
    catch { return {}; }
  });
  const past = useRef([]);
  const lists = useMemo(()=>days.map((_,i)=>planDay(i,plan[i])),[plan]);
  function store(value) {
    setPlan(value);
    try { localStorage.setItem(planKey,JSON.stringify(value)); } catch {}
  }
  function replacePlan(value) {
    past.current.push(plan);
    store(cleanPlan(value));
  }
  function change(day, update) {
    const next = cleanPlan({...plan,[day]:update(plan[day] || blank)});
    past.current.push(plan);
    store(next);
    return { after:planDay(day,next[day]) };
  }
  function undo() {
    if (!past.current.length) return false;
    store(past.current.pop());
    return true;
  }
  useEffect(() => {
    let timer;
    const refresh = () => {
      clearTimeout(timer);
      if (document.hidden) return;
      const ms = Date.now();
      setNow(ms);
      // Update on minute boundaries and just after a scheduled departure.
      timer = setTimeout(refresh, ms%60000 < 1000 ? 1000-ms%60000 : 60000-ms%60000);
    };
    refresh();
    document.addEventListener('visibilitychange',refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange',refresh);
    };
  }, []);
  const today = tripDay(now);
  const live = !!days[today];
  // A manual choice steps aside once the clock has moved on by itself.
  const chosen = day => {
    const choice = choices[day];
    if (choice == null) return null;
    const { index, base } = typeof choice==='number' ? { index:choice, base:choice } : choice;
    return day===today && suggestedIndex(activeStops(lists[day]),now)>Math.max(index,base) ? null : index;
  };
  const stateFor = day => progress(day, now, chosen(day), activeStops(lists[day]));
  const active = live ? stateFor(today) : null;
  const gps = position && now - position.time < 600000 ? position : null;
  const gpsArea = gps && nearest(gps);
  const area = manualArea || gpsArea || active?.anchor || 'aomori';
  function locate(onSuccess) {
    const fail = () => {
      setPosition(null);
      setGeo('定位不可用，可手选地点');
    };
    if (!navigator.geolocation) return fail();
    setGeo('定位中…');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setPosition({ lat: coords.latitude, lng: coords.longitude, time: Date.now() });
      setArea('');
      try { localStorage.setItem('aomori-follow','1'); } catch {}
      onSuccess?.();
      setGeo('');
    }, fail, { timeout: 10000, maximumAge: 30000, enableHighAccuracy: true });
  }
  // Once located, keep the position fresh whenever the page comes back into view.
  const relocate = useRef(null);
  relocate.current = () => {
    let follow = false;
    try { follow = localStorage.getItem('aomori-follow')==='1'; } catch {}
    if (follow && live && !document.hidden && !manualArea && (!position || Date.now()-position.time>240000)) locate();
  };
  useEffect(()=>{
    const refresh = () => relocate.current();
    refresh();
    document.addEventListener('visibilitychange',refresh);
    const timer = setInterval(refresh,300000);
    return ()=>{ clearInterval(timer); document.removeEventListener('visibilitychange',refresh); };
  },[]);
  function select(day,index) {
    const value = { ...choices, [day]: index==null ? null : { index, base:suggestedIndex(activeStops(lists[day]),Date.now()) } };
    setChoices(value);
    try { localStorage.setItem('aomori-current',JSON.stringify(value)); } catch {}
  }
  return <Trip.Provider value={{ now, today, active, chosen, stateFor, lists, plan, change, undo, canUndo:past.current.length>0, replacePlan, select, area, gps, manualArea, setArea, geo, locate, panel, open }}>
    {children}
  </Trip.Provider>;
}

export function PositionControl({ options, selection, onSelect, autoLabel }) {
  const { area, manualArea, setArea, gps, geo, locate } = useTrip();
  const id = manualArea || area;
  const value = selection ?? manualArea;
  const change = onSelect || setArea;
  const far = gps && !manualArea && distance(gps,locations[id]) > 3000;
  return <div className="position-controls">
    <button className="locate" aria-busy={geo==='定位中…'} onClick={()=>locate(()=>onSelect?.(''))} disabled={geo === '定位中…'}><LocateFixed size={16}/> {geo==='定位中…' ? '定位中…' : gps ? '更新位置' : '定位'}</button>
    <select aria-label="手选所在区域" value={value} onChange={e => change(e.target.value)}>
      <option value="">{value ? '跟随定位或日程' : autoLabel || (far ? '行程区域外' : (gps ? '附近 · ' : '') + locations[id].name)}</option>
      {(options ? Object.keys(options) : areas).map(key => <option key={key} value={key}>{options?.[key] || locations[key].name}</option>)}
    </select>
    {geo && geo!=='定位中…' && <small role="status">{geo}</small>}
  </div>;
}

export function Place({ id, children, className = '' }) {
  const { open } = useTrip();
  return <button className={'place ' + className} onClick={() => open({ place:id })}>{children || locations[id].name}</button>;
}
