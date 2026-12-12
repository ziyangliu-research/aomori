import { days } from './itinerary.js';
import { areas, locations } from './locations.js';

const minute = 60000;
const midnight = day => Date.parse(day.full + 'T00:00:00+09:00');
const first = midnight(days[0]);
const clock = new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Tokyo', hourCycle: 'h23', hour: '2-digit', minute: '2-digit' });
export const timeLabel = ms => clock.format(ms);

export function tripDay(now) {
  const index = Math.floor((now - first) / 86400000);
  // The countdown and first shrine visit belong to the New Year's Eve outing.
  if (index === 3 && now < midnight(days[3]) + 120 * minute) return 2;
  return index;
}

export const schedules = days.map(day => {
  let rollover = 0;
  let last = 0;
  return day.events.map((event, index) => {
    const times = [...event.time.matchAll(/(\d{2}):(\d{2})/g)].map(([,h,m]) => Number(h)*60 + Number(m));
    if (times[0] < last) rollover += 1440;
    last = times[0] ?? last;
    const at = minutes => midnight(day) + (rollover + minutes) * minute;
    const start = times.length ? at(times[0]) : null;
    const second = times.length > 1 ? at(times[1] + (times[1] < last ? 1440 : 0)) : null;
    const secondDeparture = event.time.includes('/') ? second : null;
    return { ...event, index, start, endTime: secondDeparture ? null : second, secondDeparture };
  });
});

export function stopForPlace(day, id) {
  const list = schedules[day];
  const visit = list.find(e => e.kind==='visit' && (e.end||e.place)===id);
  return visit?.index ?? list.findIndex(e => e.place===id || e.end===id || e.via?.includes(id) || e.alternative===id);
}

export function progress(day, now, selected) {
  const list = schedules[day];
  const live = day === tripDay(now);
  const manual = Number.isInteger(selected) && !!list[selected];
  const reference = live ? now : list[0].start ?? midnight(days[day]);
  const suggested = list.findLastIndex(e => e.start !== null && e.start <= reference);
  const index = manual ? selected : Math.max(0, suggested);
  const current = list[index];
  const upcoming = current.start != null && current.start > reference;
  const between = !manual && current.endTime && current.endTime <= reference;
  const next = upcoming ? current : list[index+1];
  // A manual choice keeps even a missed connection visible so its fallback stays accessible.
  const transport = list.find(e => {
    if (!e.departure || e.index < index) return false;
    if (manual && (e.index > index || e.endTime && e.endTime <= reference)) return true;
    return e.start === null || (e.secondDeparture ?? e.start) >= reference;
  });
  const departure = transport?.secondDeparture && transport.start < reference ? transport.secondDeparture : transport?.start;
  const remaining = departure == null ? null : Math.ceil((departure - reference) / minute);
  const anchor = current.departure && between ? current.end : current.place;
  const limit = list.find(e => e.index > index && e.start !== null);
  const deadline = upcoming ? current.start : Math.min(
    between ? Infinity : current.endTime ?? Infinity, limit?.start ?? Infinity, departure ?? Infinity
  );
  const inTransit = current.departure && !upcoming && !between;
  const remainingMinutes = Math.max(0, Math.floor((deadline-now)/minute));
  const free = !live ? Infinity : inTransit ? Math.min(current.leisure || 0, remainingMinutes) : remainingMinutes;
  return { day, live, manual, current, index, next, transport, remaining, departure, anchor, upcoming, between, free };

}

export function distance(a, b) {
  const dx = (a.lng-b.lng) * Math.cos((a.lat+b.lat)*Math.PI/360);
  return Math.round(111195*Math.hypot(dx, a.lat-b.lat));
}

export function nearest(position) {
  return areas.reduce((best,id) => distance(position,locations[id]) < distance(position,locations[best]) ? id : best);
}

export function timeBudget(state, origin) {
  if (state.remaining == null) return state.free;
  const toStation = distance(origin, locations[state.transport.place]);
  return Math.max(0, Math.min(state.free, state.remaining - Math.ceil(toStation * 1.35 / 60)));
}

export function nearby(origin, budget, when, exclude) {
  const date = when == null ? null : new Date(when + 9*3600000).toISOString();
  const start = date ? Number(date.slice(11,13))*60 + Number(date.slice(14,16)) : null;
  const candidates = [];
  for (const [id, place] of Object.entries(locations)) {
    if (!place.minutes || id === exclude || place.closed?.includes(date?.slice(5,10))) continue;
    const meters = distance(origin, place);
    if (meters > 1300) continue;
    // Allow a detour and winter walking pace for both legs, plus a boarding margin.
    const walk = Math.ceil(meters * 1.35 / 60);
    const wait = date && place.window ? Math.max(0,place.window[0]-start-walk) : 0;
    const total = 2*walk + wait + place.minutes + 10;
    if (total > budget) continue;
    if (date && place.window && (wait > 15 || start + walk + wait + place.minutes > place.window[1])) continue;
    candidates.push({ id, meters, walk, total });
  }
  return candidates.sort((a,b) => {
    if (budget <= 45) return a.total - b.total;
    const score = p => p.meters + (p.id.endsWith('Info') ? 1200 : locations[p.id].kind==='food' ? -600 : 0);
    return score(a) - score(b);
  });
}
