import React,{useEffect,useRef,useState} from 'react';
import { Crosshair, Layers, LocateFixed, Maximize2, Minimize2, Minus, Plus, Scan } from 'lucide-react';
import { useTrip } from './context.jsx';
import { locations } from './locations.js';
import { landmarks, point, lngLat, paths, dayPath, leg, unique } from './geography.js';
import { mapKey } from './maptiler.js';
import { photo } from './shared.jsx';

const names={harbor:'青森海滨',hakkoda:'八甲田',blossoms:'弘前公园',oirase:'奥入濑',torii:'高山稻荷'};
const isDark=()=>document.documentElement.dataset.theme==='dark';
const isLowData=()=>navigator.connection?.saveData||!navigator.onLine;

function pin(id,featured,active,number,choose,showPhoto) {
  const loc=locations[id];
  const node=document.createElement('div');
  node.dataset.id=id;
  node.className='waypoint'+(featured?' featured':'')+(active?' selected':'');
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label',loc.name);
  button.title=loc.name;
  button.onclick=e=>{e.stopPropagation();choose(id);};
  const dot=document.createElement('span');
  dot.className='bead';
  if(number) dot.textContent=number;
  button.append(dot);
  if(featured) {
    const caption=document.createElement('span');
    caption.className='pin-label';
    if(showPhoto&&loc.image) {
      const img=new Image();
      img.alt='';img.src=photo(loc.image);
      caption.append(img);
    }
    caption.append(names[id]||loc.name);
    button.append(caption);
  }
  node.append(button);
  return node;
}

export default function Atlas({day,event,focus,view,foodIds,onPick,onFit,full,toggleFull,overview}) {
  const {gps,manualArea,locate,geo}=useTrip();
  const host=useRef();
  const currentEngine=useRef(null);
  const [engine,setEngine]=useState(null);
  const [flat,setFlat]=useState(isLowData);
  const [layer,setLayer]=useState(mapKey?'simple':'gsi');
  const [source,setSource]=useState('gsi');
  const [unsupported,setUnsupported]=useState(false);
  const [tilt,setTilt]=useState(false);
  const [status,setStatus]=useState('');
  const [camera,setCamera]=useState(null);
  const [revision,revise]=useState(0);
  const [offline,setOffline]=useState(!navigator.onLine);
  const pick=useRef(onPick);
  pick.current=onPick;
  const position=manualArea?locations[manualArea]:gps;

  useEffect(()=>{
    let cancelled=false,driver;
    function provider(name) {
      if(cancelled) return;
      setSource(name);
      if(name==='fallback') setLayer('gsi');
    }
    const fallback=()=>{if(!cancelled){setFlat(true);setTilt(false);setUnsupported(true);}};
    const start=async()=>{
      const engineModule=flat ? await import('./flat-engine.js') : await import('./vector-engine.js');
      if(cancelled) return;
      const mount=document.createElement('div');
      host.current.replaceChildren(mount);
      driver=engineModule.start(mount,{dark:isDark(),status:setStatus,fail:fallback,layer,provider});
      currentEngine.current=driver;
      setEngine(driver);
    };
    setEngine(null);
    setSource('gsi');
    setStatus('');
    start().catch(()=>flat?setStatus('地图未加载'):fallback());
    const theme=new MutationObserver(()=>driver?.theme(isDark()));
    theme.observe(document.documentElement,{attributeFilter:['data-theme'],attributes:true});
    const reconnect=()=>{setOffline(false);revise(n=>n+1);};
    const disconnect=()=>setOffline(true);
    window.addEventListener('online',reconnect);
    window.addEventListener('offline',disconnect);
    return ()=>{
      cancelled=true;
      theme.disconnect();
      window.removeEventListener('online',reconnect);
      window.removeEventListener('offline',disconnect);
      currentEngine.current=null;
      driver?.destroy();
    };
  },[flat,revision]);

  const panelKey=view.key;
  const previousGPS=useRef(gps);
  useEffect(()=>{
    if(gps && gps!==previousGPS.current && !foodIds)
      setCamera({key:panelKey,points:[lngLat(gps)],zoom:14});
    previousGPS.current=gps;
  },[gps,panelKey,foodIds]);
  useEffect(()=>{setCamera(null);},[panelKey]);
  useEffect(()=>{
    if (!engine||engine!==currentEngine.current) return;
    const selected=camera?.key===panelKey ? camera : view;
    const frame=requestAnimationFrame(()=>currentEngine.current===engine && engine.camera(selected.points,{zoom:selected.zoom,tilt,instant:selected.dragging}));
    return ()=>cancelAnimationFrame(frame);
  },[engine,view,camera,tilt,full]);
  useEffect(()=>{
    if(!engine||engine!==currentEngine.current) return;
    engine.draw(foodIds?[]:paths(day,event),!view.dragging);
  },[engine,day,event,!!foodIds]);

  const all=foodIds||unique([...dayPath(day),...(focus?[focus]:[])]);
  const ids=all.join(',');
  const activeIds=event?leg(event):focus?[focus]:[];
  useEffect(()=>{
    if (!engine||engine!==currentEngine.current) return;
    const featured=foodIds ? [focus] : activeIds.length ? [activeIds[0],activeIds.at(-1)] : day===null?landmarks:[landmarks[day]];
    const pins=all.map((id,i)=>{
      const visible=featured.includes(id);
      const number=foodIds ? String(i+1) : '';
      return engine.marker(pin(id,visible,visible&&!overview,number,key=>pick.current(key),overview||!event?.departure),point(id));
    });
    if(!foodIds) {
      const labels=[['陆奥湾',140.946,40.987],['五所川原',140.38,40.795],['十和田湖',140.881,40.458],['青森',140.75,40.805],['弘前',140.473,40.591],['八甲田山',140.878,40.66]];
      for (const [label,lng,lat] of labels) {
        const el=document.createElement('div');
        el.className='geo-label';
        el.textContent=label;
        pins.push(engine.marker(el,[lng,lat]));
      }
    }
    if(position){
      const el=document.createElement('div');
      el.className='gps-point';
      el.title=manualArea?'手选位置':'当前位置';
      pins.push(engine.marker(el,lngLat(position)));
    }
    return ()=>pins.forEach(remove=>remove());
  },[engine,ids,focus,event,day,position,overview]);
  const showGPS=()=>{
    locate(coords=>setCamera({key:panelKey,points:[lngLat(coords)],zoom:14}));
  };
  function switchLayer(value) {
    if(value==='flat') {
      setTilt(false);
      setFlat(true);
    } else {
      setLayer(value);
      if(flat) setFlat(false);
      else currentEngine.current?.change?.(value);
    }
  }
  const remote=source==='maptiler'&&!flat;
  const message=offline?'离线地图':geo||status;
  return <section className={'atlas'+(flat?' flat':'')+(remote?' remote':'')} aria-label="旅行地图">
    <div className="atlas-host" ref={host} aria-busy={!engine}/>
    <div className="atlas-tools">
      <button onClick={toggleFull} aria-label={full?'返回面板':'全屏地图'}>{full?<Minimize2/>:<Maximize2/>}</button>
      <button aria-label="显示完整路线" title="显示完整路线" onClick={()=>{setCamera(null);onFit();}}><Scan/></button>
      {engine?.vector && <button aria-pressed={tilt} aria-label="三维地形" onClick={()=>setTilt(!tilt)}>{tilt?'2D':'3D'}</button>}
      {!unsupported && mapKey && <label className="layer-switch basemaps" title="切换底图">
        <Layers/>
        <select aria-label="切换底图" value={flat?'flat':layer} onChange={e=>switchLayer(e.target.value)} disabled={!engine}>
          <option value="simple">简洁 · Dataviz</option>
          <option value="streets">街道 · Streets</option>
          <option value="outdoor">山地 · Outdoor</option>
          <option value="gsi">日本国土地理院</option>
          <option value="flat">轻量二维</option>
        </select>
      </label>}
      {!unsupported && !mapKey && <button className="layer-switch" aria-label="切换轻量地图" title={flat?'矢量地图':'轻量地图'} aria-pressed={flat} onClick={()=>{setTilt(false);setFlat(!flat);}}><Layers/></button>}
      <button aria-label="我的位置" aria-pressed={!!gps} onClick={showGPS} disabled={geo==='定位中…'}>{gps?<Crosshair/>:<LocateFixed/>}</button>
    </div>
    <div className="atlas-tools zoom-buttons">
      <button aria-label="放大地图" onClick={()=>engine?.zoom(1)}><Plus/></button>
      <button aria-label="缩小地图" onClick={()=>engine?.zoom(-1)}><Minus/></button>
    </div>
    {!foodIds && <div className="route-key"><i/>行程示意{event?.departure&&<><i/>所选区间</>}</div>}
    {remote ? <div className="map-credit provider-credit">
      <a href="https://www.maptiler.com/" target="_blank" rel="noreferrer"><img src="https://api.maptiler.com/resources/logo.svg" alt="MapTiler" /></a>
      <a href="https://www.maptiler.com/copyright/" target="_blank" rel="noreferrer">© MapTiler</a>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>
      {tilt && <a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer">国土地理院 · 加工</a>}
    </div> : <div className="map-credit">
      <a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer">国土地理院{!flat&&' · 加工'}</a> · Natural Earth
    </div>}
    {message && <span className="atlas-status" role="status">{message}</span>}
  </section>;
}
