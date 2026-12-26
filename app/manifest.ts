import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.fullBrandName,
    short_name: 'LensCameo',
    start_url: '/',
    display: 'standalone',
    theme_color: '#24151F',
    background_color: '#FAF8F5',
    icons: [192, 512].map((size) => ({
      src: '/icon-' + size + '.png',
      sizes: size + 'x' + size,
      type: 'image/png',
    })),
  };
}

export const dynamic = 'force-static';
