import React,{useEffect,useRef,useState} from 'react';
import { locations } from './locations.js';
import { point } from './geography.js';

// Detail sheets open a small independent 2D viewport, never a second GL context.
export default function TripMap({single}) {
  const host=useRef(null);
  const [message,setMessage]=useState('');
  useEffect(()=>{
    let driver,cancelled=false;
    import('./flat-engine.js').then(({start})=>{
      if(cancelled) return;
      driver=start(host.current,{detail:true,status:setMessage});
      const node=document.createElement('div');
      node.className='gps-point';
      driver.marker(node,point(single));
      driver.camera([point(single)],{instant:true,zoom:14});
    }).catch(()=>setMessage('底图未加载'));
    return ()=>{cancelled=true;driver?.destroy();};
  },[single]);
  return <div className="map-surface">
    <div className="map-canvas single-map" ref={host} role="region" aria-label={locations[single].name+'地图'}/>
    <div className="map-credit"><a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer">国土地理院</a> · Natural Earth</div>
    {message&&<span className="tile-state">{message}</span>}
  </div>;
}
