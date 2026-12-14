import { locations, dayRoutes, routeLine } from './locations.js';
import { schedules } from './trip.js';

export const landmarks=['harbor','oirase','hakkoda','blossoms','torii'];
export const region=dayRoutes.flat().filter(id=>id!=='tokyo' && id!=='ueno');
export const unique=ids=>[...new Set(ids)];
export const lngLat = ({lng,lat})=>[lng,lat];
export const point=id=>lngLat(locations[id]);
export const focusIndex=day=>schedules[day].findIndex(e=>e.kind==='visit' && (e.end||e.place)===landmarks[day]);
export const dayPath=day=>day===null?unique(dayRoutes.flat()):unique(dayRoutes[day]);
export function leg(event) {
  return event.end ? [event.place,...(event.via||[]),event.end] : [event.place];
}
export function paths(day,event) {
  const lines=(day===null ? dayRoutes : [dayRoutes[day]]).map(route=>({
    points:routeLine(route).map(([y,x])=>[x,y]),active:false,
  }));
  if(event?.end) lines.push({points:routeLine(leg(event)).map(([y,x])=>[x,y]),active:true});
  return lines;
}
export function framePoints(day,event) {
  if(event) return event.end ? paths(day,event).at(-1).points : [point(event.place)];
  return unique(day===null?region:dayRoutes[day].filter(id=>region.includes(id))).map(point);
}
export function duration(event) {
  if(!event.endTime) return '';
  const m = (event.endTime-event.start)/60000;
  return (event.time.includes('约')?'约 ':'')+(m>=60?Math.floor(m/60)+' 小时 ':'')+(m%60?m%60+' 分':'');
}
