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

// Position on the planned time axis, independent of the traveler's manual choice.
// Leave unscheduled stops un-timed, including the morning transfers on January 1.
export function timelinePosition(day, now) {
  if (day !== tripDay(now)) return null;
  const list = schedules[day];
  const index = list.findLastIndex(e => e.start != null && e.start <= now);
  if (index < 0) return null;
  const { start, endTime } = list[index];
  const until = list[index+1]?.start ?? endTime;
  const fraction = until > start ? Math.min(1, (now-start)/(until-start)) : 0;
  return { index, fraction };
}

export function departureClock(departure, now) {
  const seconds = Math.ceil(Math.max(0,departure-now)/1000);
  const hours = Math.floor(seconds/3600);
  return [...(hours ? [hours] : []), Math.floor(seconds/60)%60, seconds%60]
    .map(value=>String(value).padStart(2,'0')).join(':');
}
