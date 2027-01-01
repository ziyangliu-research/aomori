import { days } from './itinerary.js';
import { locations } from './locations.js';

// Departures and meeting times that cannot move. `alarms` are minutes before the time:
// a first notice, then the moment to leave. A fixed `id` keeps a ride that is already in people's
// calendars the same entry after stops were added before it. `tentative` stops may not happen.
const anchors = [
  { day:0, index:0, at:'07:56', alarms:[90,65], title:'上野上车 → 新青森', note:'はやぶさ，指定席，11:11 到新青森。' },
  { day:1, index:0, at:'09:52', alarms:[35,15], title:'青森站上车 → 新青森', note:'JR 普通车，换 10:39 新干线。' },
  { day:1, index:1, at:'10:39', alarms:[20,10], title:'新青森上新干线 → 七户十和田', note:'はやぶさ，指定席，10:53 到。' },
  { day:1, index:3, at:'12:30', alarms:[30,10], title:'奥入濑团集合，七户十和田站南口', note:'南口ロータリー，17:35 解散。' },
  { day:1, index:4, at:'18:25', alarms:[20,10], title:'七户十和田上新干线 → 新青森', note:'はやぶさ31号，指定席。之后 18:52 或 19:10 回青森站。' },
  { day:2, index:0, at:'09:20', alarms:[35,20], title:'青森站前上巴士 → 八甲田', note:'はっこうだ号 4 号，出示确认邮件。车上没有厕所。' },
  { day:2, index:2, at:'13:43', alarms:[40,25], title:'八甲田山脚站上巴士 → 青森站', note:'不能预约，要提前排队。末班 15:03。' },
  { day:2, index:7, at:'23:50', alarms:[45,30], title:'八甲田丸跨年倒数', note:'从青森站西口步行约 5 分钟。' },
  { day:3, index:1, at:'07:53', alarms:[60,20], title:'青森站前上巴士 → 五所川原', note:'09:13 到。' },
  { day:3, index:3, at:'09:45', alarms:[20,8], title:'五所川原站前上巴士 → 高山神社入口', note:'10:31 到，出租车在那里接。' },
  { day:3, index:7, at:'13:37', alarms:[25,10], title:'津轻中里上暖炉列车 → 五所川原', note:'14:21 到，换 14:33 的 JR 只有 12 分钟。' },
  { day:3, index:8, at:'14:33', alarms:[12,6], title:'五所川原上 JR → 弘前', note:'15:22 到。' },
  { day:4, index:1, id:'d5-1', at:'09:50', alarms:[50,20], title:'弘前站上弘南线 → 平贺', note:'先看 JR 停没停。10:07 到，步行约 15 分钟到苹果温泉。' },
  { day:4, index:3, id:'d5-3', at:'11:58', alarms:[40,25], title:'平贺站上弘南线 → 弘前', note:'从苹果温泉步行约 15 分钟。12:14 到。' },
  { day:4, index:5, id:'d5-swans-1', at:'12:40', alarms:[20,10], tentative:true, title:'弘前站上 JR → 藤崎，看天鹅', note:'15:02 和 16:16 也开才去。12:59 到，第 3 站下。' },
  { day:4, index:9, id:'d5-swans-2', at:'15:02', alarms:[32,22], tentative:true, title:'藤崎站上 JR → 弘前', note:'从天鹅那边步行约 10 分钟。停了就看网站备选。' },
  { day:4, index:11, id:'d5-swans-3', at:'16:16', alarms:[25,11], title:'弘前站上 JR → 新青森', note:'先取行李。16:57 到。最晚坐这班。' },
  { day:4, index:13, id:'d5-7', at:'19:32', alarms:[40,20], title:'新青森上新干线 → 东京', note:'はやぶさ98号，指定席，22:52 到东京。不能错过。' },
];

export const reminders = anchors.map(anchor => {
  const start = Date.parse(days[anchor.day].full + 'T' + anchor.at + ':00+09:00');
  const event = days[anchor.day].events[anchor.index];
  return { id: 'd' + (anchor.day + 1) + '-' + anchor.index, ...anchor, start, place: event.place, backup: event.backup,
    leave: anchor.alarms.at(-1) };
});
// The last day has two calendar files: the rides that never changed, and the afternoon that was rearranged
// after the first file was shared.
export const swans = reminders.filter(r => r.id.startsWith('d5-swans'));
export const lastDay = reminders.filter(r => r.day === 4 && !swans.includes(r));
export const reminderFor = (day, index) => reminders.find(r => r.day === day && r.index === index);

const stamp = ms => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '');
const escape = text => text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
// RFC 5545 limits a line to 75 bytes, and a fold must not split a character.
function fold(line) {
  const encoder = new TextEncoder();
  const parts = [''];
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 73) { parts.push(''); size = 0; }
    parts[parts.length - 1] += char;
    size += bytes;
  }
  return parts.join('\r\n ');
}
const label = r => r.at + ' ' + r.title;
const length = 10 * 60000;

export function calendarFile(list = reminders) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//aomori-winter-journey//ZH', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const r of list) {
    lines.push('BEGIN:VEVENT', 'UID:' + r.id + (r.day >= 3 ? '-shrine' : '') + '@aomori-winter-journey', 'DTSTAMP:20261231T155000Z',
      'DTSTART:' + stamp(r.start), 'DTEND:' + stamp(r.start + length), 'SUMMARY:' + escape(label(r)),
      'LOCATION:' + escape(locations[r.place].query), 'DESCRIPTION:' + escape(r.note + '（日本时间）'));
    for (const minutes of r.alarms) {
      lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + escape(label(r)), 'TRIGGER:-PT' + minutes + 'M', 'END:VALARM');
    }
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

export const googleCalendar = r => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE', text: label(r), dates: stamp(r.start) + '/' + stamp(r.start + length),
  location: locations[r.place].query, details: r.note + '（日本时间）',
});
