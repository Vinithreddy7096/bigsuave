'use client';
import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

export function Backdrop(){
 const ref=useRef<HTMLVideoElement>(null);
 const toggle=useRef(()=>{});
 const [running,setRunning]=useState(false);
 useEffect(()=>{
  const video=ref.current!;
  const hero=video.closest('section')!;
  const portrait=matchMedia('(max-aspect-ratio: 4/5)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true, preference:boolean|null=null;
  let path='', local='', recovering=false, generation=0;
  let timer=0;
  const desired=()=> (preference??!reduced.matches)&&visible&&!document.hidden&&!hero.inert;
  function sync(){
   clearTimeout(timer);
   video.autoplay=desired();
   if(!desired()){video.pause();return}
   video.muted=true;
   if(video.paused)void video.play().catch(()=>{if(video.paused)setRunning(false)});
   if(!local && video.readyState<2)timer=window.setTimeout(recover,5000);
  }
  // A complete local resource also works when the host ignores byte ranges.
  async function recover(){
   if(local||recovering||!desired())return;
   const current=generation;
   recovering=true;
   try{
    const response=await fetch(path,{credentials:'same-origin',cache:'reload'});
    if(!response.ok)throw Error();
    const data=await response.arrayBuffer();
    if(generation!==current)return;
    if(new TextDecoder().decode(data.slice(4,8))!=='ftyp')throw Error();
    local=URL.createObjectURL(new Blob([data],{type:'video/mp4'}));
    video.src=local;
    video.load();
    sync();
   }catch{if(generation===current)setRunning(false)}
   finally{if(generation===current)recovering=false}
  }
  function source(){
   generation++;
   recovering=false;
   if(local)URL.revokeObjectURL(local);
   local='';
   const size=portrait.matches?'mobile':'desktop';
   path='/suave-hero-v9-'+size+'.mp4'+(portrait.matches?'?v=19':'');
   video.defaultMuted=true;
   video.muted=true;
   video.playsInline=true;
   video.setAttribute('webkit-playsinline','');
   video.autoplay=desired();
   video.preload=desired()?'auto':'none';
   video.poster='/Big-Suave-'+size+'.webp'+(portrait.matches?'?v=19':'');
   if(!video.currentSrc.endsWith(path)||video.error){
    video.src=path;
    video.load();
   }
   setRunning(!video.paused);
   sync();
  }
  toggle.current=()=>{
   preference=video.paused;
   if(video.error)source();else sync();
  };
  function reset(){preference=null;sync()}
  const covered=new MutationObserver(sync);
  covered.observe(hero,{attributes:true,attributeFilter:['inert']});
  const viewport=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  viewport.observe(hero);
  video.addEventListener('error',recover);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pageshow',sync);
  portrait.addEventListener('change',source);
  reduced.addEventListener('change',reset);
  source();
  return ()=>{
   generation++;
   clearTimeout(timer);
   viewport.disconnect();
   covered.disconnect();
   video.removeEventListener('error',recover);
   document.removeEventListener('visibilitychange',sync);
   window.removeEventListener('pageshow',sync);
   portrait.removeEventListener('change',source);
   reduced.removeEventListener('change',reset);
   if(local)URL.revokeObjectURL(local);
  };
 },[]);
 return <>
  <video ref={ref} className="backdrop-film" aria-hidden="true" autoPlay muted playsInline loop disablePictureInPicture preload="auto" onPlaying={()=>setRunning(true)} onPause={()=>setRunning(false)} onError={()=>setRunning(false)}>
   <source src="/suave-hero-v9-mobile.mp4?v=19" type="video/mp4" media="(prefers-reduced-motion: no-preference) and (max-aspect-ratio: 4/5)"/>
   <source src="/suave-hero-v9-desktop.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)"/>
  </video>
  <button className="film-toggle" aria-label={running?'Pause background video':'Play background video'} onClick={()=>toggle.current()}>
   {running?<Pause size={15} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}
  </button>
 </>;
}
