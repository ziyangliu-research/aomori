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
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 15000);
    document.addEventListener('visibilitychange',refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange',refresh);
    };
  }, []);
  const today = tripDay(now);
  const live = !!days[today];
  const active = live ? progress(today, now, choices[today]) : null;
  const gps = position && now - position.time < 600000 ? position : null;
  const gpsArea = gps && nearest(gps);
  const area = manualArea || gpsArea || active?.anchor || 'aomori';
  function locate() {
    const fail = () => {
      setPosition(null);
      setGeo('定位不可用，可手选地点');
    };
    if (!navigator.geolocation) return fail();
    setGeo('定位中…');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setPosition({ lat: coords.latitude, lng: coords.longitude, time: Date.now() });
      setArea('');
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

export function PositionControl({ fallback, onChange }) {
  const { area, manualArea, setArea, gps, geo, locate } = useTrip();
  const id = manualArea || (gps ? area : fallback || area);
  const far = gps && !manualArea && distance(gps,locations[id]) > 3000;
  return <div className="position-controls">
    <button className="locate" onClick={locate} disabled={geo === '定位中…'}><LocateFixed size={16}/> {gps ? '更新位置' : '定位'}</button>
    <select aria-label="手选所在区域" value={manualArea} onChange={e => { setArea(e.target.value); onChange?.(); }}>
      <option value="">{manualArea ? '跟随定位或日程' : far ? '行程区域外' : (gps ? '附近 · ' : '') + locations[id].name}</option>
      {areas.map(key => <option key={key} value={key}>{locations[key].name}</option>)}
    </select>
    {geo && <small role="status">{geo}</small>}
  </div>;
}

export function Place({ id, children, className = '' }) {
  const { open } = useTrip();
  return <button className={'place ' + className} onClick={() => open({ place:id })}>{children || locations[id].name}</button>;
}
