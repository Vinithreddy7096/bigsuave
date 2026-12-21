import './globals.css';
import './interior.css';
import './desktop-release.css';
import './social.css';
import './session.css';
import {Header,Footer,Player} from '@/components/artist';
export const metadata = {metadataBase:new URL('https://big-suave.vercel.app'),title:{default:'Big Suave | Official Website',template:'%s | Big Suave'},description:'Official website of Miami recording artist Big Suave. Listen to music, watch videos, discover shows, and connect with Big Suave.',openGraph:{title:'Big Suave | Official Website',description:'Music, visuals and the latest from Miami recording artist Big Suave.',type:'website',images:['/Big-Suave-desktop.webp']},twitter:{card:'summary_large_image'}};
export default function Layout({children}: {children:React.ReactNode}) {return <html lang="en"><body><Header/>{children}<Footer/><Player/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Big Suave',url:'https://big-suave.vercel.app',jobTitle:'Recording artist',sameAs:['https://www.instagram.com/bigsuavemiami/','https://www.youtube.com/@bigsuavemusic']})}}/></body></html>}
