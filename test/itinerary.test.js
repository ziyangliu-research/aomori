import test from 'node:test';
import assert from 'node:assert/strict';
import { appleLand, days, stays, returnOptions, scenarios, tasks, sources } from '../src/itinerary.js';
import { dayRoutes, locations, routeLine } from '../src/locations.js';

test('the five fixed Japan dates and trip segments are present', () => {
  assert.deepEqual(days.map(({ full }) => full), ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
  assert.deepEqual(days.map(({ events }) => events.length), [9, 6, 9, 11, 11]);
  assert.match(days[0].events[0].time, /07:56.*11:11/);
  assert.equal(days[1].events.find((event) => event.summary.includes('Plan002')).time, '12:30 – 17:35');
  assert.equal(days[2].events.find((event) => event.title.includes('八甲田丸跨年')).time, '23:50 – 00:30');
  const lastDay = days[4].events;
  assert.equal(lastDay.filter((event) => event.title.startsWith('暖炉列车')).length, 2);
  assert.ok(!lastDay.some((event) => /出租车|高山稻荷/.test(event.title)));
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

test('New Year’s Day keeps the bath and Hirosaki, without the trip to the swans', () => {
  const visits = days[3].events.filter(({ kind }) => kind === 'visit');
  assert.deepEqual(visits.map(({ title }) => title), [appleLand.name, '弘前城、弘前公园', '弘前公园冬樱点灯']);
  assert.deepEqual(visits.map(({ time }) => time), ['11:25 – 12:30', '15:30 – 16:30', '16:30 – 17:30']);
  assert.ok(!dayRoutes[3].includes('swans') && !dayRoutes[4].includes('torii'));
  assert.equal(locations.appleLand.query, appleLand.map);
  assert.ok(tasks.some(({ id }) => id === 'apple-land-day-use'));
});
