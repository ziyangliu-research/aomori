import { restaurants } from './restaurants.js';
import { distance } from './trip.js';

const weekdays = ['日','一','二','三','四','五','六'];
export const usualRest = item => item.rest || (item.off?.length
  ? item.off.map(w=>'周'+weekdays[w]).join('、')+'休' : '定休未列明');

export function holidaySearch(item, date) {
  const day = new Date(date+'T00:00:00Z');
  const when = day.getUTCFullYear()+'年'+(day.getUTCMonth()+1)+'月'+day.getUTCDate()+'日';
  return 'https://www.google.com/search?q='+encodeURIComponent(item.name+' '+item.address.split(' ')[0]+' '+when+' 年末年始 営業');
}

export function service(item, date) {
  const day = new Date(date+'T00:00:00Z');
  const week = day.getUTCDay();
  const key = date.slice(5);
  const notice = item.notices?.[date];
  if (notice) return { closed:notice.closed, label:notice.closed?'当日休业':'当日 '+notice.hours, hours:notice.hours, source:notice.url };
  if (item.annual?.includes(key)) return { closed:true, label:'当日休业' };
  if (item.off?.includes(week) || (item.firstThursday && week===4 && day.getUTCDate()<=7)) {
    return { regularOff:true, label:'周'+weekdays[week]+'例休 · 假期另查' };
  }
  if (item.seasonal) return { regularOff:true, label:'年末年始通常休馆' };
  const until = item.earlyClose?.[key];
  if (until) return { label:'全馆 '+until+' 闭馆' };
  const hours = item.byDay?.[week] || item.hours;
  if (hours) return { hours, label:(item.archive ? item.archive+' 年资料 ' : (item.hoursType || '常规')+' ')+hours };
  return { unknown:!item.until, label:item.until ? '常规至 '+item.until : '当日时段待查' };
}

function mealFit(item, info, meal) {
  if (!meal) return 0;
  if (item.meals) return item.meals.includes(meal) ? 3 : -7;
  if (!info.hours) return 0;
  const hour = meal==='dinner' ? 18 : 12;
  const matches = info.hours.split(' / ').some(range => {
    const [from,to] = range.split('–');
    return Number(from.slice(0,2))<=hour && (to.startsWith('次日') || Number(to.slice(0,2))>hour);
  });
  return matches ? 3 : -7;
}

// Keep every restaurant, including distant places and holiday closures.
// The local editorial selection and regional reader picks carry no platform scores.
export function diningList({origin, date, meal, sort='mixed'}) {
  const rows = Object.entries(restaurants).map(([id,item]) => {
    const meters = distance(origin,item);
    const info = service(item,date);
    const value = item.budget[1] <= (meal==='dinner' ? 4500 : 2500) ? 1 : 0;
    const worth = item.pick*2 + (item.readerPick ? 1 : 0);
    const proximity = 4*Math.log2(1+meters/500);
    const status = info.closed ? -32 : info.regularOff ? -9 : info.hours && !item.archive ? 1 : 0;
    const rank = worth + value + status + mealFit(item,info,meal) - proximity;
    return {id,item,meters,info,rank,worth};
  });
  return rows.sort((a,b) => {
    if (sort==='distance') return a.meters-b.meters;
    if (sort==='worth') return b.worth-a.worth || b.rank-a.rank;
    // Keep the rest of the prefecture available after the local dining area.
    return Number(a.meters>5000)-Number(b.meters>5000) || b.rank-a.rank || a.meters-b.meters;
  });
}

export function distanceText(meters) {
  if (meters<50) return '不足 50 m';
  return meters<1000 ? Math.round(meters/10)*10+' m' : (meters/1000).toFixed(1)+' km';
}
