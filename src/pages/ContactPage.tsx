import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  SITE_BRAND,
  type DivisionId,
  type PageId,
} from '../data/livinseaData';
import { BackToHomeButton } from '../components/BackToHomeButton';
import {
  getDivisionByLanguage,
  getDivisionsByLanguage,
  getSiteStrings,
  type Language,
} from '../data/i18n';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/validation';

interface ContactPageProps {
  lang: Language;
  initialDivision?: DivisionId;
  prefillSubject?: string;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  lang,
  initialDivision = 'seafood',
  prefillSubject = '',
  onNavigate,
}) => {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    division: initialDivision,
    subject: prefillSubject || '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const t = getSiteStrings(lang);
  const divisions = getDivisionsByLanguage(lang);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      division: initialDivision,
      subject: prefillSubject || prev.subject,
    }));
  }, [initialDivision, prefillSubject]);

  const activeDivision = getDivisionByLanguage(lang, values.division);

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values, lang);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(values);
      setValues({
        name: '',
        email: '',
        phone: '',
        division: activeDivision.id,
        subject: '',
        message: '',
      });
    }, 350);
  };

  return (
    <div className="pt-16">
      <section className="pt-8 pb-16 lg:pt-10 lg:pb-24 bg-[#082B3A] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <BackToHomeButton lang={lang} onNavigate={onNavigate} variant="dark" />
          </div>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#20B8B0]">
              {SITE_BRAND.companyName} · {SITE_BRAND.tagline}
            </p>
            <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight headline-balance">
              {t.contact.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#DDF4EF]/85 leading-relaxed">
              {t.contact.heroDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8FAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-10 rounded-2xl bg-white border border-[#082B3A]/10">
                {submittedData ? (
                  <div role="status" className="py-8 space-y-5">
                    <div className="w-12 h-12 rounded-full bg-[#DDF4EF] text-[#075B78] flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-display font-bold text-[#082B3A]">
                        {t.contact.successTitle}
                      </h2>
                      <p className="text-sm sm:text-base text-[#082B3A]/75 leading-relaxed">
                        {t.contact.successThankYou}{' '}
                        <span className="font-semibold">{submittedData.name}</span>.{' '}
                        {t.contact.successMessageFor}{' '}
                        <span className="font-semibold">
                          {getDivisionByLanguage(lang, submittedData.division).title}
                        </span>{' '}
                        {t.contact.successRegarding} “{submittedData.subject}”{' '}
                        {t.contact.successValidated}
                      </p>
                      <p className="text-xs text-[#082B3A]/65">
                        {t.contact.successImmediatePrefix} (
                        {
                          getDivisionByLanguage(lang, submittedData.division)
                            .whatsappDisplay
                        }
                        )
                        {getDivisionByLanguage(lang, submittedData.division).email
                          ? ` ${t.contact.successOrEmail} ${getDivisionByLanguage(lang, submittedData.division).email}`
                          : ''}
                        .
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="px-5 py-2.5 rounded-lg bg-[#082B3A] text-white text-sm font-semibold hover:bg-[#075B78] transition-colors"
                      >
                        {t.contact.sendAnother}
                      </button>
                      <a
                        href={
                          getDivisionByLanguage(lang, submittedData.division).whatsappHref
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-lg bg-[#008000] text-sm font-semibold text-white hover:bg-[#006B00] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{t.contact.openWhatsapp}</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="space-y-1.5">
                      <h2 className="text-2xl font-display font-bold text-[#082B3A]">
                        {t.contact.formTitle}
                      </h2>
                      <p className="text-sm text-[#082B3A]/70">
                        {t.contact.formSubtitle}
                      </p>
                    </div>

                    {/* Division selector */}
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-division"
                        className="block text-sm font-semibold text-[#082B3A]"
                      >
                        {t.contact.divisionLabel}
                      </label>
                      <select
                        id="contact-division"
                        value={values.division}
                        onChange={(e) =>
                          handleFieldChange('division', e.target.value as DivisionId)
                        }
                        className="w-full px-4 py-3 rounded-lg bg-[#F8FAFA] border border-[#082B3A]/15 text-sm text-[#082B3A] focus:outline-none focus:border-[#075B78] focus:bg-white"
                      >
                        {divisions.map((div) => (
                          <option key={div.id} value={div.id}>
                            {div.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#082B3A]"
                        >
                          {t.contact.nameLabel} <span className="text-[#FF8068]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={values.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder={t.contact.namePlaceholder}
                          className={`w-full px-4 py-3 rounded-lg bg-[#F8FAFA] border text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:bg-white ${
                            errors.name
                              ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                              : 'border-[#082B3A]/15 focus:border-[#075B78]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="text-xs text-[#b91c1c]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#082B3A]"
                        >
                          {t.contact.emailLabel} <span className="text-[#FF8068]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder={t.contact.emailPlaceholder}
                          className={`w-full px-4 py-3 rounded-lg bg-[#F8FAFA] border text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:bg-white ${
                            errors.email
                              ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                              : 'border-[#082B3A]/15 focus:border-[#075B78]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="text-xs text-[#b91c1c]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-[#082B3A]"
                        >
                          {t.contact.phoneLabel}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          placeholder="+62 811 5814 788"
                          className={`w-full px-4 py-3 rounded-lg bg-[#F8FAFA] border text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:bg-white ${
                            errors.phone
                              ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                              : 'border-[#082B3A]/15 focus:border-[#075B78]'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            role="alert"
                            className="text-xs text-[#b91c1c]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-subject"
                          className="block text-sm font-semibold text-[#082B3A]"
                        >
                          {t.contact.subjectLabel}{' '}
                          <span className="text-[#FF8068]">*</span>
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          required
                          value={values.subject}
                          onChange={(e) => handleFieldChange('subject', e.target.value)}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={
                            errors.subject ? 'contact-subject-error' : undefined
                          }
                          placeholder={t.contact.subjectPlaceholder}
                          className={`w-full px-4 py-3 rounded-lg bg-[#F8FAFA] border text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:bg-white ${
                            errors.subject
                              ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                              : 'border-[#082B3A]/15 focus:border-[#075B78]'
                          }`}
                        />
                        {errors.subject && (
                          <p
                            id="contact-subject-error"
                            role="alert"
                            className="text-xs text-[#b91c1c]"
                          >
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#082B3A]"
                      >
                        {t.contact.messageLabel} <span className="text-[#FF8068]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={values.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'contact-message-error' : undefined
                        }
                        placeholder={t.contact.messagePlaceholder}
                        className={`w-full px-4 py-3 rounded-lg bg-[#F8FAFA] border text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:bg-white ${
                          errors.message
                            ? 'border-[#b91c1c] focus:border-[#b91c1c]'
                            : 'border-[#082B3A]/15 focus:border-[#075B78]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="text-xs text-[#b91c1c]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#008000] text-white font-semibold text-sm hover:bg-[#006B00] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2 min-h-[46px]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {isSubmitting ? t.contact.submitting : t.contact.submit}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Direct Division Contact Directory */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-2xl bg-[#082B3A] text-white space-y-3">
                <p className="text-xs font-medium text-[#20B8B0]">
                  {t.contact.selectedDivision}
                </p>
                <h2 className="text-xl font-display font-bold">{activeDivision.title}</h2>
                <p className="text-sm text-[#DDF4EF]/85">{activeDivision.contactHeading}</p>
                <div className="space-y-2.5 text-sm pt-2">
                  <a
                    href={activeDivision.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-[#DDF4EF] hover:text-white"
                  >
                    <Phone className="w-4 h-4 text-[#20B8B0] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {activeDivision.whatsappDisplay}</span>
                  </a>
                  {activeDivision.email && (
                    <a
                      href={activeDivision.emailHref}
                      className="flex items-center gap-2.5 text-[#DDF4EF] hover:text-white"
                    >
                      <Mail className="w-4 h-4 text-[#20B8B0] shrink-0" aria-hidden="true" />
                      <span>{activeDivision.email}</span>
                    </a>
                  )}
                  {activeDivision.mapsUrl && (
                    <a
                      href={activeDivision.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-[#DDF4EF] hover:text-white"
                    >
                      <MapPin className="w-4 h-4 text-[#20B8B0] shrink-0" aria-hidden="true" />
                      <span className="inline-flex items-center gap-1">
                        {activeDivision.mapsLabel}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#082B3A]/10 space-y-4">
                <h3 className="text-lg font-display font-bold text-[#082B3A]">
                  {t.contact.allContacts}
                </h3>
                <div className="divide-y divide-[#082B3A]/10">
                  {divisions.map((div) => (
                    <div key={div.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                      <p className="text-sm font-bold text-[#082B3A]">{div.title}</p>
                      <p className="text-xs text-[#082B3A]/70">
                        WhatsApp:{' '}
                        <a
                          href={div.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#075B78] hover:underline font-mono-tabular"
                        >
                          {div.whatsappDisplay}
                        </a>
                      </p>
                      {div.email && (
                        <p className="text-xs text-[#082B3A]/70">
                          Email:{' '}
                          <a
                            href={div.emailHref}
                            className="text-[#075B78] hover:underline"
                          >
                            {div.email}
                          </a>
                        </p>
                      )}
                      {div.mapsUrl && (
                        <p className="text-xs text-[#082B3A]/70">
                          Maps:{' '}
                          <a
                            href={div.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#075B78] hover:underline inline-flex items-center gap-1"
                          >
                            <span>{t.contact.openMaps}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
