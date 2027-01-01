import { locations } from './locations.js';
import { schedules, distance, timeLabel } from './trip.js';
import { reminderFor } from './reminders.js';

// On-the-day changes sit on top of the published itinerary: { skip:[index], swap:{index:{title,place}}, late:[{from,min}] }.
// Booked departures never move. Only the flexible stops between them do.
// A day can hold two routes. `outing` stops count by default. Skipping the `gate` ride, which opens the outing,
// hides them and shows the `instead` stops. `ask` stops are where the group finds out which route works.
const minute = 60000;
const timed = (day, e) => e.departure && e.start !== null && !e.estimated;
export const isFixed = (day, index) => {
  const r = reminderFor(day, index);
  return timed(day, schedules[day][index]) || (!!r && !r.tentative);
};
export const canSwap = e => !e.fixed && e.kind !== 'transport';

export const switchRoute = day => {
  const gate = schedules[day].findIndex(e => e.gate);
  return c => ({ ...c, skip: c.skip.includes(gate) ? c.skip.filter(i => i !== gate) : [...c.skip, gate] });
};

export function planDay(day, changes = {}) {
  const list = schedules[day].map(e => ({ ...e, fixed: isFixed(day, e.index) }));
  const gate = list.find(e => e.gate);
  const stayed = !!gate && !!changes.skip?.includes(gate.index);
  for (const e of list) {
    if (e.outing ? stayed : e.instead && !stayed) e.hidden = e.skipped = true;
    if (gate && (e.ask || e.gate || e.instead)) e.choice = stayed ? gate.gate.yes : gate.gate.no;
  }
  const late = index => (changes.late || []).filter(x => x.from === index).reduce((sum, x) => sum + x.min, 0) * minute;
  const leaveBy = index => {
    const next = list.find(e => e.fixed && !e.hidden && e.index > index);
    return next ? next.start - (reminderFor(day, next.index)?.leave ?? 5) * minute : Infinity;
  };
  let busyUntil = -Infinity;
  for (const e of list) {
    if (e.hidden) continue;
    const swap = !e.fixed && changes.swap?.[e.index];
    if (swap && canSwap(e)) {
      const known = locations[swap.place];
      Object.assign(e, { title: known ? known.name : swap.title, summary: '临时改的地方，原计划 ' + e.title,
        detail: known?.text || '', place: known ? swap.place : e.place, spot: known ? null : { name: swap.title, query: swap.title },
        kind: known?.kind === 'food' ? 'food' : 'visit', swapped: true, status: [], price: null, phone: known?.phone || null,
        url: known?.url || null, backup: null, dining: null, alternative: null });
    }
    if (!e.fixed && changes.skip?.includes(e.index)) { e.skipped = true; continue; }
    if (e.start === null) continue;
    const extra = late(e.index);
    if (e.fixed) {
      if (busyUntil > e.start) e.risk = true;
      if (extra) e.late = extra / minute;
      busyUntil = (e.endTime ?? e.start) + extra;
      continue;
    }
    const push = Math.max(0, busyUntil - e.start);
    if (push || extra) {
      const duration = e.endTime === null ? null : e.endTime - e.start;
      const limit = Math.max(leaveBy(e.index), e.endTime ?? e.start);
      const start = e.start + push;
      if (push && start >= limit) { e.dropped = true; continue; }
      let end = duration === null ? null : start + duration + extra;
      if (end > limit) { end = limit; e.clipped = true; }
      if (start !== e.start || end !== e.endTime) {
        e.time = timeLabel(start) + (end === null ? e.time.replace(/^[\d:]+/, '') : ' – ' + timeLabel(end));
        e.moved = true;
      }
      if (e.secondDeparture) e.secondDeparture += push;
      e.start = start;
      e.endTime = end;
    }
    busyUntil = Math.max(busyUntil, e.endTime ?? e.start + extra);
  }
  return list;
}
export const activeStops = list => list.filter(e => !e.skipped && !e.dropped);

// Rough door-to-platform time on snow. Straight-line distance, so it is shown as an estimate.
export function travel(from, to) {
  const meters = distance(from, to);
  const walking = meters <= 2500;
  return { meters, walking, minutes: Math.ceil(walking ? meters * 1.35 / 55 : 8 + meters * 1.4 / 450) };
}
export function leaveAdvice(reminder, position) {
  const usual = reminder.start - reminder.leave * minute;
  if (!position) return { at: usual };
  const trip = travel(position, locations[reminder.place]);
  // Far away from the region, a straight-line guess would mislead.
  if (trip.meters > 60000) return { at: usual };
  return { at: Math.min(usual, reminder.start - (trip.minutes + 8) * minute), trip };
}

const size = 12;
export function cleanPlan(value) {
  const plan = {};
  if (!value || typeof value !== 'object') return plan;
  for (const [key, c] of Object.entries(value)) {
    const day = Number(key);
    if (!schedules[day] || !c || typeof c !== 'object') continue;
    const valid = i => Number.isInteger(i) && !!schedules[day][i];
    const skip = [...new Set(Array.isArray(c.skip) ? c.skip : [])].filter(i => valid(i) && (!isFixed(day, i) || !!schedules[day][i].gate));
    const late = (Array.isArray(c.late) ? c.late : []).slice(0, size)
      .filter(x => x && valid(x.from) && Number.isInteger(x.min) && x.min > 0 && x.min <= 240).map(({ from, min }) => ({ from, min }));
    const swap = {};
    for (const [i, s] of Object.entries(c.swap && typeof c.swap === 'object' ? c.swap : {})) {
      const index = Number(i);
      if (!valid(index) || !canSwap({ ...schedules[day][index], fixed: isFixed(day, index) }) || !s) continue;
      if (typeof s.place === 'string' && Object.hasOwn(locations, s.place)) swap[index] = { place: s.place };
      else if (typeof s.title === 'string' && s.title.trim()) swap[index] = { title: s.title.trim().slice(0, 40) };
    }
    if (skip.length || late.length || Object.keys(swap).length) plan[day] = { skip, swap, late };
  }
  return plan;
}

export function encodePlan(plan) {
  const bytes = new TextEncoder().encode(JSON.stringify(cleanPlan(plan)));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodePlan(text) {
  const code = /plan-([\w-]+)/.exec(text)?.[1];
  if (!code) return null;
  try {
    const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    return cleanPlan(JSON.parse(new TextDecoder().decode(bytes)));
  } catch { return null; }
}
export function describePlan(plan) {
  return Object.entries(plan).flatMap(([day, c]) => {
    const list = schedules[day];
    return [
      ...c.skip.map(i => ({ day: Number(day), text: list[i].gate?.no || '跳过 ' + list[i].title })),
      ...Object.entries(c.swap).map(([i, s]) => ({ day: Number(day), text: list[i].title + ' 换成 ' + (locations[s.place]?.name || s.title) })),
      ...c.late.map(x => ({ day: Number(day), text: list[x.from].title + ' 晚 ' + x.min + ' 分钟' })),
    ];
  });
}
