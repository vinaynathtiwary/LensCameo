import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';
import { imageKey, type PageInfo } from '@/data/pages';
export const absolute = (path: string) =>
  new URL(path, siteConfig.siteUrl).href;
export function buildPageMetadata({
  title,
  description,
  path,
  image,
}: PageInfo): Metadata {
  const full = title + ' | LensCameo';
  const url = absolute(path);
  const preview = {
    url: absolute(
      path.startsWith('/work/') ? image : '/share/' + imageKey(path),
    ),
    alt: full,
    ...(!path.startsWith('/work/') && { width: 1200, height: 630 }),
  };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: full,
      description,
      type: 'website',
      url,
      siteName: siteConfig.fullBrandName,
      locale: siteConfig.locale,
      images: [preview],
    },
    twitter: {
      card: 'summary_large_image',
      title: full,
      description,
      images: [preview],
    },
  };
}
