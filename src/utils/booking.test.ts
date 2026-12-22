import test from 'node:test';
import assert from 'node:assert/strict';
import {
  stepCarouselIndex,
  isValidPhoneNumber,
  validateAppointmentForm,
  hasValidationErrors,
  generateBookingReference,
  validateContactForm,
  hasContactErrors,
  generateInquiryReference,
  type AppointmentFormInput,
  type ContactFormInput,
} from './booking';

test('stepCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(stepCarouselIndex(0, 'next', 3), 1);
  assert.equal(stepCarouselIndex(2, 'next', 3), 0);
  assert.equal(stepCarouselIndex(0, 'prev', 3), 2);
  assert.equal(stepCarouselIndex(1, 'prev', 3), 0);
  assert.equal(stepCarouselIndex(0, 'next', 0), 0);
});

test('isValidPhoneNumber accepts local and international phone formats', () => {
  assert.equal(isValidPhoneNumber('01410-999409'), true);
  assert.equal(isValidPhoneNumber('+880 1410-999409'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('abc-defg-hij'), false);
});

test('validateAppointmentForm flags missing required inputs', () => {
  const emptyInput: AppointmentFormInput = {
    parentName: '',
    phone: '',
    email: 'not-an-email',
    childAge: '',
    serviceId: '',
    preferredDate: '',
    preferredSlot: 'Morning (9:00 AM – 12:00 PM)',
    notes: '',
  };

  const errors = validateAppointmentForm(emptyInput);
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.parentName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.childAge);
  assert.ok(errors.serviceId);
  assert.ok(errors.preferredDate);
});

test('validateAppointmentForm passes for complete valid booking input', () => {
  const validInput: AppointmentFormInput = {
    parentName: 'Nusrat Jahan',
    phone: '01410-999409',
    email: 'nusrat@example.com',
    childAge: '5',
    serviceId: 'speech-therapy',
    preferredDate: '2026-12-10',
    preferredSlot: 'Morning (9:00 AM – 12:00 PM)',
    notes: 'First assessment',
  };

  const errors = validateAppointmentForm(validInput);
  assert.equal(hasValidationErrors(errors), false);
});

test('generateBookingReference produces consistent BM-2026-XXXX codes', () => {
  assert.equal(generateBookingReference(42), 'BM-2026-1042');
  assert.match(generateBookingReference(), /^BM-2026-\d{4}$/);
});

test('validateContactForm flags invalid or missing contact fields and accepts valid input', () => {
  const invalid: ContactFormInput = {
    fullName: 'A',
    phone: '123',
    email: 'bad-email',
    topic: 'General Inquiry',
    message: 'Hi',
  };
  const errs = validateContactForm(invalid);
  assert.equal(hasContactErrors(errs), true);
  assert.ok(errs.fullName);
  assert.ok(errs.phone);
  assert.ok(errs.email);
  assert.ok(errs.message);

  const valid: ContactFormInput = {
    fullName: 'Mahmudul Hasan',
    phone: '01711-234567',
    email: 'mahmud@example.com',
    topic: 'Speech & Language Therapy',
    message: 'We would like to schedule an assessment for our 4-year-old son.',
  };
  assert.equal(hasContactErrors(validateContactForm(valid)), false);
  assert.equal(generateInquiryReference(7), 'INQ-2026-1007');
});
