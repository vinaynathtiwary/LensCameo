import { contactConfig } from './contact';
export const areas = new Intl.ListFormat('en-IN', {
  style: 'long',
  type: 'conjunction',
}).format(contactConfig.serviceAreas);
export const services = [
  {
    slug: 'wedding-photography',
    portfolio: '/work/weddings/photo',
    name: 'Wedding photography',
    image: 'wedding-motif',
    intro: 'LensCameo photographs weddings across ' + areas + '.',
    brief:
      'Send your wedding date, venues and ceremony schedule on WhatsApp to check availability and request a quote.',
    heading: 'Which parts of the wedding should we cover?',
    body: 'Start with the ceremonies you want photographed, from haldi and sangeet to the wedding itself. Tell us which family groups you want together for portraits and when everyone will be in the same place.',
  },
  {
    slug: 'pre-wedding-shoot',
    portfolio: '/work/weddings/photo',
    name: 'Pre-wedding shoot',
    image: 'portrait-light',
    intro:
      'LensCameo creates pre-wedding portraits and films in ' + areas + '.',
    brief:
      'To book, message us on WhatsApp with a preferred date, a location idea and whether you want stills, a film or both.',
    heading: 'How do we choose a setting?',
    body: 'Think of a place where you both feel at ease. A walk together gives us a starting point for candid photographs. If you have a particular portrait in mind, tell us about the light, clothing and backdrop you picture.',
  },
  {
    slug: 'car-delivery-shoot',
    portfolio: '/work/automotive/photo',
    name: 'Car delivery shoot',
    image: 'auto-motion',
    intro:
      'LensCameo photographs and films car deliveries across ' + areas + '.',
    brief:
      'Share the showroom location, delivery date and expected handover time on WhatsApp to check availability and book.',
    heading: 'What happens at the handover?',
    body: 'Tell us when the car will be unveiled and who will receive the keys. We can plan around the first look, family reactions, details of the car and the moment you drive away. Let us know about showroom filming restrictions in advance.',
  },
  {
    slug: 'birthday-photography',
    portfolio: '/work/birthdays-family/photo',
    name: 'Birthday photography',
    image: 'portrait-light',
    intro:
      'LensCameo photographs birthdays and family celebrations in ' +
      areas +
      '.',
    brief:
      'To book, send the party date, venue and start time on WhatsApp and ask us to confirm availability.',
    heading: 'When should photography start?',
    body: 'Work back from the moments you care about, such as the cake cutting or a surprise entrance. If you want portraits before guests arrive, include that time in your enquiry and tell us which family groups to gather.',
  },
  {
    slug: 'brand-documentary-films',
    portfolio: '/work/brands/film',
    name: 'Brand & documentary films',
    image: 'doc-study',
    intro:
      'LensCameo produces brand films, documentaries and interviews across ' +
      areas +
      '.',
    brief:
      'Send a short brief, filming locations and your preferred dates on WhatsApp to discuss coverage and booking.',
    heading: 'What belongs in a film brief?',
    body: 'Describe the audience, the question the film should answer and where it will be shown. List the people available for interviews and the parts of the process we can film, from the workspace to the finished product.',
  },
];
export type PageInfo = {
  path: string;
  title: string;
  description: string;
  image: string;
};
export const mainPages = {
  home: {
    path: '/',
    title: 'Wedding Photographer, Pre-Wedding Shoot & Films in Delhi NCR',
    description:
      'LensCameo Motion Production photographs weddings, birthdays and car deliveries and makes brand and documentary films across Delhi NCR. Enquire on WhatsApp.',
    image: 'hero-optical',
  },
  work: {
    path: '/work',
    title: 'Wedding, Pre-Wedding & Car Delivery Portfolio in Delhi NCR',
    description:
      'Explore LensCameo photography and film categories and request samples for weddings, birthdays, car deliveries and brand stories on WhatsApp.',
    image: 'doc-study',
  },
  services: {
    path: '/services',
    title: 'Photography & Film Services in Delhi NCR',
    description:
      'Compare wedding, pre-wedding, birthday and car delivery photography, brand films and documentary services. Plan your Delhi NCR shoot with LensCameo.',
    image: 'portrait-light',
  },
  about: {
    path: '/about',
    title: 'About Our Delhi NCR Photography & Film Studio',
    description:
      'Meet LensCameo Motion Production and learn how your priorities guide our photography, filming and editing across Delhi NCR.',
    image: 'about-studio',
  },
  contact: {
    path: '/contact',
    title: 'Contact Our Delhi NCR Photo & Film Studio',
    description:
      'Check shoot availability with LensCameo. Choose a shoot type, add your date and location, then send an enquiry on WhatsApp or contact us by email.',
    image: 'hero-optical',
  },
  faq: {
    path: '/faq',
    title: 'Photography & Film Booking FAQs',
    description:
      'Find out how to request a quote, discuss delivery, check travel costs and confirm advance and cancellation terms for a LensCameo shoot.',
    image: 'about-studio',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy & Enquiry Information',
    description:
      'Learn what information you enter in the LensCameo enquiry form, how the WhatsApp handoff works and how to contact the studio about your data.',
    image: 'about-studio',
  },
} satisfies Record<string, PageInfo>;
export const servicePages = services.map((s) => ({
  ...s,
  path: '/services/' + s.slug,
  title: s.name + ' in Delhi NCR',
  description: s.intro + ' Check availability and request a quote on WhatsApp.',
}));
type CityPage = PageInfo & {
  city: string;
  paragraphs: string[];
  photos: { src: string; alt: string }[];
  questions: [string, string][];
};
const cityContent: Partial<
  Record<
    'delhi' | 'gurugram' | 'noida' | 'ghaziabad' | 'faridabad',
    Omit<CityPage, 'path' | 'city'>
  >
> = {};
export const cityPages: CityPage[] = contactConfig.serviceAreas.flatMap(
  (city) => {
    const key = city.toLowerCase() as keyof typeof cityContent;
    const page = cityContent[key];
    return page?.paragraphs.some((p) => p.trim())
      ? [{ ...page, city, path: '/locations/' + key }]
      : [];
  },
);
export const pages: PageInfo[] = [
  ...Object.values(mainPages),
  ...servicePages,
  ...cityPages,
];
export const imageKey = (path: string) =>
  path === '/' ? 'home' : path.slice(1).replaceAll('/', '-');
