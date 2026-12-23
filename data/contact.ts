/**
 * Editable contact configuration for LensCameo Motion Production.
 *
 * Leave any field empty ("") if you do not want it displayed publicly.
 * Never add placeholder phone numbers, emails, handles, or addresses here.
 *
 * - phone: Display/tel string, e.g. "+91 98100 00000"
 * - whatsapp: Digits only with country code for wa.me links, e.g. "919810000000"
 * - email: Public enquiry email address, e.g. "hello@lenscameo.in"
 * - instagramHandle: Handle without "@", e.g. "lenscameo"
 * - instagramUrl: Full profile URL, e.g. "https://instagram.com/lenscameo"
 * - studioAddress: Public studio address (leave empty if you work on location)
 * - mapEmbedUrl: Optional HTTPS map embed URL (rendered ONLY when studioAddress is also set)
 * - submissionEndpoint: Optional POST endpoint URL that accepts JSON enquiries and returns 2xx on receipt
 */
export interface ContactConfig {
  phone: string;
  whatsapp: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  studioAddress: string;
  mapEmbedUrl: string;
  submissionEndpoint: string;
  serviceAreas: readonly string[];
  serviceAreaStatement: string;
}

export const contactConfig: ContactConfig = {
  phone: '+917296096397',
  whatsapp: '917296096397',
  email: 'ask@lenscameo.com',
  instagramHandle: '',
  instagramUrl: 'https://www.instagram.com/lenscameo',
  studioAddress: '',
  mapEmbedUrl: '',
  submissionEndpoint: '',
  serviceAreas: ['Delhi', 'Gurugram', 'Noida', 'Ghaziabad', 'Faridabad'],
  serviceAreaStatement:
    'We cover Delhi, Gurugram, Noida, Ghaziabad, and Faridabad.',
};

