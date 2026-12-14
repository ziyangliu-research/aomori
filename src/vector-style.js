import coast from './japan-coast.json';

const gsi='https://cyberjapandata.gsi.go.jp/xyz/';
export const pale=gsi+'pale/{z}/{x}/{y}.png';
export function vectorStyle(dark) {
  const water=dark?'#193855':'#9ecced';
  const land=dark?'#263545':'#e7efe9';
  const base= new URL(import.meta.env.BASE_URL,document.baseURI).href;
  const dem={type:'raster-dem',tiles:[base+'elevation/{z}-{x}-{y}.png'],tileSize:256,
    minzoom:8,maxzoom:9,bounds:[139.22,39.91,142.02,41.50],encoding:'terrarium'};
  function line(id,layer,color,width,minzoom,opacity=1) {
    return {id,type:'line',source:'gsi','source-layer':layer,minzoom,
      paint:{'line-color':color,'line-width':width,'line-opacity':opacity}};
  }
  const roadWidth=['interpolate',['linear'],['zoom'],7,.6,10,1.8,14,4,16,9];
  return {
    version:8,
    sources:{
      coast:{type:'geojson',data:coast},
      gsi:{type:'vector',tiles:[gsi+'experimental_bvmap/{z}/{x}/{y}.pbf'],minzoom:4,maxzoom:16},
      town:{type:'raster',tiles:[pale],tileSize:256,minzoom:12,maxzoom:17},
      relief:dem,
      heights:{...dem},
      paths:{type:'geojson',data:{type:'FeatureCollection',features:[]},lineMetrics:true}
    },
    layers:[
      {id:'sea',type:'background',paint:{'background-color':water}},
      {id:'land',type:'fill',source:'coast',paint:{'fill-color':land}},
      {id:'water',type:'fill',source:'gsi','source-layer':'waterarea',paint:{'fill-color':water}},
      {id:'hills',type:'hillshade',source:'relief',maxzoom:14,paint:{
        'hillshade-exaggeration':.8,'hillshade-shadow-color':dark?'#081525':'#638a91',
        'hillshade-highlight-color':dark?'#668496':'#ffffff','hillshade-accent-color':dark?'#183a44':'#b4d7cb'}},
      line('rivers','river',water,1,7),
      line('contours','contour',dark?'#8aa5a5':'#658585',.55,8,.22),
      line('roads','road',dark?'#596f81':'#ffffff',roadWidth,5,.94),
      line('rails','railway',dark?'#a4b6c6':'#889ba5',1,7,.62),
      {id:'town',type:'raster',source:'town',minzoom:11,paint:{
        'raster-opacity':['interpolate',['linear'],['zoom'],11.5,0,12.6,.85,14,1],
        'raster-saturation':-.5,'raster-brightness-min':dark?.86:0,'raster-brightness-max':dark?.09:1}},
      ...[false,true].flatMap(active=>[false,true].map(ink=>({
        id:(active?'leg':'trip')+(ink?'':'-case'),source:'paths',type:'line',
        filter:['==',['get','active'],active],layout:{'line-cap':'round','line-join':'round'},
        paint:{'line-color':ink?(active?(dark?'#ffbb77':'#ed631e'):(dark?'#80baff':'#235cde')):(dark?'#0e2033':'#fff'),
          'line-width':(ink?3:6)+(active?2:0),'line-opacity':ink?1:.87,
          ...(ink && !active?{'line-dasharray':[2.8,1.65]}:{})}
      })))
    ]
  };
}
