import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

export function buildPageMetadata({
  title,
  description,
  path,
  useAbsoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  useAbsoluteTitle?: boolean;
}): Metadata {
  const configuredBase = siteConfig.siteUrl.trim().replace(/\/+$/, '');
  const hasRealDomain = /^https?:\/\/[^/\s]+/i.test(configuredBase);
  const fullUrl = hasRealDomain
    ? `${configuredBase}${path === '/' ? '' : path}`
    : undefined;

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    ...(hasRealDomain && fullUrl
      ? {
          alternates: {
            canonical: fullUrl,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: siteConfig.locale,
      siteName: siteConfig.fullBrandName,
      ...(fullUrl ? { url: fullUrl } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
