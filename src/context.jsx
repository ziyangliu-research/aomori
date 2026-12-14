import React, { createContext, useContext, useEffect, useState } from 'react';
import { LocateFixed } from 'lucide-react';
import { days } from './itinerary.js';
import { areas, locations } from './locations.js';
import { distance, nearest, progress, tripDay } from './trip.js';

const Trip = createContext();
export const useTrip = () => useContext(Trip);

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
  const active = live ? progress(today, now, choices[today]) : null;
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
      const fix = { lat: coords.latitude, lng: coords.longitude, time: Date.now() };
      setPosition(fix);
      setArea('');
      onSuccess?.(fix);
      setGeo('');
    }, fail, { timeout: 10000, maximumAge: 30000, enableHighAccuracy: true });
  }
  function select(day,index) {
    const value = { ...choices, [day]: index };
    setChoices(value);
    try { localStorage.setItem('aomori-current',JSON.stringify(value)); } catch {}
  }
  return <Trip.Provider value={{ now, today, active, choices, select, area, gps, manualArea, setArea, geo, locate, panel, open }}>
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
