import type { ContactConfig } from '../data/contact';
import { shootTypeOptions } from '../data/services';

export interface EnquiryFormValues {
  name: string;
  shootType: string;
  contactMethod: string;
  shootDate: string;
  dateUndecided: boolean;
  cityOrVenue: string;
  brief: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  shootType?: string;
  contactMethod?: string;
}

export type SubmissionMode = 'endpoint' | 'handoff' | 'copy';

export function resolveShootTypeFromParams(
  serviceParam: string | null | undefined,
  shootParam: string | null | undefined,
): string {
  const shoot = shootParam?.trim();
  if (shoot) {
    const exactMatch = shootTypeOptions.find(
      (option) => option.toLowerCase() === shoot.toLowerCase(),
    );
    if (exactMatch) return exactMatch;

    const partialMatch = shootTypeOptions.find((option) =>
      option.toLowerCase().includes(shoot.toLowerCase()),
    );
    if (partialMatch) return partialMatch;
  }

  const service = serviceParam?.trim().toLowerCase();
  if (!service) return '';

  if (service === 'photography' || service === 'photo') {
    return 'Wedding or Pre-Wedding (Photography)';
  }
  if (
    service === 'videography & film production' ||
    service === 'films' ||
    service === 'film' ||
    service === 'videography'
  ) {
    return 'Brand Film';
  }
  if (service.includes('wedding')) {
    return 'Wedding or Pre-Wedding (Photography)';
  }
  if (service.includes('car') || service.includes('automotive')) {
    return 'Car Delivery or Automotive (Photography)';
  }
  if (service.includes('documentary') || service.includes('interview')) {
    return 'Documentary or Interview (Film)';
  }
  if (service.includes('birthday') || service.includes('family')) {
    return 'Birthday or Family Event (Photography)';
  }
  if (service.includes('brand') || service.includes('product')) {
    return 'Brand or Product Shoot (Photography)';
  }
  if (service.includes('portrait')) {
    return 'Portrait Session (Photography)';
  }
  if (service.includes('social')) {
    return 'Short-Form Social Video';
  }

  return '';
}

export function isValidContactMethod(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;

  // Email check
  if (trimmed.includes('@')) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  }

  // Phone / WhatsApp check (at least 7 digits, allows +, spaces, dashes, brackets)
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(trimmed)) {
    return true;
  }

  return false;
}

export function validateEnquiryForm(
  values: EnquiryFormValues,
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.shootType.trim()) {
    errors.shootType = 'Please select the type of shoot you have in mind.';
  }

  if (!values.contactMethod.trim()) {
    errors.contactMethod = 'Please add a phone number or email address so we can reply.';
  } else if (!isValidContactMethod(values.contactMethod)) {
    errors.contactMethod = 'Enter a valid email address or phone number.';
  }

  return errors;
}

export function formatEnquiryMessage(values: EnquiryFormValues): string {
  const lines: string[] = [
    'Hello LensCameo Motion Production,',
    '',
    'I would like to enquire about a shoot.',
    '',
    `Name: ${values.name.trim()}`,
    `Shoot type: ${values.shootType.trim()}`,
    `Contact: ${values.contactMethod.trim()}`,
  ];

  if (values.dateUndecided) {
    lines.push('Preferred date: Date not decided');
  } else if (values.shootDate.trim()) {
    lines.push(`Preferred date: ${values.shootDate.trim()}`);
  }

  if (values.cityOrVenue.trim()) {
    lines.push(`City / venue: ${values.cityOrVenue.trim()}`);
  }

  if (values.brief.trim()) {
    lines.push('');
    lines.push('Brief:');
    lines.push(values.brief.trim());
  }

  return lines.join('\n');
}

export function sanitizeWhatsappNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildWhatsappHref(
  whatsappNumber: string,
  message: string,
): string | null {
  const digits = sanitizeWhatsappNumber(whatsappNumber);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsappQuickHref(
  whatsappNumber: string,
  shootType?: string,
): string | null {
  const label = shootType?.trim() || 'a shoot';
  const text = `Hello LensCameo Motion Production, I would like to enquire about ${label} in Delhi NCR.`;
  return buildWhatsappHref(whatsappNumber, text);
}

export function buildMailtoHref(
  email: string,
  subject: string,
  body: string,
): string | null {
  const trimmed = email.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return null;
  return `mailto:${trimmed}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildTelHref(phone: string): string | null {
  const cleaned = phone.trim().replace(/[^\d+]/g, '');
  if (cleaned.replace(/\D/g, '').length < 7) return null;
  return `tel:${cleaned}`;
}

export function hasConfiguredContactDetails(config: ContactConfig): boolean {
  return Boolean(
    buildTelHref(config.phone) ||
      buildWhatsappQuickHref(config.whatsapp) ||
      (config.email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(config.email.trim())) ||
      config.instagramUrl.trim() ||
      config.studioAddress.trim(),
  );
}

export function getSubmissionMode(config: ContactConfig): SubmissionMode {
  if (config.submissionEndpoint.trim()) {
    return 'endpoint';
  }
  const hasEmail = Boolean(
    config.email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(config.email.trim()),
  );
  const hasWhatsapp = Boolean(sanitizeWhatsappNumber(config.whatsapp).length >= 8);
  if (hasEmail || hasWhatsapp) {
    return 'handoff';
  }
  return 'copy';
}
