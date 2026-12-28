import test from 'node:test';
import assert from 'node:assert/strict';
import { appleLand, days, stays, returnOptions, scenarios, tasks, sources } from '../src/itinerary.js';
import { dayRoutes, locations, routeLine } from '../src/locations.js';

test('the five fixed Japan dates and trip segments are present', () => {
  assert.deepEqual(days.map(({ full }) => full), ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
  assert.deepEqual(days.map(({ events }) => events.length), [9, 6, 9, 13, 14]);
  assert.match(days[0].events[0].time, /07:56.*11:11/);
  assert.equal(days[1].events.find((event) => event.summary.includes('Plan002')).time, '12:30 – 17:35');
  assert.equal(days[2].events.find((event) => event.title.includes('八甲田丸跨年')).time, '23:50 – 00:30');
  const lastDay = days[4].events;
  assert.ok(!lastDay.find((event) => event.title.includes('市浦庁舎')).status?.includes('pending'));
  assert.ok(lastDay.find((event) => event.title.includes('しらかみ2号')).status.includes('reserved'));
  const taxis = lastDay.filter((event) => event.title.startsWith('出租车'));
  assert.equal(taxis.length, 2);
  assert.ok(taxis.every((event) => event.status.includes('pending')));
  assert.equal(lastDay.at(-1).time, '19:32 – 22:52');
  assert.equal(lastDay.at(-1).title, 'はやぶさ98号');
  assert.ok(days.every(d => d.highlights.every(id => locations[id])));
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

test('New Year’s Day starts at Apple Land and reaches the swans before closing', () => {
  const visits = days[3].events.filter(({ kind }) => kind === 'visit');
  assert.deepEqual(visits.map(({ title }) => title), [
    appleLand.name, '弘前城、弘前公园', '白鳥ふれあい広場', '弘前公园冬樱点灯',
  ]);
  assert.deepEqual(visits.map(({ time }) => time), ['10:00 – 11:15', '12:30 – 13:30', '14:40 – 15:35', '16:30 – 18:00']);
  assert.deepEqual(dayRoutes[3].filter((stop) => ['appleLand', 'castle', 'swans', 'blossoms'].includes(stop)), [
    'appleLand', 'castle', 'swans', 'blossoms',
  ]);
  assert.equal(locations.appleLand.query, appleLand.map);
  assert.ok(tasks.some(({ id }) => id === 'apple-land-day-use'));
});
