import test from 'node:test';
import assert from 'node:assert/strict';
import { days, scenarios } from '../src/itinerary.js';
import { activeStops, planDay, switchRoute } from '../src/plan.js';
import { locations } from '../src/locations.js';
import { schedules, progress, timelinePosition, departureClock, tripDay, timeLabel, nearest } from '../src/trip.js';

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
      for (const key of [e.place,e.end,e.dining?.area,e.alternative,...(e.via||[])].filter(Boolean)) {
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
  assert.equal(timeLabel(progress(1,at(1,'19:01')).departure),'19:10');
  assert.equal(progress(3,at(3,'14:21')).remaining,12);
  assert.equal(progress(3,at(3,'14:21')).free,12);
});

test('manual progress survives a missed connection without shifting the booking',()=>{
  const now=at(4,'16:32');
  // The route without the swan outing, where everyone stays in Hirosaki until 16:16.
  const list=activeStops(planDay(4,switchRoute(4)({skip:[],swap:{},late:[]})));
  const p=progress(4,now,7,list);
  assert.equal(p.index,7);
  assert.equal(p.remaining,-16);
  assert.equal(p.transport.backup,'return');
  assert.equal(p.free,0);
  assert.equal(progress(4,now).manual,false);
  assert.equal(progress(4,at(4,'18:52')).departure,at(4,'19:32'));
  assert.equal(schedules[4].at(-1).endTime,at(4,'22:52'));
});

test('the final connection still has forty minutes at 18:52',()=>{
  const p=progress(4,at(4,'18:52'));
  assert.equal(nearest(locations.shinAomori),'shinAomori');
  assert.equal(p.remaining,40);
  assert.equal(p.transport.title,'はやぶさ98号');
});

test('clock marker follows the Japanese timetable across gaps, midnight and untimed transfers',()=>{
  assert.equal(timelinePosition(4,at(4,'08:44')),null);
  assert.equal(timelinePosition(3,at(3,'00:15')),null);
  assert.deepEqual(timelinePosition(2,at(3,'00:10')), {index:7,fraction:0.5});
  assert.deepEqual(timelinePosition(3,at(3,'07:53')), {index:1,fraction:0});
  assert.deepEqual(timelinePosition(4,at(4,'09:50')), {index:1,fraction:0});
  assert.deepEqual(timelinePosition(4,at(4,'23:30')), {index:13,fraction:1});
  assert.equal(timelinePosition(4,at(4,'09:26')).fraction,41/65);
});

test('countdown rounds to the next second without rolling over at one hour',()=>{
  const departure = at(4,'19:32');
  assert.equal(departureClock(departure,at(4,'18:32')), '01:00:00');
  assert.equal(departureClock(departure,departure-1), '00:01');
  assert.equal(departureClock(departure,departure+1), '00:00');
});
