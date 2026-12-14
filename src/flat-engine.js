import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import coast from './japan-coast.json';
import { pale } from './vector-style.js';
import { canAnimate } from './motion.js';
const flip=([lng,lat])=>[lat,lng];

export function start(el,{status,detail=false}) {
  const map=L.map(el,{dragging:!detail||!matchMedia('(pointer:coarse)').matches,scrollWheelZoom:!detail,zoomControl:false,attributionControl:false,zoomSnap:.25,
    minZoom:4,maxZoom:17,zoomAnimation:canAnimate(),fadeAnimation:canAnimate()}).setView([40.76,140.7],9);
  if(detail) L.control.zoom({position:'topright',zoomInTitle:'放大',zoomOutTitle:'缩小'}).addTo(map);
  L.geoJSON(coast,{interactive:false,style:{fillOpacity:1,fillColor:'#e7efe9',color:'#bbcfd9',weight:1}}).addTo(map);
  map.createPane('gsi').style.zIndex=410;
  map.createPane('routes').style.zIndex=420;
  L.tileLayer(pale,{pane:'gsi',minNativeZoom:5,maxNativeZoom:17,noWrap:true})
    .on('tileerror',()=>status('部分底图未加载')).addTo(map);
  map.on('zoomend',()=>el.classList.toggle('label-zoom',map.getZoom()>9.2 && map.getZoom()<12.6));
  const layer=L.layerGroup().addTo(map);
  const resize=new ResizeObserver(()=>map.invalidateSize({pan:false}));
  resize.observe(el);
  return {
    vector:false,
    theme(){},
    draw(lines){
      layer.clearLayers();
      for(const {points,active} of lines) {
        const options={pane:'routes',interactive:false};
        L.polyline(points.map(flip),{...options,weight:7,color:'white',opacity:.8}).addTo(layer);
        L.polyline(points.map(flip),{...options,weight:active?5:3,color:active?'#e96322':'#235cde',dashArray:active?null:'8 7'}).addTo(layer);
      }
    },
    marker(node,coords) {
      const m=L.marker(flip(coords),{keyboard:false,icon:L.divIcon({html:node,className:'flat-pin',iconSize:[0,0]})}).addTo(map);
      return ()=>m.remove();
    },
    camera(points,{zoom,instant}){
      map.stop();
      const opts={animate:!instant&&canAnimate(),duration:.32,maxZoom:16};
      if(points.length===1) map.setView(flip(points[0]),(zoom??14)+1,opts);
      else map.fitBounds(points.map(flip),{...opts,paddingTopLeft:[55,Math.min(95,el.clientHeight*.29)],paddingBottomRight:[65,40]});
    },
    zoom(step){map.setZoom(map.getZoom()+step,{animate:canAnimate()});},
    destroy(){resize.disconnect();map.remove();}
  };
}
