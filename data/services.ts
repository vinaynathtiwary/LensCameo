import type { PortfolioCategory } from './portfolio';
/**
 * Editable services data for LensCameo Motion Production.
 * Keep descriptions grounded in real moments and deliverables.
 * Do not add unconfirmed pricing, quantities, packages, or turnaround promises.
 */
export interface ServiceItem {
  id: string;
  title: string;
  moment: string;
  deliverable: string;
  category: PortfolioCategory;
  enquiryShootType: string;
}

export interface ServiceSection {
  id: 'photography' | 'films';
  title: string;
  intro: string;
  workCtaLabel: string;
  workCtaHref: string;
  enquiryCtaLabel: string;
  enquiryServiceParam: string;
  items: readonly ServiceItem[];
}

export const serviceSections: readonly ServiceSection[] = [
  {
    id: 'photography',
    title: 'Photography',
    intro:
      'Still frames built around natural light, honest gestures, and thoughtful sequencing — whether you are gathering a family under one roof or documenting a brand at work.',
    workCtaLabel: 'Browse photography work',
    workCtaHref: '/work?format=photo',
    enquiryCtaLabel: 'Enquire about photography',
    enquiryServiceParam: 'Photography',
    items: [
      {
        id: 'photo-weddings',
        title: 'Pre-weddings & weddings',
        moment: 'Ceremonies, candid family moments and portraits of the couple.',
        deliverable:
          'Enquire for pre-wedding stills, full wedding-day coverage, or selected ceremony coverage shaped as a cohesive gallery.',
        category: 'weddings-pre-weddings',
        enquiryShootType: 'Wedding or Pre-Wedding (Photography)',
      },
      {
        id: 'photo-family',
        title: 'Birthdays & family events',
        moment: 'Birthday parties, anniversaries and group portraits across generations.',
        deliverable:
          'Enquire for candid event photography alongside relaxed family portraits taken before the crowd thins out.',
        category: 'birthdays-family',
        enquiryShootType: 'Birthday or Family Event (Photography)',
      },
      {
        id: 'photo-automotive',
        title: 'Car deliveries & automotive photography',
        moment: 'The unveiling, key handover and first drive, with close-ups of the car.',
        deliverable:
          'Enquire for delivery-day photographs, exterior and interior details, a reveal film, or photographs and film together.',
        category: 'automotive',
        enquiryShootType: 'Car Delivery or Automotive (Photography)',
      },
      {
        id: 'photo-portraits',
        title: 'Portraits',
        moment: 'Relaxed portraits for individuals, families and creative professionals.',
        deliverable:
          'Enquire for on-location portrait sessions at your home, workplace, or an outdoor setting in Delhi NCR.',
        category: 'portraits',
        enquiryShootType: 'Portrait Session (Photography)',
      },
      {
        id: 'photo-brands',
        title: 'Brand & product photography',
        moment: 'Products, workspaces and the people who make them.',
        deliverable:
          'Enquire for product stills, workspace documentation, and editorial imagery planned around your campaign or catalogue.',
        category: 'brands',
        enquiryShootType: 'Brand or Product Shoot (Photography)',
      },
    ],
  },
  {
    id: 'films',
    title: 'Videography & Film Production',
    intro:
      'Sound-led films cut with restraint. We focus on real voices, ambient room tone, and steady camera movement so each film feels grounded in the place it was shot.',
    workCtaLabel: 'Browse films',
    workCtaHref: '/work?format=film',
    enquiryCtaLabel: 'Enquire about film production',
    enquiryServiceParam: 'Videography & Film Production',
    items: [
      {
        id: 'film-weddings',
        title: 'Pre-wedding & wedding films',
        moment: 'From a quiet moment before the ceremony to the vows and toasts.',
        deliverable:
          'Enquire for a pre-wedding film, wedding highlight edit, or longer documentary-style wedding film.',
        category: 'weddings-pre-weddings',
        enquiryShootType: 'Wedding or Pre-Wedding (Film)',
      },
      {
        id: 'film-events',
        title: 'Event highlights',
        moment: 'Highlights of family celebrations, launches and community events.',
        deliverable:
          'Enquire for a concise event highlight film capturing speakers, reactions, and the atmosphere of the venue.',
        category: 'birthdays-family',
        enquiryShootType: 'Event Highlights (Film)',
      },
      {
        id: 'film-automotive',
        title: 'Car-delivery reveals',
        moment: 'The first look, the sound of the engine and the journey home.',
        deliverable:
          'Enquire for a car-delivery reveal film on its own, or pair it with delivery-day still photography.',
        category: 'automotive',
        enquiryShootType: 'Car-Delivery Reveal (Film)',
      },
      {
        id: 'film-documentary',
        title: 'Documentaries & interviews',
        moment: 'Interviews and observational footage of people, places and processes.',
        deliverable:
          'Enquire for sit-down interviews, observational documentary filming, and edited short-form documentary pieces.',
        category: 'documentaries',
        enquiryShootType: 'Documentary or Interview (Film)',
      },
      {
        id: 'film-brand',
        title: 'Brand films',
        moment: 'Introduce a team, tell a founder’s story or show how a product is made.',
        deliverable:
          'Enquire for a primary brand film planned around a written brief, location schedule, and clear interview structure.',
        category: 'brands',
        enquiryShootType: 'Brand Film',
      },
      {
        id: 'film-social',
        title: 'Short-form social videos',
        moment: 'Vertical edits for social campaigns and mobile viewing.',
        deliverable:
          'Enquire for vertical short-form edits shot specifically for mobile viewing or adapted from a wider production.',
        category: 'social-videos',
        enquiryShootType: 'Short-Form Social Video',
      },
    ],
  },
];

export const shootTypeOptions: readonly string[] = [
  'Wedding or Pre-Wedding (Photography)',
  'Wedding or Pre-Wedding (Film)',
  'Birthday or Family Event (Photography)',
  'Event Highlights (Film)',
  'Car Delivery or Automotive (Photography)',
  'Car-Delivery Reveal (Film)',
  'Portrait Session (Photography)',
  'Documentary or Interview (Film)',
  'Brand or Product Shoot (Photography)',
  'Brand Film',
  'Short-Form Social Video',
  'Other shoot',
];
