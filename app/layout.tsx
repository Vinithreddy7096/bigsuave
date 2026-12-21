import './globals.css';
import './interior.css';
import './desktop-release.css';
import './social.css';
import './session.css';
import {Header,Footer,Player} from '@/components/artist';
import {Analytics} from '@vercel/analytics/next';
import {JsonLd} from '@/components/json-ld';
import {siteUrl,homeTitle,homeDescription,artistSchema} from '@/lib/seo';
export const metadata = {metadataBase:new URL(siteUrl),title:{default:homeTitle,template:'%s | Big Suave'},description:homeDescription,twitter:{card:'summary_large_image'}};
export default function Layout({children}: {children:React.ReactNode}) {return <html lang="en"><body><Header/>{children}<Footer/><Player/><JsonLd data={artistSchema}/><Analytics/></body></html>}
