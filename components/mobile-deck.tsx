'use client';
import {useEffect,useRef} from 'react';
import {ChevronDown,ChevronUp} from 'lucide-react';

export function MobileDeck(){
 const controls=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const bar=controls.current!;
  const root=document.documentElement;
  const panels=Array.from(document.querySelectorAll<HTMLElement>('#home,.billboard>.feature,#signup,footer'));
  const phone=matchMedia('(max-width:700px), (pointer:coarse) and (max-width:1024px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const [prev,next]=bar.querySelectorAll('button');
  let active=0,lockedUntil=0, start:Touch|undefined;
  function display(index:number){
   active=index;
   panels.forEach((panel,i)=>{
    panel.inert=i!==index;
    panel.classList.toggle('covered',i>index);
   });
   prev.disabled=index===0;
   next.disabled=index===panels.length-1;
   bar.querySelector('span')!.textContent=(index+1)+' / '+panels.length;
  }
  function move(delta:number){
   const now=performance.now();
   if(!phone.matches||now<lockedUntil||document.querySelector('[role=dialog]'))return;
   const panel=panels[active];
   if(delta>0 && panel.scrollHeight-panel.clientHeight-panel.scrollTop>2)return;
   if(delta<0 && panel.scrollTop>1)return;
   const target=active+delta;
   if(!panels[target])return;
   lockedUntil=now+(reduced.matches?80:300);
   display(target);
  }
  function sync(){
   root.classList.remove('panel-ready');
   root.classList.toggle('panel-mode',phone.matches);
   if(phone.matches){
    const id=location.hash.slice(1);
    display(id ? Math.max(0,panels.findIndex(p=>p.id===id||p.id==='panel-'+id)) : 0);
    void bar.offsetWidth;
    root.classList.add('panel-ready');
   }else reset();
  }
  function reset(){
   root.classList.remove('panel-mode','panel-ready');
   panels.forEach(p=>{p.inert=false;p.classList.remove('covered')});
  }
  function begin(e:TouchEvent){
   start=phone.matches&&e.touches.length===1&&(panels[active].contains(e.target as Node)||(e.target as Element).closest('header'))?e.touches[0]:undefined;
  }
  function drag(e:TouchEvent){
   if(!start)return;
   if(e.touches.length!==1||(window.visualViewport?.scale??1)>1){start=undefined;return}
   const dy=start.clientY-e.touches[0].clientY;
   if(Math.abs(dy)<36)return;
   const vertical=Math.abs(dy)>Math.abs(start.clientX-e.touches[0].clientX);
   start=undefined;
   if(vertical)move(Math.sign(dy));
  }
  const up=()=>move(-1),down=()=>move(1);
  function key(e:KeyboardEvent){
   if(!phone.matches||e.target instanceof HTMLInputElement||document.querySelector('[role=dialog]'))return;
   if(['ArrowDown','PageDown'].includes(e.key))down();
   if(['ArrowUp','PageUp'].includes(e.key))up();
  }
  function wheel(e:WheelEvent){if(Math.abs(e.deltaY)>20&&!e.ctrlKey)move(Math.sign(e.deltaY))}
  sync();
  const abort=new AbortController();
  const options={signal:abort.signal,passive:true};
  phone.addEventListener('change',sync,options);
  window.addEventListener('hashchange',sync,options);
  window.addEventListener('keydown',key,options);
  window.addEventListener('wheel',wheel,options);
  window.addEventListener('touchstart',begin,options);
  window.addEventListener('touchmove',drag,options);
  prev.addEventListener('click',up,options);
  next.addEventListener('click',down,options);
  return ()=>{abort.abort();reset()};
 },[]);
 return <div className="panel-controls" ref={controls}>
  <button aria-label="Previous section"><ChevronUp size={18}/></button>
  <span aria-live="polite"/>
  <button aria-label="Next section"><ChevronDown size={18}/></button>
 </div>
}
