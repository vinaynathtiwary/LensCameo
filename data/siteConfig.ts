/**
 * Editable site configuration for LensCameo Motion Production.
 *
 * - siteUrl: Add your real production domain (e.g. "https://lenscameo.in") once live.
 *   When left empty, canonical tags and absolute og:url values are omitted.
 * - logo: Upload your LC monogram or logo to /public/images/ and set src below.
 *   When src is empty, the site renders the clean Cormorant Garamond wordmark.
 * - heroStyle:
 *   - 'split' keeps the opening headline beside the optical artwork frame (recommended default).
 *   - 'wide' switches to a full-width hero photograph with a subtle bottom scrim once you add a wide client photo.
 * - heroMedia: Supply a wide photograph or film still (/public/images/hero.webp).
 * - aboutBtsImage: Replace with a genuine behind-the-scenes photograph for the About page.
 */
export interface LogoConfig {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface MediaSlotConfig {
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
  isEditorialPreview?: boolean;
}

export interface SiteConfig {
  brandName: string;
  brandSubline: string;
  fullBrandName: string;
  siteUrl: string;
  locale: string;
  defaultDescription: string;
  heroStyle: 'split' | 'wide';
  logo: LogoConfig;
  heroMedia: MediaSlotConfig;
  aboutBtsImage: MediaSlotConfig;
  navItems: readonly { label: string; href: string }[];
  howWeWork: readonly {
    stepNumber: string;
    title: string;
    description: string;
  }[];
}

export const siteConfig: SiteConfig = {
  brandName: 'LensCameo',
  brandSubline: 'MOTION PRODUCTION',
  fullBrandName: 'LensCameo Motion Production',
  siteUrl: 'https://www.lenscameo.com',
  locale: 'en_IN',
  defaultDescription:
    'LensCameo Motion Production is a wedding photographer and film studio in Delhi NCR for pre-wedding shoots, engagement, birthday photography, car delivery films, brand films and documentaries in Delhi, Noida, Gurugram, Ghaziabad and Faridabad. January bookings open.',
  heroStyle: 'split',
  logo: {
    src: '/LensCameo-Studio.svg',
    alt: 'LensCameo Motion Production',
    width: 140,
    height: 44,
  },
  heroMedia: {
    src: '/images/editorial/hero-optical.webp',
    alt: 'Editorial still life of a brass prism and vintage glass lens in warm marigold sunlight on charcoal paper',
    caption:
      'Studio optical study — replace with a wide hero photograph or film still in /data/siteConfig.ts.',
    aspectClass: 'aspect-[16/10]',
    isEditorialPreview: true,
  },
  aboutBtsImage: {
    src: '/images/editorial/about-studio.webp',
    alt: 'Editorial still life of an open archival photography book, charcoal notebook, brass pen, and marigold ribbon on warm stone',
    caption:
      'Editorial studio artwork — replace with a genuine behind-the-scenes photograph in /data/siteConfig.ts.',
    aspectClass: 'aspect-[4/3]',
    isEditorialPreview: true,
  },
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  howWeWork: [
    {
      stepNumber: '01',
      title: 'Enquire',
      description: 'Share your shoot type, preferred date and location.',
    },
    {
      stepNumber: '02',
      title: 'Confirm',
      description:
        'Check availability with us and agree on coverage and timing.',
    },
    {
      stepNumber: '03',
      title: 'Shoot',
      description: 'We follow the plan and leave room for unscripted moments.',
    },
    {
      stepNumber: '04',
      title: 'Preview',
      description: 'Ask whether a preview is included and how to share feedback.',
    },
    {
      stepNumber: '05',
      title: 'Delivery',
      description: 'Receive your finished photographs or film.',
    },
  ],
};
// Free-license stock video (Pexels License, free for commercial use, no attribution required):
// Indian wedding ceremony, Pexels video 15157496. Streamed from Pexels CDN; not committed to repo.
export const heroReel: string =
  'https://videos.pexels.com/video-files/15157496/15157496-hd_1920_1080_25fps.mp4';
