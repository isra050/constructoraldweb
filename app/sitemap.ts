import type {MetadataRoute} from 'next';
import {allPaths,absoluteUrl,indexable} from '../lib/seo';
export default function sitemap():MetadataRoute.Sitemap{return indexable?allPaths.map(path=>({url:absoluteUrl(path)})):[]}
