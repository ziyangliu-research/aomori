import React, { useEffect, useRef } from 'react';
import coast from './japan-coast.json';
import { dayRoutes, locations, routeLine } from './locations.js';
import { canAnimate } from './motion.js';

// A tilted dot relief of Aomori, drawn from the bundled coastline.
// Units are kilometres around ORIGIN. Peak positions and heights are real, slopes are stylised.
const ORIGIN = { lat: 40.8, lng: 140.7 };
const KM = 111.2;
const flatten = Math.cos(ORIGIN.lat * Math.PI / 180);
const toKm = (lat, lng) => [(lng - ORIGIN.lng) * flatten * KM, (lat - ORIGIN.lat) * KM];
const EXTENT = { west: -95, east: 90, south: -72, north: 90 };
const STEP = 1.55;
const peaks = [
  [40.6588, 140.8773, 1.58, 8.5], // 八甲田大岳
  [40.6559, 140.3031, 1.62, 5.5], // 岩木山
  [40.4990, 140.0180, 1.25, 13],  // 白神山地
  [41.2790, 141.1210, 0.88, 6],   // 釜臥山
].map(([lat, lng, height, spread]) => [...toKm(lat, lng), height, spread]);
const [lakeX, lakeY] = toKm(40.465, 140.88); // 十和田湖

const elevation = (x, y) => peaks.reduce((sum, [px, py, height, spread]) =>
  sum + height * Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * spread * spread)), 0);

const shores = coast.coordinates.map(([ring]) => ring.map(([lng, lat]) => toKm(lat, lng)))
  .filter(ring => ring.some(([x, y]) => x > EXTENT.west && x < EXTENT.east && y > EXTENT.south && y < EXTENT.north));

// Scanline fill: each row only visits the land between two shore crossings.
let relief;
function dots() {
  if (relief) return relief;
  relief = [];
  let row = 0;
  for (let y = EXTENT.south; y < EXTENT.north; y += STEP * .87, row++) {
    for (const ring of shores) {
      const cuts = [];
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [ax, ay] = ring[j], [bx, by] = ring[i];
        if ((ay > y) !== (by > y)) cuts.push(ax + (y - ay) / (by - ay) * (bx - ax));
      }
      cuts.sort((a, b) => a - b);
      for (let k = 0; k + 1 < cuts.length; k += 2) {
        const offset = (row % 2) * STEP / 2;
        for (let n = Math.ceil((Math.max(cuts[k], EXTENT.west) - offset) / STEP); ; n++) {
          const x = n * STEP + offset;
          if (x > Math.min(cuts[k + 1], EXTENT.east)) break;
          if (Math.hypot(x - lakeX, y - lakeY) > 5) relief.push([x, y, elevation(x, y)]);
        }
      }
    }
  }
  return relief;
}

const paths = dayRoutes.map(route => {
  const seen = new Set();
  const legs = [];
  route.slice(1).forEach((id, i) => {
    const key = [route[i], id].sort().join();
    if (seen.has(key)) return;
    seen.add(key);
    const line = routeLine([route[i], id]).map(([lat, lng]) => toKm(lat, lng));
    const fine = [];
    line.slice(1).forEach(([bx, by], n) => {
      const [ax, ay] = line[n];
      const parts = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 2));
      for (let s = n ? 1 : 0; s <= parts; s++) {
        const x = ax + (bx - ax) * s / parts, y = ay + (by - ay) * s / parts;
        if (y > EXTENT.south) fine.push([x, y, elevation(x, y) + .12]);
      }
    });
    if (fine.length > 1) legs.push(fine);
  });
  return legs;
});

const view = (lat, lng, span, yaw) => { const [x, y] = toKm(lat, lng); return { x, y, span, yaw }; };
const views = [
  view(40.83, 140.74, 78, -.12), view(40.68, 140.96, 74, .16), view(40.745, 140.80, 46, -.2),
  view(40.755, 140.61, 72, .14), view(40.80, 140.52, 78, -.1),
];
// [place, label, side]: only the stops that orient the traveller at this scale.
const labels = [
  [['aomori', '青森', 1]],
  [['aomori', '青森', -1], ['shichinohe', '七户十和田', 1], ['oirase', '奥入濑', 1]],
  [['aomori', '青森', 1], ['hakkoda', '八甲田', 1]],
  [['aomori', '青森', 1], ['hirosaki', '弘前', -1], ['appleLand', '苹果温泉', 1], ['swans', '藤崎', -1]],
  [['hirosaki', '弘前', 1], ['torii', '高山稻荷', -1], ['nakasato', '津轻中里', 1], ['shinAomori', '新青森', 1]],
];
const TILT = .82;
const ease = t => 1 - (1 - t) ** 4;

export default function Terrain({ day, here }) {
  const canvas = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    const state = { cam: { ...views[day] }, from: null, start: 0, day, turn: 0, here, frame: 0 };
    let width = 0, height = 0, colors = {};

    function palette() {
      const css = getComputedStyle(document.documentElement);
      colors = Object.fromEntries(['ink', 'relief', 'peak', 'shore', 'lantern', 'paper'].map(k => [k, css.getPropertyValue('--' + k).trim()]));
    }
    function draw(time) {
      state.frame = 0;
      const t = state.start ? Math.min(1, (time - state.start) / 1100) : 1;
      const k = ease(t);
      const goal = views[state.day];
      if (state.from) for (const key of ['x', 'y', 'span', 'yaw']) state.cam[key] = state.from[key] + (goal[key] - state.from[key]) * k;
      const { x: cx, y: cy, span, yaw } = state.cam;
      const angle = yaw + state.turn;
      const cos = Math.cos(angle), sin = Math.sin(angle), up = Math.sin(TILT), away = Math.cos(TILT);
      const range = span * 1.5, focal = Math.min(width, height * 1.25) * 1.5;
      const relativeHeight = span * .15;
      const project = ([x, y, z = 0]) => {
        const dx = x - cx, dy = y - cy, h = z * relativeHeight;
        const rx = dx * cos - dy * sin, ry = dx * sin + dy * cos;
        const depth = range + ry * away - h * up;
        if (depth < range * .25) return null;
        const scale = focal / depth;
        return [width / 2 + rx * scale, height * .54 - (ry * up + h * away) * scale, scale, depth / range];
      };
      ctx.clearRect(0, 0, width, height);
      const unit = focal / range;
      for (const high of [false, true]) {
        ctx.fillStyle = high ? colors.peak : colors.relief;
        for (const dot of dots()) {
          if ((dot[2] > .42) !== high) continue;
          const p = project(dot);
          if (!p || p[0] < -4 || p[0] > width + 4 || p[1] < -4 || p[1] > height + 4) continue;
          const size = Math.max(.9, Math.min(2.5, p[2] * .24)) * (high ? 1.15 : 1);
          ctx.globalAlpha = Math.max(.08, Math.min(1, 1.75 - p[3])) * (high ? .5 + dot[2] * .4 : .85);
          ctx.fillRect(p[0] - size / 2, p[1] - size / 2, size, size);
        }
      }
      const stroke = (points, style, w, alpha) => {
        ctx.beginPath();
        let pen = false;
        for (const point of points) {
          const p = project(point);
          if (!p) { pen = false; continue; }
          ctx[pen ? 'lineTo' : 'moveTo'](p[0], p[1]);
          pen = true;
        }
        Object.assign(ctx, { strokeStyle: style, lineWidth: w, globalAlpha: alpha, lineJoin: 'round', lineCap: 'round' });
        ctx.stroke();
      };
      for (const ring of shores) stroke(ring, colors.shore, 1, .6);
      const legs = paths[state.day];
      let budget = legs.reduce((n, leg) => n + leg.length, 0) * (state.from ? Math.min(1, k * 1.05) : 1);
      let head = null;
      for (const leg of legs) {
        if (budget < 2) break;
        const part = leg.slice(0, Math.ceil(budget));
        stroke(part, colors.lantern, 9, .16);
        stroke(part, colors.lantern, 2.2, 1);
        head = part.at(-1);
        budget -= leg.length;
      }
      const tip = t < 1 && head && project(head);
      if (tip) { ctx.fillStyle = colors.lantern; ctx.beginPath(); ctx.arc(tip[0], tip[1], 5, 0, 7); ctx.fill(); }
      ctx.globalAlpha = state.from ? Math.max(0, Math.min(1, t * 2.4 - .9)) : 1;
      ctx.font = '600 13px ' + getComputedStyle(node).fontFamily;
      ctx.textBaseline = 'middle';
      for (const [id, text, side] of labels[state.day]) {
        const { lat, lng } = locations[id];
        const [x, y] = toKm(lat, lng);
        const p = project([x, y, elevation(x, y) + .12]);
        if (!p) continue;
        ctx.fillStyle = colors.paper;
        ctx.strokeStyle = colors.lantern;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 7); ctx.fill(); ctx.stroke();
        ctx.textAlign = side > 0 ? 'left' : 'right';
        ctx.lineWidth = 4; ctx.lineJoin = 'round';
        ctx.strokeStyle = colors.paper;
        ctx.strokeText(text, p[0] + side * 12, p[1]);
        ctx.fillStyle = colors.ink;
        ctx.fillText(text, p[0] + side * 12, p[1]);
      }
      const spot = state.here && locations[state.here];
      const p = spot && project([...toKm(spot.lat, spot.lng), elevation(...toKm(spot.lat, spot.lng)) + .12]);
      if (p) {
        ctx.fillStyle = colors.lantern;
        ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 7); ctx.fill();
        ctx.globalAlpha *= .28;
        ctx.beginPath(); ctx.arc(p[0], p[1], 13, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (t < 1) request();
      else { state.start = 0; state.from = null; }
    }
    function request() { state.frame ||= requestAnimationFrame(draw); }
    function show(next, animate) {
      state.day = next;
      if (animate && canAnimate()) {
        state.from = { ...state.cam, yaw: state.cam.yaw + state.turn };
        state.start = performance.now();
      } else { state.cam = { ...views[next] }; state.from = null; state.start = 0; }
      state.turn = 0;
      request();
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = node.clientWidth; height = node.clientHeight;
      node.width = width * ratio; node.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      request();
    });
    const theme = new MutationObserver(() => { palette(); request(); });
    palette();
    resize.observe(node);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.fonts?.ready.then(request);

    let grip = null;
    const down = e => { grip = { id: e.pointerId, x: e.clientX, turn: state.turn }; };
    const move = e => {
      if (grip?.id !== e.pointerId || state.start) return;
      state.turn = Math.max(-.9, Math.min(.9, grip.turn + (e.clientX - grip.x) / 260));
      request();
    };
    const up = () => { grip = null; };
    node.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    scene.current = { show, state, request };
    if (canAnimate()) {
      // The one entrance: drift in from the whole prefecture.
      state.cam = { x: 0, y: 5, span: 150, yaw: .5 };
      show(day, true);
    }
    return () => {
      cancelAnimationFrame(state.frame);
      resize.disconnect();
      theme.disconnect();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);

  useEffect(() => {
    const { state, show } = scene.current;
    if (state.day !== day) show(day, true);
  }, [day]);
  useEffect(() => {
    scene.current.state.here = here;
    scene.current.request();
  }, [here]);

  return <canvas ref={canvas} className="terrain" role="img" aria-label="青森县立体地形与当日路线"/>;
}
