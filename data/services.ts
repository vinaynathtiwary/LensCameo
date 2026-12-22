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
  workHref: string;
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
        moment:
          'From a quiet pre-wedding morning walk in central Delhi to the colour and pace of a haldi, sangeet, or wedding ceremony with both families.',
        deliverable:
          'Enquire for pre-wedding stills, full wedding-day coverage, or selected ceremony coverage shaped as a cohesive gallery.',
        workHref: '/work?category=weddings-pre-weddings&format=photo',
        enquiryShootType: 'Wedding or Pre-Wedding (Photography)',
      },
      {
        id: 'photo-family',
        title: 'Birthdays & family events',
        moment:
          'Milestone birthdays, anniversaries, housewarmings, and multi-generational gatherings where grandparents, cousins, and friends share the same table.',
        deliverable:
          'Enquire for candid event photography alongside relaxed family portraits taken before the crowd thins out.',
        workHref: '/work?category=birthdays-family&format=photo',
        enquiryShootType: 'Birthday or Family Event (Photography)',
      },
      {
        id: 'photo-automotive',
        title: 'Car deliveries & automotive photography',
        moment:
          'The showroom handover, the cloth coming off the bonnet, your family’s reaction beside the car, and the first drive onto the open road.',
        deliverable:
          'Enquire for delivery-day photographs, exterior and interior details, a reveal film, or photographs and film together.',
        workHref: '/work?category=automotive&format=photo',
        enquiryShootType: 'Car Delivery or Automotive (Photography)',
      },
      {
        id: 'photo-portraits',
        title: 'Portraits',
        moment:
          'Individual portraits for founders, artists, authors, and families who want calm, direct photographs without stiff studio poses.',
        deliverable:
          'Enquire for on-location portrait sessions at your home, workplace, or an outdoor setting in Delhi NCR.',
        workHref: '/work?category=documentaries&format=photo',
        enquiryShootType: 'Portrait Session (Photography)',
      },
      {
        id: 'photo-brands',
        title: 'Brand & product photography',
        moment:
          'A maker’s workshop, a hospitality space opening in Gurugram, or a tactile product line photographed in the setting it belongs in.',
        deliverable:
          'Enquire for product stills, workspace documentation, and editorial imagery planned around your campaign or catalogue.',
        workHref: '/work?category=brands&format=photo',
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
        moment:
          'The pause before the ceremony begins, the laughter across a courtyard, and the vows and toasts spoken by people who know you well.',
        deliverable:
          'Enquire for a pre-wedding film, wedding highlight edit, or longer documentary-style wedding film.',
        workHref: '/work?category=weddings-pre-weddings&format=film',
        enquiryShootType: 'Wedding or Pre-Wedding (Film)',
      },
      {
        id: 'film-events',
        title: 'Event highlights',
        moment:
          'Family celebrations, launches, panel evenings, and community gatherings where the energy builds room by room.',
        deliverable:
          'Enquire for a concise event highlight film capturing speakers, reactions, and the atmosphere of the venue.',
        workHref: '/work?category=birthdays-family',
        enquiryShootType: 'Event Highlights (Film)',
      },
      {
        id: 'film-automotive',
        title: 'Car-delivery reveals',
        moment:
          'The keys changing hands, the first start-up sound, your parents seeing the car in person, and that quiet drive home from the showroom.',
        deliverable:
          'Enquire for a car-delivery reveal film on its own, or pair it with delivery-day still photography.',
        workHref: '/work?category=automotive&format=film',
        enquiryShootType: 'Car-Delivery Reveal (Film)',
      },
      {
        id: 'film-documentary',
        title: 'Documentaries & interviews',
        moment:
          'Stories of craft, neighbourhoods, founders, and public initiatives told directly through the people living the work every day.',
        deliverable:
          'Enquire for sit-down interviews, observational documentary filming, and edited short-form documentary pieces.',
        workHref: '/work?category=documentaries&format=film',
        enquiryShootType: 'Documentary or Interview (Film)',
      },
      {
        id: 'film-brand',
        title: 'Brand films',
        moment:
          'Introducing a new studio, showing how a product is actually built, or letting a leadership team speak plainly to their audience.',
        deliverable:
          'Enquire for a primary brand film planned around a written brief, location schedule, and clear interview structure.',
        workHref: '/work?category=brands&format=film',
        enquiryShootType: 'Brand Film',
      },
      {
        id: 'film-social',
        title: 'Short-form social videos',
        moment:
          'Vertical cuts built for Instagram Reels or campaign rollouts without losing the framing, sound clarity, or pacing of a proper shoot.',
        deliverable:
          'Enquire for vertical short-form edits shot specifically for mobile viewing or adapted from a wider production.',
        workHref: '/work?category=brands&format=film',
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
