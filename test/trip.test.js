import test from 'node:test';
import assert from 'node:assert/strict';
import { days, scenarios } from '../src/itinerary.js';
import { locations } from '../src/locations.js';
import { schedules, progress, tripDay, timeLabel, nearby, nearest, timeBudget } from '../src/trip.js';

const at = (day,time) => Date.parse(days[day].full+'T'+time+':00+09:00');
test('all events share valid places, navigable endpoints and backup references',()=>{
  for (const day of schedules) {
    let prev = 0;
    for (const e of day) {
      if (e.start) {
        assert.ok(e.start>=prev);
        prev=e.start;
      }
      assert.ok(e.place);
      if (e.departure) assert.ok(e.end);
      for (const key of [e.place,e.end,e.explore,e.alternative,...(e.via||[])].filter(Boolean)) {
        assert.ok(locations[key]?.query && locations[key].text, key);
      }
      if (e.backup) assert.ok(e.backup==='return' || scenarios.some(s=>s.id===e.backup));
    }
  }
});

test('Japan clock keeps the boat countdown and shrine together across midnight',()=>{
  assert.equal(tripDay(at(0,'00:00')-1),-1);
  const after=at(3,'00:15');
  assert.equal(tripDay(after),2);
  const p=progress(2,after);
  assert.equal(p.current.place,'ship');
  assert.equal(p.next.place,'shrine');
  assert.equal(p.current.endTime,at(3,'00:30'));
  assert.equal(tripDay(at(3,'08:55')),3);
  assert.equal(tripDay(at(4,'23:59')+60000),5);
});

test('next departures respect transfer windows and two candidate trains',()=>{
  const p=progress(1,at(1,'17:45'));
  assert.equal(p.free,40);
  assert.equal(p.anchor,'shichinohe');
  assert.equal(timeLabel(p.departure),'18:25');
  assert.equal(timeLabel(progress(1,at(1,'19:01')).departure),'19:17');
  assert.equal(progress(4,at(4,'14:21')).remaining,12);
  assert.equal(progress(4,at(4,'14:21')).free,12);
});

test('manual progress survives a missed connection without shifting the booking',()=>{
  const now=at(4,'14:49');
  const p=progress(4,now,9);
  assert.equal(p.index,9);
  assert.equal(p.remaining,-16);
  assert.equal(p.transport.backup,'return');
  assert.equal(p.free,0);
  assert.equal(progress(4,now).manual,false);
  assert.equal(progress(4,at(4,'18:52')).departure,at(4,'19:32'));
  assert.equal(schedules[4].at(-1).endTime,at(4,'22:52'));
});

test('forty minutes at Shin-Aomori allows shopping, not a full dinner or a detour',()=>{
  const now=at(4,'18:52');
  const p=progress(4,now);
  const here=locations.shinAomori;
  assert.equal(nearest(here),'shinAomori');
  assert.equal(timeBudget(p,here),40);
  assert.equal(timeBudget(p,locations.aomori),0);
  const places=nearby(here,p.free,now);
  assert.deepEqual(places.map(x=>x.id),['shun']);
  assert.ok(places.every(x=>x.total<=40));
  assert.equal(nearby(here,10,now).length,0);
});

test('holiday exclusions, lunch before the tour, and transfers',()=>{
  const list=(id,min,when)=>nearby(locations[id],min,when).map(p=>p.id);
  assert.ok(!list('harbor',120,at(2,'14:38')).some(id=>['aspam','nebuta'].includes(id)));
  assert.ok(list('shichinohe',97,at(1,'10:53')).includes('ema'));
  assert.ok(!list('shichinohe',40,at(1,'11:50')).includes('ema'));
  assert.deepEqual(list('goshogawara',12,at(4,'14:21')),[]);
});
