import test from 'node:test';
import assert from 'node:assert/strict';
import { days } from '../src/itinerary.js';
import { schedules, progress, timeLabel } from '../src/trip.js';
import { reminders, calendarFile, googleCalendar } from '../src/reminders.js';
import { planDay, activeStops, encodePlan, decodePlan, cleanPlan, describePlan, leaveAdvice, isFixed } from '../src/plan.js';
import { understand, minutesIn } from '../src/voice.js';
import { locations } from '../src/locations.js';

const at = (day,time) => Date.parse(days[day].full+'T'+time+':00+09:00');

test('every timed departure has a reminder that agrees with the itinerary',()=>{
  for (const r of reminders) {
    const event = schedules[r.day][r.index];
    if (!r.tentative) assert.equal(event.start, r.start, r.id);
    assert.ok(r.alarms[0] > r.alarms[1]);
    assert.ok(googleCalendar(r).startsWith('https://calendar.google.com/'));
  }
  for (const [day,list] of schedules.entries()) for (const e of list) {
    // The bus drops the group at the waiting taxi, so that ride needs no alarm of its own.
    if (e.departure && e.start && !e.estimated && !(day===4 && e.index===4)) {
      assert.ok(reminders.some(r=>r.day===day && r.index===e.index), day+'-'+e.index+' '+e.title);
    }
  }
});

test('the calendar file is valid for phones and carries two alarms per departure',()=>{
  const file = calendarFile();
  const lines = file.split('\r\n');
  assert.equal(lines[0],'BEGIN:VCALENDAR');
  assert.equal(lines.at(-2),'END:VCALENDAR');
  assert.ok(lines.every(line=>Buffer.byteLength(line)<=75));
  assert.equal(file.match(/BEGIN:VEVENT/g).length, reminders.length);
  assert.equal(file.match(/BEGIN:VALARM/g).length, reminders.length*2);
  assert.match(file,/DTSTART:20261228T225600Z/);
  assert.match(file,/DTSTART:20270102T103200Z/);
  assert.equal(new Set(file.match(/UID:.*/g)).size, reminders.length);
});

test('an unchanged plan keeps the published times',()=>{
  days.forEach((_,day)=>{
    for (const [i,e] of planDay(day).entries()) {
      assert.equal(e.time, schedules[day][i].time);
      assert.ok(!e.risk && !e.dropped && !e.moved);
    }
  });
});

test('delays move flexible stops and never move a departure',()=>{
  const list = planDay(0,{late:[{from:3,min:20}]});
  assert.equal(list[3].time,'13:00 – 14:20');
  assert.equal(list[4].time,'14:20 – 15:20');
  assert.equal(list[8].time,'18:00 以后');
  const mountain = planDay(2,{late:[{from:1,min:60}]});
  assert.equal(timeLabel(mountain[1].endTime),'13:18');
  assert.ok(mountain[1].clipped);
  assert.equal(mountain[2].time, schedules[2][2].time);
  const bus = planDay(4,{late:[{from:1,min:30}]});
  assert.ok(bus[3].risk);
  assert.equal(bus[3].start, schedules[4][3].start);
});

test('skipping a stop absorbs the delay and progress passes over it',()=>{
  const list = planDay(0,{late:[{from:3,min:30}],skip:[4]});
  assert.ok(list[4].skipped);
  assert.equal(list[5].time,'15:00 – 15:30');
  const state = progress(0,at(0,'14:10'),null,activeStops(list));
  assert.equal(state.index,3);
  assert.equal(state.next.index,5);
});

test('replaced stops use the new place and shared links survive a round trip',()=>{
  const plan = {0:{skip:[6],swap:{3:{place:'uto'},4:{title:'路边的小店 <b>'}},late:[{from:3,min:15}]}};
  const link = 'https://example.org/#plan-'+encodePlan(plan);
  assert.deepEqual(decodePlan(link),cleanPlan(plan));
  const list = planDay(0,decodePlan(link)[0]);
  assert.equal(list[3].title,locations.uto.name);
  assert.equal(list[4].spot.query,'路边的小店 <b>');
  assert.equal(describePlan(plan).length,4);
});

test('a damaged or hostile link cannot skip a train or add bad values',()=>{
  assert.equal(decodePlan('#plan-%%%'),null);
  assert.equal(decodePlan('hello'),null);
  assert.ok(isFixed(4,13));
  assert.deepEqual(cleanPlan({4:{skip:[13,99,'x'],swap:{13:{title:'x'},'__proto__x':{title:'y'}},late:[{from:1,min:9999},{from:0,min:-5}]},9:{skip:[1]}}),{});
});

test('leaving time follows the distance to the platform and stays earlier than the usual margin',()=>{
  const r = reminders.find(x=>x.id==='d5-13');
  assert.equal(timeLabel(leaveAdvice(r).at),'19:12');
  assert.equal(timeLabel(leaveAdvice(r,locations.shinAomori).at),'19:12');
  const far = leaveAdvice(r,locations.aomori);
  assert.ok(!far.trip.walking && far.at < r.start-20*60000);
  assert.equal(leaveAdvice(r,locations.tokyo).trip,undefined);
});

test('spoken Chinese maps to one clear action',()=>{
  for (const [text,type] of [['下一班车几点','departure'],['还有多久','departure'],['来得及吗','departure'],['我们晚了二十分钟','late'],
    ['车晚点了','late'],['今天晚上去哪','now'],['跳过这个','skip'],['这个不去了','skip'],['导航','navigate'],['带我去弘前城','navigate'],['错过车了','backup'],
    ['到了','done'],['下一项','done'],['饿了','food'],['现在干什么','now'],['撤销','undo'],['嗯','unknown'],['不要跳过','unknown'],['先不推迟','unknown']]) assert.equal(understand(text).type,type,text);
  assert.equal(understand('我们晚了二十分钟').min,20);
  assert.equal(understand('多待半小时').min,30);
  assert.equal(understand('带我去弘前城').place,'castle');
  assert.deepEqual(['十五分钟','25分','一刻钟','两个小时','一个半小时'].map(minutesIn),[15,25,15,120,90]);
});
