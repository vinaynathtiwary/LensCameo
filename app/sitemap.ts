import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.trim().replace(/\/+$/, '');
  if (!/^https?:\/\/[^/\s]+/i.test(base)) {
    return [];
  }

  const routes = ['', '/work', '/services', '/about', '/contact'];
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === '/work' ? 'monthly' : 'yearly',
    priority: route === '' ? 1 : 0.8,
  }));
}
