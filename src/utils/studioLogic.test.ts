import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS, SERVICES } from './studioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  filterPortfolio,
  filterServices,
  validateInquiryForm,
} from './studioLogic';

test('services catalog includes 16 distinct services across categories', () => {
  assert.equal(SERVICES.length, 16);
  assert.equal(filterServices(SERVICES, 'All').length, 16);

  const designItems = filterServices(SERVICES, 'Design & Identity');
  assert.equal(designItems.length, 4);
  assert.ok(designItems.every((s) => s.category === 'Design & Identity'));

  const webItems = filterServices(SERVICES, 'Web & Tech');
  assert.equal(webItems.length, 4);
  assert.ok(webItems.some((s) => s.title === 'Website & Web Development'));
});

test('portfolio filtering narrows projects accurately by discipline', () => {
  assert.equal(filterPortfolio(PORTFOLIO_PROJECTS, 'All').length, PORTFOLIO_PROJECTS.length);
  const branding = filterPortfolio(PORTFOLIO_PROJECTS, 'Branding');
  assert.equal(branding.length, 1);
  assert.equal(branding[0].title, 'Kora Atelier Brand Identity');

  const printSocial = filterPortfolio(PORTFOLIO_PROJECTS, 'Print & Social');
  assert.equal(printSocial.length, 2);
});

test('validateInquiryForm flags missing and invalid fields', () => {
  const emptyResult = validateInquiryForm({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.service);
  assert.ok(emptyResult.errors.message);
  assert.equal(emptyResult.errors.phone, undefined);

  const badEmailResult = validateInquiryForm({
    name: 'Karthik',
    email: 'not-an-email',
    phone: '123',
    service: 'Graphic Design',
    budget: 'Under ₹5,000',
    message: 'Too short',
  });
  assert.equal(badEmailResult.isValid, false);
  assert.ok(badEmailResult.errors.email);
  assert.ok(badEmailResult.errors.phone);
  assert.ok(badEmailResult.errors.message);
});

test('validateInquiryForm accepts valid client inquiry', () => {
  const valid = validateInquiryForm({
    name: 'Priya Dharshini',
    email: 'priya@example.com',
    phone: '+91 90000 12345',
    service: 'UI/UX & Web Design',
    budget: '₹15,000 – ₹30,000',
    message: 'Looking for a complete studio website redesign and portfolio setup.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppUrl and buildMailtoUrl encode details properly', () => {
  const sample = {
    name: 'Arjun',
    email: 'arjun@example.com',
    service: 'Branding & Identity',
    message: 'Need logo and stationery suite.',
  };

  const waNoPhone = buildWhatsAppUrl(sample, '');
  assert.ok(waNoPhone.startsWith('https://wa.me/?text='));
  assert.ok(waNoPhone.includes('Branding%20%26%20Identity'));

  const waWithPhone = buildWhatsAppUrl(sample, '+91 98765 43210');
  assert.ok(waWithPhone.startsWith('https://wa.me/919876543210?text='));

  const mailto = buildMailtoUrl(sample);
  assert.ok(mailto.startsWith('mailto:ascreativehub88@gmail.com?'));
  assert.ok(mailto.includes('Branding%20%26%20Identity'));
});
