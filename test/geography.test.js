import test from 'node:test';
import assert from 'node:assert/strict';
import { dayPath, duration, focusIndex, framePoints, landmarks, leg, paths, point } from '../src/geography.js';
import { schedules } from '../src/trip.js';
import { locations } from '../src/locations.js';

test('day overview focuses on the visit, not the incoming taxi',()=>{
  schedules.forEach((day,i)=>{
    const selected=day[focusIndex(i)];
    assert.equal(selected.kind,'visit');
    assert.equal(selected.end||selected.place,landmarks[i]);
    assert(dayPath(i).includes(landmarks[i]));
  });
});

test('each interval starts and ends at its own coordinates in longitude first order',()=>{
  schedules.forEach((list,i)=>list.forEach(event=>{
    const coords=framePoints(i,event);
    const origin=locations[event.place];
    assert.deepEqual(coords[0],[origin.lng,origin.lat]);
    assert.deepEqual(coords.at(-1),point(event.end||event.place));
    assert.equal(paths(i,event).filter(p=>p.active).length,event.end?1:0);
  }));
  assert.deepEqual(leg(schedules[3][5]),['appleLand','hiraka','hirosaki','castle']);
  assert.equal(paths(null).length,5);
  assert(!framePoints(null).some(([,y])=>y<40));
  assert(framePoints(4,schedules[4].at(-1)).length>2);
});

test('duration accounts for midnight, approximate arrivals and untimed stops',()=>{
  assert.equal(duration(schedules[2][7]),'40 分');
  assert.equal(duration(schedules[1].at(-1)),'');
  assert.equal(duration(schedules[3][2]),'');
  assert.equal(duration(schedules[4][6]),'约 35 分');
  assert.equal(duration(schedules[4].at(-1)),'3 小时 20 分');
});
