import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatFileSize,
  generateCertificateId,
  isSafeHttpOrRelativeUrl,
  isValidCertificateId,
  MAX_REFERENCE_FILE_BYTES,
  validateExtendedInquiry,
  validateReferenceFile,
} from './validation.ts';

test('validateReferenceFile accepts safe file types within 10 MB', () => {
  assert.equal(validateReferenceFile({ name: 'brand-brief.pdf', size: 2048 }), undefined);
  assert.equal(validateReferenceFile({ name: 'moodboard.PNG', size: MAX_REFERENCE_FILE_BYTES }), undefined);
  assert.equal(validateReferenceFile(null), undefined);
});

test('validateReferenceFile rejects disallowed extensions and oversized files', () => {
  assert.ok(validateReferenceFile({ name: 'script.exe', size: 1024 }));
  assert.ok(validateReferenceFile({ name: 'video.pdf', size: MAX_REFERENCE_FILE_BYTES + 1 }));
  assert.ok(validateReferenceFile({ name: 'empty.pdf', size: 0 }));
});

test('validateExtendedInquiry checks required fields and brief length', () => {
  const invalid = validateExtendedInquiry({
    name: 'A',
    email: 'bad-email',
    phone: '123',
    businessName: '',
    service: '',
    budget: '',
    deadline: '',
    message: 'Too short',
    additionalNotes: '',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateExtendedInquiry(
    {
      name: 'Priya Kumar',
      email: 'priya@example.com',
      phone: '+91 98765 43210',
      businessName: 'Studio Priya',
      service: 'Branding & Identity',
      budget: '₹15,000 – ₹30,000',
      deadline: '2027-01-15',
      message: 'We need a logo suite, color guide, and stationery design for our upcoming launch.',
      additionalNotes: 'Clean modern aesthetic',
    },
    { name: 'reference.pdf', size: 120_000 },
  );
  assert.equal(valid.isValid, true);
});

test('certificate ID generation and validation enforce safe format', () => {
  const certId = generateCertificateId(2026);
  assert.match(certId, /^AS-2026-[A-Z0-9]{6}$/);
  assert.equal(isValidCertificateId(certId), true);
  assert.equal(isValidCertificateId('bad id with spaces'), false);
  assert.equal(isValidCertificateId('../secret'), false);
});

test('isSafeHttpOrRelativeUrl rejects javascript and protocol-relative URLs', () => {
  assert.equal(isSafeHttpOrRelativeUrl('https://example.com/resource.pdf'), true);
  assert.equal(isSafeHttpOrRelativeUrl('/assets/sample.jpg'), true);
  assert.equal(isSafeHttpOrRelativeUrl(''), true);
  assert.equal(isSafeHttpOrRelativeUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpOrRelativeUrl('http://insecure.example.com'), false);
  assert.equal(isSafeHttpOrRelativeUrl('//evil.example.com'), false);
});

test('formatFileSize prints readable units', () => {
  assert.equal(formatFileSize(500), '500 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(2 * 1024 * 1024), '2.00 MB');
});
