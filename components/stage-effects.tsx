'use client';
import {useEffect,useRef} from 'react';

export function StageEffects(){
 const light=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const glow=light.current!;
  const stage=glow.closest('section')!;
  const title=stage.querySelector<HTMLElement>('.signature')!;
  const panels=stage.parentElement!.querySelectorAll<HTMLElement>('.feature,.fanclub');
  const motion=matchMedia('(prefers-reduced-motion: no-preference)');
  let cleanup=()=>{};
  function configure(){
   cleanup();
   if(!motion.matches)return;
   const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
     entry.target.classList.add('onstage');
     observer.unobserve(entry.target);
    }
   },{threshold:0.08});
   panels.forEach(panel=>observer.observe(panel));
   let frame=0;
   function update(){
    frame=0;
    const progress=Math.min(1,Math.max(0,-stage.getBoundingClientRect().top/stage.offsetHeight));
    title.style.transform='translateY('+(-progress*90)+'px)';
    title.style.opacity=String(Math.max(0,1-progress**5));
   }
   function scroll(){if(!frame)frame=requestAnimationFrame(update)}
   function move(e:PointerEvent){
    if(e.pointerType!=='mouse')return;
    const box=stage.getBoundingClientRect();
    glow.style.transform='translate3d('+(e.clientX-box.left)+'px,'+(e.clientY-box.top)+'px,0)';
    glow.style.opacity='1';
   }
   function leave(){glow.style.opacity='0'}
   update();
   stage.addEventListener('pointermove',move);
   stage.addEventListener('pointerleave',leave);
   window.addEventListener('scroll',scroll,{passive:true});
   cleanup=()=>{
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll',scroll);
    stage.removeEventListener('pointermove',move);
    stage.removeEventListener('pointerleave',leave);
    title.style.removeProperty('transform');
    title.style.removeProperty('opacity');
    leave();
   };
  }
  configure();
  motion.addEventListener('change',configure);
  return ()=>{cleanup();motion.removeEventListener('change',configure)};
 },[]);
 return <div className="stage-light" ref={light} aria-hidden="true"/>;
}
