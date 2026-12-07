import {publicPaths,locales,url,alternates} from '../lib/seo';
export default function sitemap(){return locales.flatMap(locale=>publicPaths.map(path=>({url:url(locale,path),alternates:{languages:alternates(path)}})))}
