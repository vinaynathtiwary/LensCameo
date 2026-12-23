import type { PortfolioCategory, PortfolioFormat } from './portfolio';
type Collection = {
  slug: PortfolioCategory;
  title: string;
  image: string;
  tile: boolean;
};
export const collections: Collection[] = [
  {
    slug: 'weddings-pre-weddings',
    title: 'Weddings',
    image: '/images/editorial/wedding-motif.webp',
    tile: true,
  },
  {
    slug: 'birthdays-family',
    title: 'Birthdays & Family',
    image: '/images/editorial/portrait-light.webp',
    tile: true,
  },
  {
    slug: 'automotive',
    title: 'Automotive',
    image: '/images/editorial/auto-motion.webp',
    tile: true,
  },
  {
    slug: 'documentaries',
    title: 'Documentaries',
    image: '/images/editorial/doc-study.webp',
    tile: true,
  },
  {
    slug: 'brands',
    title: 'Brands',
    image: '/images/editorial/about-studio.webp',
    tile: true,
  },
  {
    slug: 'portraits',
    title: 'Portraits',
    image: '/images/editorial/portrait-light.webp',
    tile: false,
  },
  {
    slug: 'social-videos',
    title: 'Short-form social videos',
    image: '/images/editorial/doc-study.webp',
    tile: false,
  },
];
export function portfolioPath(
  category: PortfolioCategory,
  format: PortfolioFormat,
) {
  return (
    '/work/' +
    (category === 'weddings-pre-weddings' ? 'weddings' : category) +
    '/' +
    format
  );
}
export const portfolios = collections.flatMap((c) =>
  (['photo', 'film'] as const)
    .filter((f) => c.tile || f === (c.slug === 'portraits' ? 'photo' : 'film'))
    .map((format) => ({
      ...c,
      format,
      path: portfolioPath(c.slug, format),
    })),
);
