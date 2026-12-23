/**
 * Single editable portfolio collection for LensCameo Motion Production.
 *
 * Currently displays bespoke editorial artwork graphics as clearly labelled preview slots
 * so no stock or AI photography is misrepresented as a commissioned client shoot.
 *
 * Replace each entry with your commissioned assets:
 * - coverImage: path in /public/images/... (e.g. "/images/mehta-wedding-cover.jpg")
 * - galleryImages: array of { src, alt, caption } for photography projects
 * - videoUrl: YouTube URL, Vimeo URL, or direct .mp4 path for film projects
 * - videoPoster: still frame shown before the visitor clicks play
 * - isPreview: set to false once real commissioned media is added
 */

export type PortfolioCategory =
  | 'weddings-pre-weddings'
  | 'birthdays-family'
  | 'automotive'
  | 'documentaries'
  | 'brands'
  | 'portraits'
  | 'social-videos';

export type PortfolioFormat = 'photo' | 'film';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  format: PortfolioFormat;
  location: string;
  orientation: 'landscape' | 'portrait';
  plateNumber: string;
  coverImage: string;
  coverAlt: string;
  caption: string;
  summary: string;
  galleryImages: GalleryImage[];
  videoUrl: string;
  uploadDate?: string;
  videoPoster: string;
  featured: boolean;
  isPreview: boolean;
  previewClip?: string;
  story?: GalleryImage[];
  comparison?: { original: GalleryImage; edited: GalleryImage };
  review?: {
    quote: string;
    client: string;
    photo: GalleryImage;
    permissionGranted: boolean;
  };
}

export const portfolioCategories: readonly {
  slug: 'all' | PortfolioCategory;
  label: string;
}[] = [
  { slug: 'all', label: 'All Work' },
  { slug: 'weddings-pre-weddings', label: 'Weddings & Pre-Weddings' },
  { slug: 'birthdays-family', label: 'Birthdays & Family' },
  { slug: 'automotive', label: 'Automotive' },
  { slug: 'documentaries', label: 'Documentaries' },
  { slug: 'brands', label: 'Brands' },
  {slug:'portraits',label:'Portraits'},
  {slug:'social-videos',label:'Short-form social videos'},
];

export const formatFilters: readonly {
  slug: 'all' | PortfolioFormat;
  label: string;
}[] = [
  { slug: 'all', label: 'All Formats' },
  { slug: 'photo', label: 'Photos' },
  { slug: 'film', label: 'Films' },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'wedding-courtyard-series',
    title: 'Morning rituals and courtyard portraits',
    category: 'weddings-pre-weddings',
    format: 'photo',
    location: 'Delhi',
    orientation: 'landscape',
    plateNumber: 'Plate 01',
    coverImage: '/images/editorial/wedding-motif.jpg',
    coverAlt:
      'Editorial preview graphic of marigold blossoms and brass diya on warm ivory cotton paper in sandstone arch light',
    caption:
      'Editorial preview artwork for a Delhi wedding photography story across ceremony and family moments.',
    summary:
      'Replace this slot with a commissioned pre-wedding or wedding photography story — keeping quiet preparation frames alongside the energy of the ceremony.',
    galleryImages: [
      {
        src: '/images/editorial/wedding-motif.jpg',
        alt: 'Editorial preview frame 1 — marigold blossoms and brass diya in morning sunlight',
        caption:
          'Editorial preview · Frame 1 — Replace with preparation light and quiet moments before guests arrive.',
      },
      {
        src: '/images/editorial/portrait-light.jpg',
        alt: 'Editorial preview frame 2 — golden sunlight across lime plaster courtyard wall',
        caption:
          'Editorial preview · Frame 2 — Replace with ceremony frames seen from the family’s perspective.',
      },
      {
        src: '/images/editorial/about-studio.jpg',
        alt: 'Editorial preview frame 3 — open linen-bound archival photography book on warm travertine',
        caption:
          'Editorial preview · Frame 3 — Replace with relaxed family portraits taken in courtyard light.',
      },
    ],
    videoUrl: '',
    videoPoster: '',
    featured: true,
    isPreview: true,
  },
  {
    id: 'automotive-showroom-reveal',
    title: 'Showroom handover and first drive',
    category: 'automotive',
    format: 'film',
    location: 'Gurugram',
    orientation: 'landscape',
    plateNumber: 'Reel 01',
    coverImage: '/images/editorial/auto-motion.jpg',
    coverAlt:
      'Editorial preview graphic of sweeping marigold gold and ivory light trails across deep charcoal',
    caption:
      'Editorial preview artwork for a car-delivery reveal film following handover, family reactions, and the first drive.',
    summary:
      'Replace this slot with a commissioned car-delivery film link (YouTube, Vimeo, or MP4) and a wide poster frame from the handover.',
    galleryImages: [],
    videoUrl: '',
    videoPoster: '/images/editorial/auto-motion.jpg',
    featured: true,
    isPreview: true,
  },
  {
    id: 'documentary-workshop-voices',
    title: 'Craft and conversation on location',
    category: 'documentaries',
    format: 'film',
    location: 'Noida',
    orientation: 'landscape',
    plateNumber: 'Reel 02',
    coverImage: '/images/editorial/doc-study.jpg',
    coverAlt:
      'Editorial preview graphic of 35mm film negative strips illuminated on a warm tungsten light table with a brass loupe',
    caption:
      'Editorial preview artwork for an interview-led documentary short filmed on location with ambient sound.',
    summary:
      'Replace this slot with a commissioned documentary or interview film URL and a horizontal still from the shoot.',
    galleryImages: [],
    videoUrl: '',
    videoPoster: '/images/editorial/doc-study.jpg',
    featured: true,
    isPreview: true,
  },
  {
    id: 'automotive-detail-portraits',
    title: 'Lines, cabin details, and arrival stills',
    category: 'automotive',
    format: 'photo',
    location: 'Noida',
    orientation: 'portrait',
    plateNumber: 'Plate 02',
    coverImage: '/images/editorial/portrait-light.jpg',
    coverAlt:
      'Editorial preview graphic of diagonal afternoon light and geometric shadow on warm plaster',
    caption:
      'Editorial preview artwork for vertical automotive stills highlighting paintwork, cabin details, and family arrival.',
    summary:
      'Replace this slot with portrait-oriented automotive photographs from a showroom delivery or road shoot.',
    galleryImages: [
      {
        src: '/images/editorial/portrait-light.jpg',
        alt: 'Editorial preview frame 1 — light and shadow architectural study',
        caption:
          'Editorial preview · Frame 1 — Replace with exterior proportions in clean daylight before departure.',
      },
      {
        src: '/images/editorial/hero-optical.jpg',
        alt: 'Editorial preview frame 2 — optical brass lens and glass prism light study',
        caption:
          'Editorial preview · Frame 2 — Replace with interior trim, steering wheel, and handover keys.',
      },
      {
        src: '/images/editorial/auto-motion.jpg',
        alt: 'Editorial preview frame 3 — golden light trail motion study',
        caption:
          'Editorial preview · Frame 3 — Replace with the first stop outside the dealership.',
      },
    ],
    videoUrl: '',
    videoPoster: '',
    featured: false,
    isPreview: true,
  },
  {
    id: 'family-milestone-gathering',
    title: 'An evening around the family table',
    category: 'birthdays-family',
    format: 'photo',
    location: 'Ghaziabad',
    orientation: 'landscape',
    plateNumber: 'Plate 03',
    coverImage: '/images/editorial/about-studio.jpg',
    coverAlt:
      'Editorial preview graphic of an open archival album with marigold bookmark and charcoal notebook',
    caption:
      'Editorial preview artwork for milestone birthday coverage, candid laughter, and multi-generational portraits.',
    summary:
      'Replace this slot with genuine photographs from a birthday, anniversary, or family celebration in Delhi NCR.',
    galleryImages: [
      {
        src: '/images/editorial/about-studio.jpg',
        alt: 'Editorial preview frame 1 — archival album study on warm stone',
        caption:
          'Editorial preview · Frame 1 — Replace with guests arriving and welcoming elders.',
      },
      {
        src: '/images/editorial/wedding-motif.jpg',
        alt: 'Editorial preview frame 2 — marigold blossoms and brass lamp in warm light',
        caption:
          'Editorial preview · Frame 2 — Replace with unscripted reactions around the table.',
      },
    ],
    videoUrl: '',
    videoPoster: '',
    featured: false,
    isPreview: true,
  },
  {
    id: 'wedding-evening-film',
    title: 'From haldi sunlight to evening vows',
    category: 'weddings-pre-weddings',
    format: 'film',
    location: 'Faridabad',
    orientation: 'landscape',
    plateNumber: 'Reel 03',
    coverImage: '/images/editorial/hero-optical.jpg',
    coverAlt:
      'Editorial preview graphic of a brass optical prism and vintage glass lens catching warm marigold sunlight',
    caption:
      'Editorial preview artwork for a wedding film built around real ceremony audio and natural transitions.',
    summary:
      'Replace this slot with your wedding highlight or pre-wedding film URL and matching poster still.',
    galleryImages: [],
    videoUrl: '',
    videoPoster: '/images/editorial/hero-optical.jpg',
    featured: false,
    isPreview: true,
  },
  {
    id: 'documentary-field-portraits',
    title: 'People and places of the neighbourhood',
    category: 'documentaries',
    format: 'photo',
    location: 'Delhi',
    orientation: 'portrait',
    plateNumber: 'Plate 04',
    coverImage: '/images/editorial/portrait-light.jpg',
    coverAlt:
      'Editorial preview graphic of sunlit lime plaster wall sliced by lattice window shadows',
    caption:
      'Editorial preview artwork for editorial portraits and environmental studies photographed in available light.',
    summary:
      'Replace this slot with a portrait documentary photo essay showing people inside their working or living spaces.',
    galleryImages: [
      {
        src: '/images/editorial/portrait-light.jpg',
        alt: 'Editorial preview frame 1 — architectural window light study',
        caption:
          'Editorial preview · Frame 1 — Replace with an environmental portrait photographed in natural window light.',
      },
      {
        src: '/images/editorial/doc-study.jpg',
        alt: 'Editorial preview frame 2 — illuminated 35mm film strips on dark table',
        caption:
          'Editorial preview · Frame 2 — Replace with context of the street and tools of the trade.',
      },
    ],
    videoUrl: '',
    videoPoster: '',
    featured: false,
    isPreview: true,
  },
  {
    id: 'brand-atelier-stills',
    title: 'Material, form, and workspace stills',
    category: 'brands',
    format: 'photo',
    location: 'Gurugram',
    orientation: 'portrait',
    plateNumber: 'Plate 05',
    coverImage: '/images/editorial/wedding-motif.jpg',
    coverAlt:
      'Editorial preview graphic of natural objects and brass craft on handmade cotton paper',
    caption:
      'Editorial preview artwork for brand campaign and product imagery photographed in the client’s own space.',
    summary:
      'Replace this slot with commissioned brand or product photographs showcasing texture, packaging, and context.',
    galleryImages: [
      {
        src: '/images/editorial/wedding-motif.jpg',
        alt: 'Editorial preview frame 1 — tactile still life on handmade paper',
        caption:
          'Editorial preview · Frame 1 — Replace with a product study lit simply for natural texture.',
      },
      {
        src: '/images/editorial/about-studio.jpg',
        alt: 'Editorial preview frame 2 — linen notebook and brass pen on stone',
        caption:
          'Editorial preview · Frame 2 — Replace with workspace atmosphere and craft details.',
      },
    ],
    videoUrl: '',
    videoPoster: '',
    featured: false,
    isPreview: true,
  },
  {
    id: 'brand-launch-film',
    title: 'Founder note and product launch reel',
    category: 'brands',
    format: 'film',
    location: 'Delhi',
    orientation: 'landscape',
    plateNumber: 'Reel 04',
    coverImage: '/images/editorial/doc-study.jpg',
    coverAlt:
      'Editorial preview graphic of tungsten-lit analog film strips beside a brass loupe',
    caption:
      'Editorial preview artwork for a concise brand film introducing a team, space, or new release.',
    summary:
      'Replace this slot with a commissioned brand film or short-form campaign reel URL and poster image.',
    galleryImages: [],
    videoUrl: '',
    videoPoster: '/images/editorial/doc-study.jpg',
    featured: false,
    isPreview: true,
  },
];
