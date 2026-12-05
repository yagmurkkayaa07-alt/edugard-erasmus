'use client';
import {useEffect,useRef,useState} from 'react';
export default function GardenMotion({pauseLabel,resumeLabel}){
 const root=useRef(null);const [paused,setPaused]=useState(false);
 useEffect(()=>{const el=root.current?.closest('.hero');if(!el)return;const move=e=>{const b=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-b.left)/b.width*100)+'%');el.style.setProperty('--my',((e.clientY-b.top)/b.height*100)+'%')};if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!paused)el.addEventListener('pointermove',move);return()=>el.removeEventListener('pointermove',move)},[paused]);
 return <div ref={root} className={'motion-layer'+(paused?' paused':'')}><div className="pollen" aria-hidden="true">{Array.from({length:38},(_,i)=><i key={i} style={{'--x':(i*37%101)+'%','--y':(i*61%97)+'%','--s':(2+i%4)+'px','--d':(8+i%13)+'s','--delay':(-i*.79)+'s'}}/>)}</div><button type="button" className="motion-toggle" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?'▷':'Ⅱ'} <span>{paused?resumeLabel:pauseLabel}</span></button></div>
}