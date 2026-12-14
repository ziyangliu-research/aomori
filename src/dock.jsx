import React,{useRef} from 'react';
import {ChevronDown,ChevronsUp} from 'lucide-react';

export function Dock({height,setHeight,children}) {
  const ref=useRef(null);
  const gesture=useRef(null);
  function start(e) {
    if (!e.isPrimary||e.button!==0) return;
    const sheet=ref.current;
    gesture.current={start:e.clientY,time:e.timeStamp,box:sheet.getBoundingClientRect(),id:e.pointerId};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const g=gesture.current;
    if (!g||g.id!==e.pointerId) return;
    const delta=e.clientY-g.start;
    const y=height==='high'&&delta<0||height==='low'&&delta>0 ? delta*.14 : delta;
    ref.current.style.transition='none';
    ref.current.style.transform='translateY('+y+'px)';
  }
  function end(e) {
    const g=gesture.current;
    if (!g||g.id!==e.pointerId) return;
    gesture.current=null;
    const sheet=ref.current;
    sheet.style.transition='';
    sheet.style.transform='';
    if(e.type!=='pointerup') return;
    const delta=e.clientY-g.start;
    const speed=Math.abs(delta)/Math.max(1,e.timeStamp-g.time);
    if(Math.abs(delta)<8) return;
    if(Math.abs(delta)>54||speed>.42) {
      const far=Math.abs(delta)>g.box.height*.6;
      setHeight(delta<0 ? height==='low'&&!far?'mid':'high' : height==='high'&&!far?'mid':'low');
    }
  }
  return <section className={'dock '+height} ref={ref}>
    <button className="grab" aria-label={height==='high'?'收起面板':'展开面板'}
      onClick={e=>{if(e.detail===0 || !e.currentTarget.dataset.drag) setHeight(height==='high'?'mid':'high');}}
      onPointerDown={e=>{delete e.currentTarget.dataset.drag;start(e);}}
      onPointerMove={e=>{if(gesture.current&&Math.abs(e.clientY-gesture.current.start)>7)e.currentTarget.dataset.drag='1';move(e);}}
      onPointerUp={end} onPointerCancel={end} onLostPointerCapture={e=>{if(e.target===e.currentTarget) end(e);}}>
      <span/>{height==='high'?<ChevronDown size={16}/>:<ChevronsUp size={16}/>}
    </button>
    {children}
  </section>;
}
