import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { vectorStyle } from './vector-style.js';
import { canAnimate } from './motion.js';

export function start(el,{dark,fail,status}) {
  let map;
  const lost=e=>{e.preventDefault();fail();};
  map=new maplibregl.Map({
    container:el,style:vectorStyle(dark),center:[140.7,40.76],zoom:8,
    pixelRatio:Math.min(2,devicePixelRatio),attributionControl:false,dragRotate:false,
    maxPitch:55,minZoom:3,maxZoom:17,renderWorldCopies:false,fadeDuration:0,
    canvasContextAttributes:{powerPreference:'low-power',antialias:false}
  });
  map.touchZoomRotate.disableRotation();
  map.getCanvas().addEventListener('webglcontextlost',lost);
  let lines,tilted=false,animation;
  const labels=()=>el.classList.toggle('label-zoom',map.getZoom()>7.3 && map.getZoom()<11.6);
  map.on('zoomend',labels);
  function update() {
    const source=map.getSource('paths');
    if(source && lines) source.setData({type:'FeatureCollection',features:lines.map(({points,active})=>({
      type:'Feature',properties:{active},geometry:{type:'LineString',coordinates:points}
    }))});
    if(tilted && !map.getTerrain()) map.setTerrain({source:'heights',exaggeration:1.55});
  }
  map.on('style.load',update);
  map.on('error',e=>{
    if(e.sourceId==='gsi'||e.sourceId==='town') status('部分底图未加载');
    else if(!e.sourceId) {console.warn(e.error);fail();}
  });
  const resize=new ResizeObserver(()=>map.resize());
  resize.observe(el);
  return {
    vector:true,
    theme(value){dark=value;cancelAnimationFrame(animation);map.setStyle(vectorStyle(value),{diff:false});},
    draw(value,animate){
      lines=value;
      cancelAnimationFrame(animation);
      if (!map.getSource('paths')) return;
      update();
      if (!value.some(l=>l.active)||!animate||!canAnimate()) {
        map.setPaintProperty('leg','line-gradient',null);
        return;
      }
      // Reveal only the selected section, once. This never represents GPS travel.
      const start=performance.now();
      const trace=now=>{
        const t=Math.min(1,(now-start)/440);
        map.setPaintProperty('leg','line-gradient',t>=1?null:
          ['step',['line-progress'],dark?'#ffbb77':'#ed631e',1-(1-t)**2,'rgba(0,0,0,0)']);
        if(t<1) animation=requestAnimationFrame(trace);
      };
      animation=requestAnimationFrame(trace);
    },
    marker(node,coords){
      const m=new maplibregl.Marker({element:node,anchor:'center',subpixelPositioning:true}).setLngLat(coords).addTo(map);
      return ()=>m.remove();
    },
    camera(points,{zoom,instant,tilt}) {
      map.stop();
      const animate=!instant && canAnimate();
      if(tilt!==tilted) {
        tilted=tilt;
        if(map.getSource('heights')) map.setTerrain(tilt?{source:'heights',exaggeration:1.55}:null);
      }
      const options={duration:animate?410:0,pitch:tilt?47:0,bearing:0};
      if(points.length===1) map.easeTo({...options,center:points[0],zoom:zoom??14});
      else {
        const bounds=points.reduce((b,p)=>b.extend(p),new maplibregl.LngLatBounds());
        const h=el.clientHeight, w=el.clientWidth;
        const pad={left:Math.min(76,w*.15),right:Math.min(104,w*.25),top:Math.min(117,h*.32),bottom:Math.min(70,h*.16)};
        const target=map.cameraForBounds(bounds,{padding:pad,maxZoom:15});
        if(target) map.easeTo({...target,...options});
      }
    },
    zoom(step){map.zoomTo(map.getZoom()+step,{duration:canAnimate()?200:0});},
    destroy(){cancelAnimationFrame(animation);resize.disconnect();map.getCanvas().removeEventListener('webglcontextlost',lost);map.remove();}
  };
}
