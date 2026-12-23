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
 * - heroMedia: Supply a wide photograph or film still (/public/images/hero.jpg).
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
    'Photography, videography, and cinematography for weddings, family celebrations, car deliveries, documentaries, and brands across Delhi NCR.',
  heroStyle: 'split',
  logo: {
    src: '',
    alt: 'LensCameo Motion Production',
    width: 140,
    height: 44,
  },
  heroMedia: {
    src: '/images/editorial/hero-optical.jpg',
    alt: 'Editorial still life of a brass prism and vintage glass lens in warm marigold sunlight on charcoal paper',
    caption: 'Studio optical study — replace with a wide hero photograph or film still in /data/siteConfig.ts.',
    aspectClass: 'aspect-[16/10]',
    isEditorialPreview: true,
  },
  aboutBtsImage: {
    src: '/images/editorial/about-studio.jpg',
    alt: 'Editorial still life of an open archival photography book, charcoal notebook, brass pen, and marigold ribbon on warm stone',
    caption: 'Editorial studio artwork — replace with a genuine behind-the-scenes photograph in /data/siteConfig.ts.',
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
      title: 'The conversation',
      description:
        'We start with a phone call or meeting to hear what is happening, who matters most in the frame, and what you hope to keep from the day.',
    },
    {
      stepNumber: '02',
      title: 'The plan',
      description:
        'We walk through locations, lighting windows, family schedules, or interview prompts ahead of time so nobody is guessing on the day itself.',
    },
    {
      stepNumber: '03',
      title: 'The shoot',
      description:
        'We work steadily and unobtrusively across Delhi NCR — close enough to catch a quiet reaction, stepped back enough to let the room breathe.',
    },
    {
      stepNumber: '04',
      title: 'The edit',
      description:
        'Photographs are sequenced and graded with natural colour. Films are cut for pacing, sound, and clarity — never buried under unnecessary effects.',
    },
  ],
};

