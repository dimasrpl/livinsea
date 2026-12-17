import type { DivisionId } from '../data/livinseaData';

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  division: DivisionId;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,20}$/;

export function validateContactForm(
  values: ContactFormValues,
  lang: 'id' | 'en' = 'en',
): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name =
      lang === 'id'
        ? 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).'
        : 'Please enter your full name (at least 2 characters).';
  }

  if (!email) {
    errors.email =
      lang === 'id'
        ? 'Mohon masukkan alamat email Anda.'
        : 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email =
      lang === 'id'
        ? 'Mohon masukkan alamat email yang valid (contoh: nama@contoh.com).'
        : 'Please enter a valid email address (e.g. name@example.com).';
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone =
      lang === 'id'
        ? 'Mohon masukkan nomor telepon atau WhatsApp yang valid.'
        : 'Please enter a valid phone or WhatsApp number.';
  }

  if (subject.length < 3) {
    errors.subject =
      lang === 'id'
        ? 'Mohon tentukan subjek atau layanan yang ditanyakan.'
        : 'Please specify a subject or service inquiry.';
  }

  if (message.length < 10) {
    errors.message =
      lang === 'id'
        ? 'Mohon masukkan pesan (minimal 10 karakter).'
        : 'Please enter a message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
