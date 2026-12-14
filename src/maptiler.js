// Browser keys are public. Limit their allowed origins in MapTiler Cloud.
export const mapKey = import.meta.env?.VITE_MAPTILER_KEY?.trim();
const api = 'https://api.maptiler.com';
const styles = { streets:'streets-v4', outdoor:'outdoor-v4', simple:'dataviz-v4' };

export function styleName(layer,dark) {
  if(Object.hasOwn(styles,layer)) return styles[layer]+(dark?'-dark':'');
}

export function authorize(url,key=mapKey) {
  // Preserve template placeholders, query parameters and signed URLs.
  if(!key || !url.startsWith(api+'/') || /[?&]key=/.test(url)) return url;
  return url+(url.includes('?')?'&':'?')+'key='+encodeURIComponent(key);
}

export async function loadStyle(layer,dark,signal) {
  const name=styleName(layer,dark);
  const response=await fetch(authorize(api+'/maps/'+name+'/style.json'),{signal,credentials:'omit'});
  if(!response.ok) throw Error('Map style unavailable');
  const style=await response.json();
  if(style.version!==8 || !style.layers?.length || !style.sources) throw Error('Invalid map style');
  return style;
}

// Keep the provider's fonts, sprite and label hierarchy. Only change the preferred
// language of place names, leaving route numbers, addresses and other symbols alone.
function localNames(value) {
  if(typeof value==='string') return value.replace(/\{name:(?:latin|en)\}/g,'{name}');
  if(!Array.isArray(value)) return value;
  if(value[0]==='get' && ['name:en','name:latin'].includes(value[1]))
    return ['coalesce',['get','name:ja'],['get','name'],value];
  return value.map(localNames);
}

export function combineStyle(style,local) {
  const layers=style.layers.map(layer=>{
    const field=layer.layout?.['text-field'];
    if(!field || !['place','transportation_name','water_name','poi','mountain_peak'].includes(layer['source-layer'])) return layer;
    return {...layer,layout:{...layer.layout,'text-field':localNames(field)}};
  });
  return {
    ...style,
    sources:{...style.sources,heights:local.sources.heights,paths:local.sources.paths},
    layers:[...layers,...local.layers.filter(l=>l.source==='paths')]
  };
}
