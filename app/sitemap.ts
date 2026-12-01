import type { MetadataRoute } from 'next';
import {company,services} from '@/lib/content';
export default function sitemap():MetadataRoute.Sitemap {if(!company.origin)return [];return ['','/about','/services','/training','/gallery','/contact','/faqs',...services.map(s=>`/services/${s.slug}`)].map(path=>({url:`${company.origin}${path}`}))}
