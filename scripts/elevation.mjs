// Convert GSI elevation grids to small, whole-metre Terrarium tiles.
// Run manually with node scripts/elevation.mjs [directory of z-x-y.txt files].
import { deflateSync, crc32 } from 'node:zlib';
import { mkdir, writeFile, readFile } from 'node:fs/promises';

function u32(n) {
  const b=Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(name, data) {
  const body=Buffer.concat([Buffer.from(name),data]);
  return Buffer.concat([u32(data.length),body,u32(crc32(body))]);
}
function terrarium(data) {
  const values=data.trim().split(/[,\s]+/);
  if(values.length!==65536) throw Error('Invalid GSI grid');
  const rows=Buffer.alloc(256*769);
  values.forEach((v,i)=>{
    const h=v==='e' ? 0 : Math.round(Number(v));
    if(!Number.isFinite(h)) throw Error('Invalid elevation');
    rows.writeUInt16BE(h+32768,1+Math.floor(i/256)+3*i);
  });
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([u32(256),u32(256),Buffer.from([8,2,0,0,0])])),
    chunk('IDAT',deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
const output=new URL('../public/elevation/',import.meta.url);
await mkdir(output,{recursive:true});
for(const [z,left,right,top,bottom] of [[8,227,228,95,96],[9,454,457,191,193]]) {
  for(let x=left;x<=right;x++) for(let y=top;y<=bottom;y++) {
    const id=[z,x,y].join('-');
    const grid=process.argv[2] ? await readFile(process.argv[2]+'/'+id+'.txt','utf8')
      : await (await fetch('https://cyberjapandata.gsi.go.jp/xyz/dem/'+[z,x,y].join('/')+'.txt')).text();
    await writeFile(new URL(id+'.png',output),terrarium(grid));
  }
}
