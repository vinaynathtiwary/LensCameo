import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsappHref,
  formatEnquiryMessage,
  getSubmissionMode,
  isValidContactMethod,
  resolveShootTypeFromParams,
  validateEnquiryForm,
} from './enquiry';
import type { ContactConfig } from '../data/contact';

const baseConfig: ContactConfig = {
  phone: '',
  whatsapp: '',
  email: '',
  instagramHandle: '',
  instagramUrl: '',
  studioAddress: '',
  mapEmbedUrl: '',
  submissionEndpoint: '',
  serviceAreas: ['Delhi', 'Gurugram', 'Noida', 'Ghaziabad', 'Faridabad'],
  serviceAreaStatement: 'We cover Delhi, Gurugram, Noida, Ghaziabad, and Faridabad.',
};

test('validateEnquiryForm checks required fields and accepts email or phone', () => {
  const emptyErrors = validateEnquiryForm({
    name: ' ',
    shootType: '',
    contactMethod: '',
    shootDate: '',
    dateUndecided: false,
    cityOrVenue: '',
    brief: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.shootType);
  assert.ok(emptyErrors.contactMethod);

  const validWithPhone = validateEnquiryForm({
    name: 'Ananya Verma',
    shootType: 'Car-Delivery Reveal (Film)',
    contactMethod: '+91 98100 12345',
    shootDate: '',
    dateUndecided: true,
    cityOrVenue: 'Gurugram',
    brief: 'Morning delivery.',
  });
  assert.deepEqual(validWithPhone, {});

  const invalidContact = validateEnquiryForm({
    name: 'Ananya Verma',
    shootType: 'Brand Film',
    contactMethod: 'abc',
    shootDate: '',
    dateUndecided: false,
    cityOrVenue: '',
    brief: '',
  });
  assert.ok(invalidContact.contactMethod);
});

test('isValidContactMethod handles emails and phone numbers', () => {
  assert.equal(isValidContactMethod('ananya@example.com'), true);
  assert.equal(isValidContactMethod('+91 98100 12345'), true);
  assert.equal(isValidContactMethod('9810012345'), true);
  assert.equal(isValidContactMethod('not-an-email@'), false);
  assert.equal(isValidContactMethod('123'), false);
});

test('resolveShootTypeFromParams maps service and shoot query params accurately', () => {
  assert.equal(
    resolveShootTypeFromParams('Photography', 'Car Delivery or Automotive (Photography)'),
    'Car Delivery or Automotive (Photography)',
  );
  assert.equal(
    resolveShootTypeFromParams('Photography', null),
    'Wedding or Pre-Wedding (Photography)',
  );
  assert.equal(
    resolveShootTypeFromParams('Videography & Film Production', null),
    'Brand Film',
  );
});

test('formatEnquiryMessage includes date undecided and optional brief cleanly', () => {
  const msg = formatEnquiryMessage({
    name: 'Rohan Kapoor',
    shootType: 'Documentary or Interview (Film)',
    contactMethod: 'rohan@example.in',
    shootDate: '',
    dateUndecided: true,
    cityOrVenue: 'Noida Sector 62',
    brief: 'Short documentary about our workshop.',
  });
  assert.match(msg, /Name: Rohan Kapoor/);
  assert.match(msg, /Preferred date: Date not decided/);
  assert.match(msg, /City \/ venue: Noida Sector 62/);
  assert.match(msg, /Short documentary about our workshop\./);
});

test('submission mode and contact link builders respond truthfully to config', () => {
  assert.equal(getSubmissionMode(baseConfig), 'copy');
  assert.equal(
    getSubmissionMode({ ...baseConfig, whatsapp: '+91 98100 00000' }),
    'handoff',
  );
  assert.equal(
    getSubmissionMode({
      ...baseConfig,
      submissionEndpoint: 'https://example.com/enquiries',
    }),
    'endpoint',
  );

  assert.equal(buildWhatsappHref('', 'Hi'), null);
  assert.match(
    buildWhatsappHref('+91 98100 00000', 'Hello NCR') ?? '',
    /^https:\/\/wa\.me\/919810000000\?text=Hello%20NCR$/,
  );
  assert.equal(buildMailtoHref('', 'Test', 'Body'), null);
  assert.match(
    buildMailtoHref('hello@example.in', 'Shoot Enquiry', 'Hi') ?? '',
    /^mailto:hello@example\.in\?/,
  );
  assert.equal(buildTelHref('+91 98100 00000'), 'tel:+919810000000');
});
