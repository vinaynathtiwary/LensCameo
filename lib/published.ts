import approved from '@/data/approved.json';
import type { PortfolioProject } from '@/data/portfolio';
import { portfolios } from '@/data/collections';

export const published = approved as PortfolioProject[];
for (const project of published) {
  if (!portfolios.some(p => p.slug === project.category && p.format === project.format))
    throw new Error('Unsupported portfolio category or format for ' + project.id);
}
export const stories = published;
export const reviews = published.flatMap(p =>
  p.review?.permissionGranted ? [p.review] : [],
);
