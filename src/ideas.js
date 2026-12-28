import { distance, tripDay } from './trip.js';
import { days } from './itinerary.js';
import { locations } from './locations.js';
import { activeStops, travel } from './plan.js';

const minute = 60000;
const at = (day, clock) => Date.parse(days[day].full + 'T00:00:00+09:00') + (Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3))) * minute;
const daily = hours => [hours, hours, hours, hours, hours];

// Places that can fill a free hour. `hours` has one entry per trip day, and null means closed.
// Hours come from the `source` page, read in December 2026. Holiday hours for the days in `unsure` could not
// be read there, so those days are shown as unconfirmed and never replace a planned stop.
// `stay` is the shortest visit in minutes that is worth the walk.
export const ideas = [
  { place:'nebuta', why:'室内看大型灯车', stay:40, pick:3, hours:['09:00–18:00','09:00–18:00',null,null,'09:00–18:00'], source:'https://www.nebuta.jp/warasse/' },
  { place:'lovina', why:'站楼里取暖、买伴手礼', stay:20, pick:2, hours:['10:00–20:00','10:00–20:00','10:00–17:00','10:00–17:00','10:00–19:00'], source:'https://lovina-abc.com/' },
  { place:'harbor', why:'和纸灯饰和雪夜海景', stay:20, pick:2, hours:daily('16:00–21:00'), source:'https://aomori-tourism.com/event/detail_6836.html' },
  { place:'shipInside', why:'参观退役的青函渡轮，¥510', stay:45, pick:2, hours:['09:00–17:00','09:00–17:00',null,null,'09:00–17:00'], source:'https://www.city.aomori.aomori.jp/shisetsu/1005725/1005731.html' },
  { place:'aspam', why:'土产和 13 楼展望台', stay:30, pick:2, hours:['09:30–18:00','09:30–18:00',null,'09:30–18:00','09:30–18:00'], unsure:[3,4], source:'https://www.aomori-kanko.or.jp/aspam/img/hours.pdf' },
  { place:'factory', why:'苹果酒和苹果甜点', stay:25, pick:3, hours:daily('10:00–19:00'), unsure:[0,1,2,3,4], source:'https://afactory-abc.com/news/2026-2027_business_hours_change/' },
  { place:'nokke', why:'自选海鲜丼，售完提前结束', meal:true, stay:40, pick:2, hours:['07:00–16:00','07:00–16:00','07:00–15:00',null,null], source:'https://nokkedon.jp/news/detail.php?id=56' },
  { place:'michi', why:'站旁买当地食品', stay:20, pick:2, hours:['09:00–18:00','09:00–18:00',null,null,'09:00–18:00'], source:'https://aomori-tourism.com/spot/detail_332.html' },
  { place:'neputaMura', why:'室内看灯车、听三味线，¥600', stay:45, pick:3, hours:daily('09:00–17:00'), source:'https://aomori-tourism.com/spot/detail_211.html' },
  { place:'castle', why:'雪中石垣和城门，免费', stay:30, pick:2, hours:daily('08:00–16:30'), source:'https://aomori-tourism.com/spot/detail_205.html' },
  { place:'blossoms', why:'外濠的粉色冬樱灯光', stay:20, pick:3, hours:daily('16:30–21:30'), source:'https://aomori-tourism.com/event/detail_8176.html' },
  { place:'shunmikan', why:'站内吃饭、买苹果派', stay:20, pick:1, hours:['09:00–19:00','09:00–19:00','09:00–18:00','09:00–18:00','09:00–20:00'], source:'https://syunmikan-abc.com/' },
  { place:'apa', why:'回酒店暖和一下', stay:30, pick:0, hours:['15:00–23:30','07:00–23:30','07:00–23:00',null,null] },
  { place:'artHotel', why:'回酒店暖和一下', stay:30, pick:0, hours:[null,null,null,'14:00–23:30',null] },
];

export function openHours(place, day) {
  const idea = ideas.find(i => i.place === place);
  if (!idea) return undefined;
  return { hours: idea.hours[day], unsure: !!idea.unsure?.includes(day) };
}

// Anything beyond a short walk means a taxi, bus or train, and time spent waiting for it in the cold.
function reach(from, to) {
  const trip = travel(from, to);
  if (trip.meters < 80) return { ...trip, minutes: 0, walking: true };
  if (trip.meters <= 1300) return trip;
  return { ...trip, walking: false, minutes: Math.ceil(18 + trip.meters * 1.4 / 450) };
}

// Where the group is, or will be once the current ride arrives.
export function standing(active, position, now) {
  const { current, between, next, index } = active;
  const waiting = next?.index === index;
  if (waiting && current.departure) return null;
  // Guided tours and booked events are not free time.
  if (current.fixed && !current.departure && !between) return null;
  // Local trains without a listed arrival are treated as finished half an hour after the last candidate.
  const arrival = current.endTime ?? (current.secondDeparture ?? current.start) + 30 * minute;
  const riding = current.departure && !between && now < arrival;
  if (riding) return { origin: locations[current.end || current.place], from: arrival, arriving: true };
  const planned = locations[(between || current.departure) && current.end || current.place];
  const usable = position && distance(position, planned) < 60000;
  return { origin: usable ? position : planned, from: now, located: !!usable };
}

// `lists` is the plan with changes applied. `ride` is the next time that cannot move.
export function suggest({ now, active, lists, ride, position }) {
  if (!active || !ride) return { rows: [] };
  const here = standing(active, position, now);
  if (!here) return { rows: [] };
  const day = tripDay(now);
  const current = active.current;
  const done = new Set();
  const coming = new Set([current.end || current.place]);
  lists.forEach((list, d) => activeStops(list).forEach(e => {
    if (e.kind === 'transport' || e.kind === 'stay') return;
    const past = d < day || (d === day && e.index < active.index);
    (past ? done : coming).add(e.end || e.place);
  }));
  const hungry = [current, active.next].some(e => e?.kind === 'food');
  const rows = ideas.flatMap(idea => {
    const hours = idea.hours[day];
    if (!hours || coming.has(idea.place) || (idea.meal && !hungry)) return [];
    const spot = locations[idea.place];
    const trip = reach(here.origin, spot);
    if (trip.meters > 12000) return [];
    const there = trip.minutes;
    const [open, close] = hours.split('–').map(clock => at(day, clock));
    const start = Math.max(here.from + there * minute, open);
    if (start - (here.from + there * minute) > 20 * minute) return [];
    const margin = Math.max(ride.leave, reach(spot, locations[ride.place]).minutes + 8);
    const until = Math.min(close, ride.start - margin * minute);
    if (until - start < Math.max(idea.stay, trip.walking ? 0 : there) * minute) return [];
    const unsure = !!idea.unsure?.includes(day);
    const score = idea.pick * 10 - there * .7 - (done.has(idea.place) ? 18 : 0);
    return [{ ...idea, there, walking: trip.walking, start, until, closing: until === close, unsure, again: done.has(idea.place), score }];
  }).sort((a, b) => b.score - a.score);
  // Confirmed places come first. One unconfirmed place may join when fewer than three good ones are left.
  const sure = rows.filter(r => !r.unsure);
  const extra = sure.filter(r => r.score > 0).length < 3 ? rows.filter(r => r.unsure).slice(0, 1) : [];
  return { ...here, rows: [...sure.slice(0, 3 - extra.length), ...extra] };
}

// The flexible stop that a chosen idea replaces. Rides and hotel stops always stay.
export function replaceable(active) {
  const free = e => e && !e.fixed && !['transport', 'stay'].includes(e.kind);
  if (!active.between && free(active.current)) return active.current;
  return active.next && active.next.index !== active.index && free(active.next) ? active.next : null;
}
