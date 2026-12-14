import test from 'node:test';
import assert from 'node:assert/strict';
import {authorize,combineStyle,styleName} from '../src/maptiler.js';

test('the browser key is only appended on the MapTiler API origin',()=>{
  for(const url of ['https://api.maptiler.com.other.com/','https://api.maptiler.com@other.com/','https://cyberjapandata.gsi.go.jp/xyz','./elevation/8.png','https://api.maptiler.com/a?key=ok'])
    assert.equal(authorize(url,'demo'),url);
  assert.equal(authorize('https://api.maptiler.com/x?lang=ja','example'),'https://api.maptiler.com/x?lang=ja&key=example');
});
test('every MapTiler basemap follows the app appearance',()=>{
  assert.equal(styleName('simple',true),'dataviz-v4-dark');
  assert.equal(styleName('simple',false),'dataviz-v4');
  assert.equal(styleName('streets',true),'streets-v4-dark');
  assert.equal(styleName('outdoor',false),'outdoor-v4');
  assert.equal(styleName('gsi',false),undefined);
});
test('map style preserves sprites and overlays while preferring Japanese labels',()=>{
  const original={sources:{omt:{}},sprite:'sprite',layers:[{id:'town','source-layer':'place',layout:{'text-field':['get','name:en']}}]};
  const combined=combineStyle(original,{sources:{paths:{},heights:{},town:{}},layers:[{source:'town'},{source:'paths',id:'leg'}]});
  assert.equal(combined.sprite,'sprite');
  assert.deepEqual(Object.keys(combined.sources),['omt','heights','paths']);
  assert.deepEqual(combined.layers.map(l=>l.id),['town','leg']);
  assert.deepEqual(combined.layers[0].layout['text-field'][1],['get','name:ja']);
  assert.deepEqual(original.layers[0].layout['text-field'],['get','name:en']);
});
