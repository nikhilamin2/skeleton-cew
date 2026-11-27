import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateBookingForm,
  formatBookingReference,
  filterPerformances,
  getNextGalleryIndex,
  getPrevGalleryIndex,
  type BookingFormValues,
} from './booking-validation';
import { PERFORMANCES } from './crew-data';

test('validateBookingForm rejects empty required fields', () => {
  const empty: BookingFormValues = {
    fullName: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    location: '',
    message: '',
  };

  const result = validateBookingForm(empty);
  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.eventType);
  assert.ok(result.errors.eventDate);
  assert.ok(result.errors.location);
});

test('validateBookingForm rejects invalid email and short phone number', () => {
  const invalid: BookingFormValues = {
    fullName: 'Aarav Sharma',
    email: 'invalid-email',
    phone: '123',
    eventType: 'Corporate Gala & Launch',
    eventDate: '2026-12-20',
    location: 'Mumbai',
    message: 'Looking for Tron Dance act',
  };

  const result = validateBookingForm(invalid);
  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.equal(result.errors.fullName, undefined);
});

test('validateBookingForm accepts complete valid enquiry', () => {
  const valid: BookingFormValues = {
    fullName: 'Riya Kapoor',
    email: 'riya@events.example',
    phone: '+91 98765 43210',
    eventType: 'Award Show / Broadcast',
    eventDate: '2026-12-31',
    location: 'Bengaluru, India',
    message: 'Headline midnight performance',
  };

  const result = validateBookingForm(valid);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('formatBookingReference creates deterministic reference ID', () => {
  const ref = formatBookingReference('Riya Kapoor', '2026-12-31');
  assert.equal(ref, 'SDC-RK-261231');
});

test('filterPerformances returns all or matching category items', () => {
  const all = filterPerformances(PERFORMANCES, 'All');
  assert.equal(all.length, 5);

  const tron = filterPerformances(PERFORMANCES, 'Tron Dance');
  assert.equal(tron.length, 1);
  assert.equal(tron[0].id, 'tron-dance');
});

test('gallery navigation wraps cleanly at boundaries', () => {
  assert.equal(getNextGalleryIndex(5, 6), 0);
  assert.equal(getNextGalleryIndex(2, 6), 3);
  assert.equal(getPrevGalleryIndex(0, 6), 5);
  assert.equal(getPrevGalleryIndex(3, 6), 2);
});
