import type {MetadataRoute} from 'next';
import {allPaths,absoluteUrl,indexable} from '../lib/seo';
export default function sitemap():MetadataRoute.Sitemap{return indexable?allPaths.map(path=>({url:absoluteUrl(path),changeFrequency:path==='/'?'weekly':'monthly',priority:path==='/'?1:path==='/nosotros'?0.6:path.startsWith('/servicios/')?0.8:0.7})):[]}
