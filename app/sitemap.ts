import { portfolios } from '@/data/collections';
import type { MetadataRoute } from 'next';
import { pages } from '@/data/pages';
import { stories, published } from '@/lib/published';
import { absolute } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => p.path),
    ...portfolios
      .filter((c) =>
        published.some((p) => p.category === c.slug && p.format === c.format),
      )
      .map((c) => c.path),
    ...stories.map((s) => '/work/' + s.id),
  ].map((path) => ({ url: absolute(path) }));
}

export const dynamic = 'force-static';
