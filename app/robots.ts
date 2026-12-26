import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.siteUrl.trim().replace(/\/+$/, '');
  const hasRealDomain = /^https?:\/\/[^/\s]+/i.test(base);

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(hasRealDomain ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}

export const dynamic = 'force-static';
