import type { MetadataRoute } from 'next';
import { getProducts } from '@/lib/data';
import { SITE } from '@/lib/site';
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [...['', '/gallery', '/menu', '/custom-cakes'].map((p) => ({ url: SITE.url + p })), ...(await getProducts()).map((p) => ({ url: `${SITE.url}/menu/${p.slug}` }))];
}
