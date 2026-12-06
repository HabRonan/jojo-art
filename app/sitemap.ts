import type { MetadataRoute } from 'next';
import { getWorks } from '@/lib/content';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks();
  const pages = ['', '/work', '/exhibitions', '/about', '/contact'].map((p) => ({ url: `${siteUrl}${p}` }));
  return [...pages, ...works.map((w) => ({ url: `${siteUrl}/work/${w.slug}` }))];
}
