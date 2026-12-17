import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './validation';

test('validateContactForm catches missing required fields and malformed email/phone', () => {
  const result = validateContactForm({
    name: '',
    email: 'invalid',
    phone: '12',
    division: 'seafood',
    subject: '',
    message: 'hi',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm passes for valid inquiry across divisions', () => {
  const result = validateContactForm({
    name: 'Budi Santoso',
    email: 'budi@example.com',
    phone: '+62 811 5814 788',
    division: 'seafood',
    subject: 'Seafood QC Inspection',
    message: 'We need QC inspection across two packers in East Java next month.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm returns Indonesian validation messages when lang is id', () => {
  const result = validateContactForm(
    {
      name: '',
      email: '',
      phone: '',
      division: 'dental',
      subject: '',
      message: '',
    },
    'id',
  );

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name?.includes('Mohon masukkan nama'));
  assert.ok(result.errors.email?.includes('Mohon masukkan alamat email'));
});
