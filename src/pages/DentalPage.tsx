import React from 'react';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { LIVINSEA_IMAGES, type DivisionId, type PageId } from '../data/livinseaData';
import {
  getDivisionByLanguage,
  getSiteStrings,
  type Language,
} from '../data/i18n';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BackToHomeButton } from '../components/BackToHomeButton';

interface DentalPageProps {
  lang: Language;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const DentalPage: React.FC<DentalPageProps> = ({ lang, onNavigate }) => {
  const division = getDivisionByLanguage(lang, 'dental');
  const t = getSiteStrings(lang);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="pt-8 pb-16 lg:pt-10 lg:pb-24 bg-[#082B3A] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <BackToHomeButton lang={lang} onNavigate={onNavigate} variant="dark" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#20B8B0]">
                {t.dental.eyebrow}
              </p>
              <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight headline-balance">
                {division.title}
              </h1>
              <p className="text-base sm:text-lg text-[#DDF4EF]/85 leading-relaxed">
                {t.dental.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={division.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-lg border border-white/20 bg-[#008000] text-white font-semibold text-sm hover:bg-[#006B00] transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp {division.whatsappDisplay}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {division.mapsUrl && (
                  <a
                    href={division.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-lg border border-white/30 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors inline-flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full rounded-2xl overflow-hidden border border-white/15 bg-[#082B3A]">
                <ImageWithFallback
                  src={LIVINSEA_IMAGES.dentalClinic}
                  alt="Livinsea Pediatric Dental Care Klinik Gigi Anak"
                  className="w-full h-full object-cover object-top"
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Exact Pillars */}
      <section className="py-16 lg:py-24 bg-[#F8FAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {division.features.map((feat, idx) => (
              <article
                key={feat.id}
                className="rounded-2xl bg-white border border-[#082B3A]/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {feat.image && (
                    <div className="aspect-[4/3] overflow-hidden bg-[#082B3A]">
                      <ImageWithFallback
                        src={feat.image}
                        alt={feat.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8 space-y-3">
                    <p className="text-xs font-mono-tabular font-medium text-[#075B78]">
                      0{idx + 1}.
                    </p>
                    <h2 className="text-2xl font-display font-bold text-[#082B3A]">
                      {feat.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#082B3A]/80 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', 'dental', feat.title)}
                    className="text-sm font-semibold text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1.5"
                  >
                    <span>{t.dental.scheduleConsult}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Temukan Kami Di */}
          <div className="p-8 sm:p-10 rounded-2xl bg-[#DDF4EF]/65 border border-[#082B3A]/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-display font-bold text-[#082B3A]">
                {division.contactHeading}
              </h2>
              <div className="flex flex-wrap items-center gap-6 text-sm text-[#082B3A]/85 pt-1">
                <a
                  href={division.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#075B78] hover:underline"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp: {division.whatsappDisplay}</span>
                </a>
                {division.mapsUrl && (
                  <a
                    href={division.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#075B78] hover:underline"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{division.mapsLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate('contact', 'dental', division.title)
              }
              className="px-5 py-3 rounded-lg bg-[#008000] text-white text-sm font-semibold hover:bg-[#006B00] transition-colors shrink-0"
            >
              {t.dental.contactClinic}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
