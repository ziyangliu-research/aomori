import test from 'node:test';
import assert from 'node:assert/strict';
import { days } from '../src/itinerary.js';
import { locations } from '../src/locations.js';
import { restaurants, foodAreas } from '../src/restaurants.js';
import { diningList, service } from '../src/dining.js';

const ids=Object.keys(restaurants);
const list=(area,date,sort,meal)=>diningList({origin:locations[area],date,sort,meal});

test('restaurants share one record with the map and usable dining metadata',()=>{
  for(const [id,item] of Object.entries(restaurants)) {
    assert.equal(locations[id],item);
    assert.equal(item.kind,'food');
    assert.ok(foodAreas[item.area] && locations[item.area]);
    assert.ok(item.name && item.text && item.address && item.query.includes(item.name));
    assert.ok(item.lat>40 && item.lat<42 && item.lng>140 && item.lng<142);
    assert.ok(item.budget[0]>0 && item.budget[0]<item.budget[1]);
    if(item.hours || item.annual) assert.ok(item.source);
    for(const url of [item.url,item.source,item.menuSource].filter(Boolean)) assert.ok(new URL(url).hostname);
    for(const day of days) assert.ok(service(item,day.full).label);
  }
  assert.deepEqual(new Set(Object.values(restaurants).map(r=>r.area)),new Set(Object.keys(foodAreas)));
});

test('only dining stops link to food, including lunch during the Apple Land transfer',()=>{
  const meals=days.flatMap(d=>d.events).filter(e=>e.dining);
  assert.equal(meals.length,7);
  assert.ok(meals.every(e=>foodAreas[e.dining.area] && (e.kind==='food' || e.summary.includes('午餐'))));
  assert.ok(days.every(day=>day.events.every(e=>!e.explore)));
  assert.equal(days[2].events[4].dining.area,'aomori');
  assert.equal(days[3].events.at(-1).dining.area,'hirosaki');
});

test('the three sorts retain distant and closed listings regardless of transfer time',()=>{
  for(const sort of ['mixed','worth','distance']) {
    const rows=list('shinAomori','2027-01-02',sort);
    assert.deepEqual(new Set(rows.map(row=>row.id)),new Set(ids));
    assert.ok(rows.some(row=>row.meters>20000));
    assert.ok(rows.find(row=>row.id==='pure').info.closed);
    if(sort==='distance') assert.ok(rows.every((row,i)=>!i||rows[i-1].meters<=row.meters));
    if(sort==='worth') assert.ok(rows.every((row,i)=>!i||rows[i-1].worth>=row.worth));
    if(sort==='mixed') assert.equal(rows[0].id,'fish');
  }
});

test('normal hours and regular days off never become special holiday confirmations',()=>{
  assert.match(service(restaurants.onishi,'2026-12-31').label,/常规/);
  const regular={...restaurants.nokke,notices:undefined};
  assert.ok(service(regular,'2026-12-29').regularOff);
  assert.ok(!service(regular,'2026-12-29').closed);
  assert.equal(service(restaurants.nokke,'2026-12-29').hours,'07:00–16:00');
  assert.ok(service(restaurants.nokke,'2027-01-01').closed);
  assert.ok(service(restaurants.ema,'2026-12-31').closed);
  assert.ok(service(restaurants.kadare,'2027-01-01').closed);
  assert.match(service(restaurants.plum,'2026-12-31').label,/15:00/);
  assert.match(service(restaurants.fish,'2027-01-02').label,/待查/);
  const example={...restaurants.nokke,notices:{'2026-12-29':{hours:'08:00–13:00',url:'https://example.org/'}}};
  assert.equal(service(example,'2026-12-29').hours,'08:00–13:00');
});

test('local meal suggestions change by area, date and service period',()=>{
  assert.equal(list('shichinohe','2026-12-30','mixed','lunch')[0].id,'ema');
  const aomori=list('aomori','2026-12-31','mixed','dinner').map(r=>r.id);
  assert.ok(aomori.indexOf('hana')<aomori.indexOf('nokke'));
  const hirosaki=list('hirosaki','2027-01-01','mixed','dinner').map(r=>r.id);
  assert.ok(hirosaki.indexOf('tsune')<hirosaki.indexOf('kadare'));
});
