import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/brand';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/download', '/request', '/changelog', '/privacy', '/terms'];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));
}
