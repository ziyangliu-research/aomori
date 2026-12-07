import test from 'node:test';
import assert from 'node:assert/strict';
import { days, guides, stays, returnOptions, scenarios, tasks, sources } from '../src/itinerary.js';
import { dayRoutes, locations, routeLine } from '../src/locations.js';

test('the five fixed Japan dates and trip segments are present', () => {
  assert.deepEqual(days.map(({ full }) => full), ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
  assert.deepEqual(days.map(({ events }) => events.length), [9, 6, 9, 10, 14]);
  assert.match(days[0].events[0].time, /07:56.*11:11/);
  assert.equal(days[1].events.find((event) => event.summary.includes('Plan002')).time, '12:30 – 17:35');
  assert.equal(days[2].events.find((event) => event.title.includes('カウントダウン')).time, '23:50 – 00:30');
  const newYearVisits = days[3].events.filter((event) => /白鳥|ライトアップ/.test(event.title));
  assert.deepEqual(newYearVisits.map((event) => event.time), ['13:10 – 14:15', '16:30 – 18:00']);
  const lastDay = days[4].events;
  assert.ok(lastDay.find((event) => event.title.includes('市浦庁舎')).status.includes('pending'));
  assert.equal(lastDay.filter((event) => event.title.startsWith('出租车')).length, 2);
  assert.equal(lastDay.at(-1).time, '19:32 – 22:52');
  assert.equal(lastDay.at(-1).title, 'はやぶさ98号');
  assert.equal(guides.length, 5);
  assert.deepEqual(stays.map((stay) => stay.nights), ['3 晚', '1 晚']);
});

test('maps, connections, and official sources remain linked to itinerary dates', () => {
  assert.equal(dayRoutes.length, days.length);
  for (const route of dayRoutes) {
    for (const id of route) assert.ok(locations[id], id);
    assert.ok(routeLine(route).every(([lat, lng]) => Number.isFinite(lat) && Number.isFinite(lng)));
  }
  assert.equal(dayRoutes[0][0], 'ueno');
  assert.equal(dayRoutes.at(-1).at(-1), 'tokyo');
  assert.deepEqual(returnOptions.slice(0, 2).map((option) => option.arrival), ['16:09', '18:13']);
  assert.ok(scenarios.every((scenario) => days[scenario.day]));
  assert.equal(new Set(tasks.map((task) => task.id)).size, tasks.length);
  assert.ok(sources.every((source) => new URL(source.url).protocol === 'https:'));
});
