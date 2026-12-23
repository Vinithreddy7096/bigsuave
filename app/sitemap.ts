import {siteUrl} from '@/lib/seo';
export default function sitemap(){return ['','music','music/rotation','videos','videos/rotation','shows','about','gallery','epk','contact','privacy','terms'].map(path=>({url:`${siteUrl}/${path}`}))}
