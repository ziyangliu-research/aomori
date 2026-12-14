import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { vectorStyle } from './vector-style.js';
import { authorize, combineStyle, loadStyle, mapKey, styleName } from './maptiler.js';
import { canAnimate } from './motion.js';

export function start(el,{dark,fail,status,layer,provider}) {
  let map;
  const lost=e=>{e.preventDefault();fail();};
  let controller, remote=false, timer, closed=false;
  const localStyle=()=>vectorStyle(dark);
  const initial=localStyle();
  if(mapKey && styleName(layer,dark)) {
    // Instant coastline + itinerary while the remote style loads.
    initial.layers=initial.layers.filter(l=>!l.source||['coast','paths'].includes(l.source));
    delete initial.sources.gsi;
    delete initial.sources.town;
  }
  map=new maplibregl.Map({
    container:el,style:initial,transformRequest:url=>({url:authorize(url)}),center:[140.7,40.76],zoom:8,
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
  function cancelLoad(){
    controller?.abort();
    clearTimeout(timer);
    cancelAnimationFrame(animation);
  }
  function apply(style,online) {
    cancelAnimationFrame(animation);
    if(map.getTerrain()) map.setTerrain(null);
    remote=online;
    provider(online?'maptiler':'gsi');
    map.setStyle(style,{diff:false});
  }
  function fallback() {
    if(closed) return;
    cancelLoad();
    layer='gsi';
    apply(localStyle(),false);
    provider('fallback');
  }
  async function change(value) {
    cancelLoad();
    layer=value;
    status('');
    if(!mapKey || !styleName(layer,dark)) return apply(localStyle(),false);
    controller=new AbortController();
    const {signal}=controller;
    timer=setTimeout(fallback,5500);
    try {
      const style=await loadStyle(layer,dark,signal);
      if(signal.aborted) return;
      clearTimeout(timer);
      apply(combineStyle(style,localStyle()),true);
    } catch {
      if(!signal.aborted) fallback();
    }
  }
  map.on('error',e=>{
    if(closed) return;
    if(e.sourceId==='heights'||e.sourceId==='relief') return;
    if(remote) {
      // Missing individual tiles, sprites or glyphs need not discard a usable map.
      const code=e.error?.status;
      if(code===404 && (e.tile || !e.sourceId)) return;
      fallback();
    } else if(e.sourceId==='gsi'||e.sourceId==='town') status('部分底图未加载');
    else if(!e.sourceId) fail();
  });
  if(mapKey && styleName(layer,dark)) change(layer);
  const resize=new ResizeObserver(()=>map.resize());
  resize.observe(el);
  return {
    vector:true,
    change,
    theme(value){dark=value;change(layer);},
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
    destroy(){closed=true;cancelLoad();resize.disconnect();map.getCanvas().removeEventListener('webglcontextlost',lost);map.remove();}
  };
}
