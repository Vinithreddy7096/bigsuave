'use client';
import {useRouter} from 'next/navigation';
import type {ComponentProps} from 'react';

// The current Vinext Link dynamically imports a router namespace that its
// production bundle does not preserve. Use the public router directly.
export default function Link({href,onClick,...props}:ComponentProps<'a'> & {href:string}){
 const router=useRouter();
 return <a {...props} href={href} onClick={event=>{
  onClick?.(event);
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||props.download!==undefined||(props.target&&props.target!=='_self'))return;
  const url=new URL(href,window.location.href);
  if(url.origin!==window.location.origin)return;
  event.preventDefault();
  router.push(url.pathname+url.search+url.hash);
 }}/>;
}
