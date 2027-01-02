import test from 'node:test';
import assert from 'node:assert/strict';
import { appleLand, days, returnOptions, scenarios, sources } from '../src/itinerary.js';
import { restaurants } from '../src/restaurants.js';
import { dayRoutes, locations, routeLine } from '../src/locations.js';

test('the five fixed Japan dates and trip segments are present', () => {
  assert.deepEqual(days.map(({ full }) => full), ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
  assert.deepEqual(days.map(({ events }) => events.length), [9, 6, 9, 13, 10]);
  assert.match(days[0].events[0].time, /07:56.*11:11/);
  assert.equal(days[1].events.find((event) => event.summary.includes('Plan002')).time, '12:30 – 17:35');
  assert.equal(days[2].events.find((event) => event.title.includes('八甲田丸跨年')).time, '23:50 – 00:30');
  const lastDay = days[4].events;
  assert.equal(days[3].events.filter((event) => event.title.startsWith('暖炉列车')).length, 1);
  assert.ok(!lastDay.some((event) => /出租车|高山稻荷|暖炉/.test(event.title)));
  assert.equal(lastDay.at(-1).time, '19:32 – 22:52');
  assert.equal(lastDay.at(-1).title, 'はやぶさ98号');
  assert.ok(days.every(d => d.highlights.every(id => locations[id])));
});

test('maps, connections, and official sources remain linked to itinerary dates', () => {
  assert.equal(dayRoutes.length, days.length);
  for (const route of dayRoutes) {
    for (const id of route) assert.ok(locations[id], id);
    assert.ok(routeLine(route).every(([lat, lng]) => Number.isFinite(lat) && Number.isFinite(lng)));
  }
  assert.equal(dayRoutes[0][0], 'ueno');
  assert.equal(dayRoutes.at(-1).at(-1), 'tokyo');
  assert.deepEqual(returnOptions.slice(0, 2).map((option) => option.arrival), ['16:57', '13:42 / 14:25 / 16:09']);
  assert.ok(scenarios.every((scenario) => days[scenario.day]));
  assert.ok(sources.every((source) => new URL(source.url).protocol === 'https:'));
});

test('the shrine and the stove train come on New Year’s Day and the swans on the way home', () => {
  const visits = days[4].events.filter(({ kind }) => kind === 'visit');
  assert.deepEqual(visits.map(({ title, time }) => [title, time]), [[locations.swans.name, '13:10 – 14:40'], ['新青森站买伴手礼', '18:29 – 19:15']]);
  assert.ok(dayRoutes[3].includes('nakasato') && dayRoutes[3].includes('torii') && !dayRoutes[3].includes('appleLand') && dayRoutes[4].includes('swans'));
  // Each day has a way out when the storm stops the trains.
  for (const id of ['mai', 'stove']) assert.equal(scenarios.find((x) => x.id === id).day, 3);
  for (const id of ['swans', 'bath']) assert.equal(scenarios.find((x) => x.id === id).day, 4);
  assert.equal(new Set(scenarios.map((x) => x.id)).size, scenarios.length);
  assert.equal(locations.appleLand.query, appleLand.map);
});

test('the public site names no hotel, group size or booking', () => {
  const text = JSON.stringify([days, scenarios, returnOptions, locations, restaurants]);
  assert.doesNotMatch(text, /\bAPA\b|アパ|Art Hotel|アートホテル|\d ?人(?!气)|四人|四个人|已预约|已订/);
});
