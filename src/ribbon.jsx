import React,{useRef,useState} from 'react';
import { ChevronsLeft,ChevronsRight } from 'lucide-react';
import { iconFor } from './day.jsx';
import { timeLabel } from './trip.js';

const step=68;
export default function Ribbon({list,selected,onSelect,position}) {
  const drag=useRef(null);
  const [offset,setOffset]=useState(0);
  const [moving,setMoving]=useState(false);
  const clamped=i=>Math.max(0,Math.min(i,list.length-1));
  function start(e) {
    if(!e.isPrimary||e.button!==0) return;
    drag.current={x:e.clientX,origin:selected,id:e.pointerId};
  }
  function move(e) {
    const g=drag.current;
    if(!g||g.id!==e.pointerId) return;
    const delta=g.x-e.clientX;
    if(!g.moved && Math.abs(delta)<6) return;
    // A touch starting on the icon implicitly captures it. Ignore its
    // bubbled lostpointercapture when the rail takes over the gesture.
    if(!g.moved) {
      e.currentTarget.setPointerCapture(e.pointerId);
      g.moved=true;
      setMoving(true);
    }
    const value=g.origin+delta/step;
    const next=clamped(Math.round(value));
    const extra=(value<0||value>list.length-1) ? .18 : 1;
    setOffset((next-value)*step*extra);
    g.index=next;
    if(next!==selected) onSelect(next,true);
  }
  function end(e) {
    const g=drag.current;
    if(!g || g.id!==e.pointerId) return;
    if(g.moved){
      onSelect(g.index??selected,false);
      setMoving(false);
      setOffset(0);
    }
    drag.current=null;
  }
  const moveTo=i=>onSelect(clamped(i));
  return <div className="rail-control" role="group" aria-label="拖动或点选行程时间">
    <button className="previous" aria-label="上一站" disabled={!selected} onClick={()=>moveTo(selected-1)}><ChevronsLeft/></button>
    <div className={'ribbon'+(moving?' moving':'')} onPointerDown={start} onPointerMove={move}
      onPointerCancel={end} onLostPointerCapture={e=>{if(e.target===e.currentTarget) end(e);}} onPointerUp={end} onKeyDown={e=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const i=clamped(e.key==='Home'?0:e.key==='End'?list.length-1:selected+(e.key==='ArrowLeft'?-1:1));
        moveTo(i);
        e.currentTarget.querySelectorAll('button')[i].focus({preventScroll:true});
      }}>
      <div className="ruler" style={{'--step':step+'px',transform:'translate3d('+(-selected*step+offset)+'px,0,0)'}}>
        {position && <div className="progress-mark" style={{width:step*(position.index+position.fraction)}}/>}
        {list.map(e=>{
          const Icon=iconFor(e);
          return <button key={e.index} tabIndex={selected===e.index?0:-1} aria-pressed={e.index===selected}
            className={e.kind} aria-label={e.time+' '+e.title} onClick={()=>moveTo(e.index)}>
            <span><Icon size={17}/></span>
            <b>{e.start?timeLabel(e.start):e.time}</b>
          </button>;
        })}
      </div>
    </div>
    <button className="next-stop" aria-label="下一站" disabled={selected===list.length-1} onClick={()=>moveTo(selected+1)}><ChevronsRight/></button>
  </div>;
}
