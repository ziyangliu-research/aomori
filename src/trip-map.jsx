import React, { useEffect, useRef, useState } from 'react';
import { canAnimate } from './motion.js';
import L from 'leaflet';
import { ArrowRight, Maximize, MapPin, ChevronRight } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { dayRoutes, locations, routeColors, routeLine } from './locations.js';
import coast from './japan-coast.json';
import { stopForPlace } from './trip.js';
import { days } from './itinerary.js';
import { Place, PositionControl, useTrip } from './context.jsx';
import { NavigateLink, photo } from './shared.jsx';

const dayChoices = [{ value: null, label: '全程' }, ...days.map((day, value) => ({ value, label: day.date }))];
const regionalArea = L.latLngBounds([40.49, 140.28], [41.02, 141.24]);
const journeys = new Set(['tokyo', 'ueno']);
const amenities = Object.keys(locations).filter(id=>locations[id].kind==='amenity');
const focusForDay = ['harbor', 'oirase', 'hakkoda', 'nakasato', 'appleLand'];

function fit(map, area, maxZoom = 13, transition = true) {
  const options = { padding: [32, 46], maxZoom, duration:.32 };
  if (transition && canAnimate()) map.stop().flyToBounds(area, options);
  else map.fitBounds(area, {...options, animate:false});
}

function center(map, coords, zoom) {
  if (canAnimate()) map.stop().flyTo(coords, zoom, {duration:.32});
  else map.setView(coords,zoom,{animate:false});
}

function pointIcon(location, active) {
  return L.divIcon({
    html: '<span></span>', // The location label is set through Leaflet's title and tooltip APIs.
    className: 'route-pin pin-' + location.kind + (active ? ' pin-active' : ''),
    iconSize: [32, 32], iconAnchor: [16, 16], tooltipAnchor: [0, -14],
  });
}

export default function TripMap({ compact = false, initialDay = null, single }) {
  const { gps, open, manualArea, active } = useTrip();
  const host = useRef(null);
  const map = useRef(null);
  const mounted = useRef(false);
  const [tileStatus,setTileStatus] = useState('');
  const markers = useRef(new Map());
  const [day, setDay] = useState(initialDay);
  const planned = initialDay===active?.day && dayRoutes[initialDay]?.includes(active.anchor);
  const [selected, setSelected] = useState(single || (planned ? active.anchor : focusForDay[initialDay]) || 'harbor');
  const location = locations[selected];
  const routes = day === null ? dayRoutes : [dayRoutes[day]];
  const stops = [...new Set(routes.flat())];
  const activeDays = dayRoutes.flatMap((route, index) => route.includes(selected) && (day === null || day === index) ? [index] : []);

  useEffect(() => {
    const instance = L.map(host.current, {
      dragging: !(compact || single) || !matchMedia('(pointer:coarse)').matches,
      zoomAnimation: canAnimate(), fadeAnimation: canAnimate(), markerZoomAnimation: canAnimate(),
      scrollWheelZoom: false, zoomControl: false, minZoom: 5, maxZoom: 17, zoomSnap: 0.5,
      maxBounds: [[33, 135.6], [43.6, 144.8]], maxBoundsViscosity: 0.85,
    });
    map.current = instance;
    L.control.zoom({ position: 'topright', zoomInTitle: '放大', zoomOutTitle: '缩小' }).addTo(instance);
    instance.attributionControl.setPrefix(false);
    instance.attributionControl.addAttribution('<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院</a> · Natural Earth');
    L.geoJSON(coast, { interactive: false, style: { color: '#bac6bb', fillColor: '#e8ebe0', fillOpacity: 1, weight: 1 } }).addTo(instance);
    instance.createPane('gsi');
    instance.getPane('gsi').style.zIndex = '420';
    const tiles = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
      pane: 'gsi', maxNativeZoom: 17, minNativeZoom: 5,
      bounds: [[34, 136.6], [43.2, 144.0]], noWrap: true,
    });
    let timer;
    let failed = false;
    const retry = ()=>tiles.redraw();
    tiles.on('loading',()=>{
      failed = false;
      clearTimeout(timer);
      timer = setTimeout(()=>setTileStatus('正在加载底图…'),1500);
    }).on('tileerror',()=>{failed=true;}).on('load',()=>{
      clearTimeout(timer);
      setTileStatus(failed ? '底图不完整' : '');
    }).addTo(instance);
    window.addEventListener('online',retry);
    instance.createPane('routes');
    instance.getPane('routes').style.zIndex = '430';

    const resize = new ResizeObserver(() => {
      instance.invalidateSize();
      if (single) instance.setView([locations[single].lat,locations[single].lng],15,{animate:false});
    });
    resize.observe(host.current);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('online',retry);
      resize.disconnect();
      instance.remove();
    };
  }, []);

  useEffect(() => {
    const instance = map.current;
    const layer = L.layerGroup().addTo(instance);
    const routeList = single ? [[single]] : day === null ? dayRoutes : [dayRoutes[day]];
    const stops = [...new Set(routeList.flat())];
    for (const route of routeList) {
      if (single) break;
      const color = routeColors[day === null ? dayRoutes.indexOf(route) : day];
      const points = routeLine(route);
      L.polyline(points, { pane: 'routes', className: 'route-casing', weight: 6, opacity: 0.8, interactive: false }).addTo(layer);
      L.polyline(points, { pane: 'routes', color, weight: 2.7, dashArray: '6 5', interactive: false }).addTo(layer);
    }
    const dots = new Map();
    for (const stop of stops) {
      const loc = locations[stop];
      const marker = L.marker([loc.lat, loc.lng], { icon: pointIcon(loc, false), title: loc.name, alt: loc.name }).addTo(layer);
      marker.getElement()?.setAttribute('aria-label', loc.name);
      marker.bindTooltip(loc.name, { direction: 'top', opacity: 1 }).on('click', () => {
        if (single) return;
        setSelected(stop);
        instance.panInside(marker.getLatLng(),{padding:[70,80],animate:canAnimate(),duration:.23});
        open({place:stop});
      });
      dots.set(stop, marker);
    }
    markers.current = dots;
    const local = stops.filter((stop) => !journeys.has(stop)).map((stop) => [locations[stop].lat, locations[stop].lng]);
    if (single) instance.setView([locations[single].lat, locations[single].lng], 15);
    else if (!mounted.current && journeys.has(selected)) {
      instance.setView([location.lat,location.lng],13,{animate:false});
    } else fit(instance, day === null ? regionalArea : L.latLngBounds(local), 13, mounted.current);
    mounted.current = true;
    return () => layer.remove();
  }, [day, single, open]);

  useEffect(() => {
    for (const [id, marker] of markers.current) {
      const node = marker.getElement();
      node?.classList.toggle('pin-active', id === selected);
      node?.setAttribute('aria-pressed', String(id === selected));
      marker.setZIndexOffset(id === selected ? 2500 : 0);
      if (id === selected) marker.openTooltip();
      else marker.closeTooltip();
    }
  }, [selected, day]);

  useEffect(() => {
    const instance = map.current;
    const point = manualArea ? locations[manualArea] : gps;
    if (!point) return;
    const coords = [point.lat,point.lng];
    const indicator = L.circleMarker(coords, {
      pane: 'routes', radius: 13, color:'#136dca', weight:3, fillColor:'#187bdd', fillOpacity:0.3,
    }).bindTooltip(manualArea ? '手选位置' : '当前位置').addTo(instance);
    if (!single && !compact && instance.options.maxBounds.contains(coords)) {
      center(instance,coords,15);
      if (!map.current.getBounds().contains(markers.current.get(selected)?.getLatLng() || coords)) indicator.openTooltip();
    }
    return () => indicator.remove();
  }, [gps, manualArea, single, compact]);

  useEffect(() => {
    if (single || !amenities.includes(selected)) return;
    const loc = locations[selected];
    const pin = L.marker([loc.lat,loc.lng], {icon:pointIcon(loc,true), title:loc.name})
      .on('click',()=>open({place:selected})).addTo(map.current).bindTooltip(loc.name).openTooltip();
    return () => pin.remove();
  },[selected,single,open]);

  function changeDay(value) {
    if (value === day) {
      const local = stops.filter(id => !journeys.has(id)).map(id=>[locations[id].lat,locations[id].lng]);
      fit(map.current, day===null ? regionalArea : L.latLngBounds(local), 13);
      return;
    }
    setDay(value);
    setSelected(focusForDay[value] ?? 'harbor');
  }

  function showAll() {
    const coords = routes.flatMap(routeLine);
    fit(map.current, L.latLngBounds(coords), 11);
  }

  const canvas = <div className="map-surface">
    <div className={'map-canvas'+(single?' single-map':'')} ref={host} role="region"
      aria-label={single?location.name+'地图':'可缩放的青森旅行地图'} />
    {tileStatus && <span className="tile-state" role="status">{tileStatus}</span>}
  </div>;
  if (single) return canvas;
  return <div className={'trip-map'  + (compact ? ' compact-map' : '')}>
    {!compact && <div className="heading"><h1>路线地图</h1><PositionControl/></div>}
    <div className="map-toolbar">
      <div className="map-dates" role="group" aria-label="地图日期">
        {dayChoices.map(({ value, label }) => <button type="button" key={label} aria-pressed={day === value} onClick={() => changeDay(value)}>
          {label}
        </button>)}
      </div>
      {!compact && <button className="map-reset" type="button" onClick={showAll}><Maximize size={15} aria-hidden="true" />{day === null || day === 0 || day === 4 ? '查看全段' : '回到路线'}</button>}
    </div>
    <div className="map-body">
      {canvas}
      <aside className="map-selection" aria-live="polite">
        {location.image ? <img src={photo(location.image)} width="300" height="195" alt="" key={selected} /> :
          <div className="map-point-symbol"><MapPin size={27} strokeWidth={1.4} aria-hidden="true" /></div>}
        <div className="map-location-text">
          <h2 key={selected}><Place id={selected}>{location.name}<ChevronRight size={16}/></Place></h2>
          <NavigateLink query={location.query} />
          <div className="map-day-links">
            {activeDays.map((i) => <a className="text-link" key={i} href={'#day-' + (i + 1) + '-' + Math.max(0,stopForPlace(i,selected))}>
              {days[i].date} · {days[i].title} <ArrowRight size={14} aria-hidden="true" />
            </a>)}
          </div>
          <div className="map-place-picker">
            <select aria-label="切换地点" value="" onChange={(event) => {
              const id = event.target.value;
              setSelected(id);
              center(map.current,[locations[id].lat,locations[id].lng],15);
            }}>
              <option value="" disabled>切换地点</option>
              {stops.map((stop) => <option key={stop} value={stop}>{locations[stop].name}</option>)}
              {!compact && <optgroup label="休息与问讯">
                {amenities.map(id=><option key={id} value={id}>{locations[id].name}</option>)}
              </optgroup>}
            </select>
          </div>
        </div>
      </aside>
    </div>
    <div className="map-legend"><span aria-hidden="true"/>虚线连接行程各站</div>
  </div>;
}
