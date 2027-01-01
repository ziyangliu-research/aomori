import test from 'node:test';
import assert from 'node:assert/strict';
import { ideas, replaceable, suggest } from '../src/ideas.js';
import { locations } from '../src/locations.js';
import { days } from '../src/itinerary.js';
import { progress, tripDay } from '../src/trip.js';
import { planDay, activeStops } from '../src/plan.js';
import { reminders } from '../src/reminders.js';
import { understand } from '../src/voice.js';

const lists = days.map((_, i) => planDay(i));
const when = text => Date.parse(text + ':00+09:00');
function ask(text, position) {
  const now = when(text);
  const day = tripDay(now);
  const active = progress(day, now, null, activeStops(lists[day]));
  const ride = reminders.find(r => r.start > now);
  return { ...suggest({ now, active, lists, ride, position }), active, ride };
}
const names = result => result.rows.map(r => r.place);

test('every idea is a known place with hours for each day and a source', () => {
  for (const idea of ideas) {
    assert.ok(locations[idea.place], idea.place);
    assert.equal(idea.hours.length, days.length);
    for (const h of idea.hours) assert.match(h ?? '00:00–00:00', /^\d\d:\d\d–\d\d:\d\d$/);
    assert.ok(idea.source || locations[idea.place].kind === 'hotel', idea.place);
  }
});

test('suggestions always leave time for the next fixed departure', () => {
  for (let now = when('2026-12-29T00:00'); now < when('2027-01-02T19:30'); now += 10 * 60000) {
    const day = tripDay(now);
    const active = progress(day, now, null, activeStops(lists[day]));
    const ride = reminders.find(r => r.start > now);
    const { rows } = suggest({ now, active, lists, ride });
    assert.ok(rows.length <= 3);
    for (const r of rows) {
      assert.ok(r.until <= ride.start - ride.leave * 60000, r.place);
      assert.ok(r.until - r.start >= r.stay * 60000, r.place);
      assert.ok(r.hours[day], r.place);
    }
  }
});

test('closed places are left out and unconfirmed ones are marked', () => {
  const eve = ask('2026-12-31T14:45');
  assert.ok(names(eve).includes('lovina'));
  for (const closed of ['nebuta', 'aspam', 'shipInside']) assert.ok(!names(eve).includes(closed), closed);
  assert.equal(eve.rows.filter(r => r.unsure).length <= 1, true);
  for (const r of eve.rows) if (r.place === 'factory') assert.equal(r.unsure, true);
});

test('works without a position and uses the arrival station while on a train', () => {
  const evening = ask('2026-12-30T19:30');
  assert.ok(evening.rows.length >= 2);
  const riding = ask('2026-12-29T09:00');
  assert.equal(riding.arriving, true);
  assert.ok(riding.rows.length > 0);
  assert.ok(riding.rows.every(r => r.start >= when('2026-12-29T11:11')));
  assert.equal(ask('2026-12-29T00:50').rows.length, 0);
  assert.equal(ask('2027-01-02T09:30').rows.length, 0);
  // On the guided tour there is nothing to choose.
  assert.equal(ask('2026-12-30T15:00').rows.length, 0);
});

test('an idea only replaces a flexible stop', () => {
  assert.equal(replaceable(ask('2026-12-31T15:00').active).title, '青森市区自由活动');
  assert.equal(replaceable(ask('2026-12-30T13:00').active), null);
  assert.equal(understand('不知道去哪了').type, 'ideas');
  assert.equal(understand('有什么推荐').type, 'ideas');
});

test('the snowstorm plan leaves enough time before every ride', () => {
  assert.deepEqual(reminders.filter(r => r.day === 3).map(r => [r.at, r.place]), [['07:53', 'aomori'], ['09:45', 'goshogawara'], ['13:37', 'nakasato'], ['14:33', 'goshogawara']]);
  assert.deepEqual(reminders.filter(r => r.day === 4).map(r => r.at), ['09:50', '11:58', '12:40', '15:02', '16:16', '19:32']);
  const routes = [lists, lists.map((list, day) => day === 4 ? planDay(4, { skip: [list.find(e => e.gate).index] }) : list)];
  for (const route of routes) for (const ride of reminders.filter(r => r.day >= 3 && !route[r.day][r.index].skipped)) {
    const list = activeStops(route[ride.day]);
    const at = list.findIndex(e => e.index === ride.index);
    assert.ok(list[at].fixed);
    const before = list[at - 1];
    // The stove train and the JR station at Goshogawara stand next to each other.
    assert.ok(before.endTime <= ride.start - ride.leave * 60000 || (before.end || before.place) === ride.place
      || before.end === 'tsugaru' && ride.place === 'goshogawara', ride.at);
  }
});
