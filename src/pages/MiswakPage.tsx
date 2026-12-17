import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Mail, Phone } from 'lucide-react';
import { LIVINSEA_IMAGES, type DivisionId, type PageId } from '../data/livinseaData';
import {
  getDivisionByLanguage,
  getSiteStrings,
  type Language,
} from '../data/i18n';
import type { MiswakVariantId } from '../utils/miswakOrder';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MiswakOrderBuilder } from '../components/MiswakOrderBuilder';
import { MiswakGuideAndFaq } from '../components/MiswakGuideAndFaq';
import { BackToHomeButton } from '../components/BackToHomeButton';

interface MiswakPageProps {
  lang: Language;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const MiswakPage: React.FC<MiswakPageProps> = ({ lang, onNavigate }) => {
  const division = getDivisionByLanguage(lang, 'miswak');
  const t = getSiteStrings(lang);
  const [selectedVariantTrigger, setSelectedVariantTrigger] = useState<{
    id: MiswakVariantId;
    seq: number;
  } | null>(null);

  const handleJumpToOrderBuilder = (variantId?: MiswakVariantId) => {
    if (variantId) {
      setSelectedVariantTrigger((prev) => ({
        id: variantId,
        seq: (prev?.seq ?? 0) + 1,
      }));
    }
    const target = document.getElementById('miswak-order-builder');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
                Livinsea Cakrawala Asia · {division.languageLabel}
              </p>
              <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight headline-balance">
                {division.title}
              </h1>
              <p className="text-base sm:text-lg text-[#DDF4EF]/85 leading-relaxed">
                {t.miswak.heroDescription}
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
                <button
                  type="button"
                  onClick={() => handleJumpToOrderBuilder()}
                  className="px-5 py-3 rounded-lg border border-white/30 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors inline-flex items-center gap-2"
                >
                  <span>{t.miswak.orderInquire}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/15 bg-[#082B3A]">
                <ImageWithFallback
                  src={LIVINSEA_IMAGES.miswakRegular}
                  alt="Siwak Regular - Crystal Miswak Toothbrush with Miswak and Natural Ceramics"
                  className="w-full h-full object-cover"
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Varian Produk Miswak */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#082B3A]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-[#075B78]">
              {t.miswak.variantsEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#082B3A] tracking-tight headline-balance">
              {t.miswak.variantsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <article className="rounded-2xl bg-[#F8FAFA] border border-[#082B3A]/10 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-video overflow-hidden bg-[#082B3A]">
                  <ImageWithFallback
                    src={LIVINSEA_IMAGES.miswakRegular}
                    alt="Siwak Regular - Crystal Miswak Toothbrush with Miswak and Natural Ceramics"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-mono-tabular font-medium text-[#075B78]">
                    01 · 100% Japanese Quality
                  </p>
                  <h3 className="text-xl font-display font-bold text-[#082B3A]">
                    Siwak Regular
                  </h3>
                  <p className="text-sm text-[#082B3A]/75 leading-relaxed">
                    {t.miswak.variants.regularDesc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => handleJumpToOrderBuilder('regular')}
                  className="text-sm font-semibold text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1.5"
                >
                  <span>{t.miswak.variantOrderPrefix} Siwak Regular</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="rounded-2xl bg-[#F8FAFA] border border-[#082B3A]/10 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-video overflow-hidden bg-[#F8FAFA]">
                  <ImageWithFallback
                    src={LIVINSEA_IMAGES.miswakSmart}
                    alt="Siwak Smart - Crystal Miswak Toothbrush with Natural Miswak Extract Bristles"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-mono-tabular font-medium text-[#075B78]">
                    02 · Made in Japan
                  </p>
                  <h3 className="text-xl font-display font-bold text-[#082B3A]">
                    Siwak Smart
                  </h3>
                  <p className="text-sm text-[#082B3A]/75 leading-relaxed">
                    {t.miswak.variants.smartDesc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => handleJumpToOrderBuilder('smart')}
                  className="text-sm font-semibold text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1.5"
                >
                  <span>{t.miswak.variantOrderPrefix} Siwak Smart</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="rounded-2xl bg-[#F8FAFA] border border-[#082B3A]/10 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-video overflow-hidden bg-[#F8FAFA]">
                  <ImageWithFallback
                    src={LIVINSEA_IMAGES.miswakPortable}
                    alt="Siwak Portable - Crystal Miswak Toothbrush untuk Travel, School, Make Up, dan Office"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-mono-tabular font-medium text-[#075B78]">
                    03 · Travel · School · Make up · Office
                  </p>
                  <h3 className="text-xl font-display font-bold text-[#082B3A]">
                    Siwak Portable
                  </h3>
                  <p className="text-sm text-[#082B3A]/75 leading-relaxed">
                    {t.miswak.variants.portableDesc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => handleJumpToOrderBuilder('portable')}
                  className="text-sm font-semibold text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1.5"
                >
                  <span>{t.miswak.variantOrderPrefix} Siwak Portable</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="rounded-2xl bg-[#F8FAFA] border border-[#082B3A]/10 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-video overflow-hidden bg-white p-2">
                  <ImageWithFallback
                    src={LIVINSEA_IMAGES.miswakPotatanKids}
                    alt="Potatan Kids Series - Sikat Gigi Potatan Biru dan Pink untuk anak usia 1-5 tahun"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-mono-tabular font-medium text-[#075B78]">
                    {t.miswak.variants.potatanKidsTag}
                  </p>
                  <h3 className="text-xl font-display font-bold text-[#082B3A]">
                    Potatan Kids Series
                  </h3>
                  <p className="text-sm text-[#082B3A]/75 leading-relaxed">
                    {t.miswak.variants.potatanKidsDesc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => handleJumpToOrderBuilder('potatan_kids')}
                  className="text-sm font-semibold text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1.5"
                >
                  <span>{t.miswak.variantOrderPrefix} Potatan Kids Series</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Three Exact Pillars */}
      <section className="py-16 lg:py-24 bg-[#F8FAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
              </article>
            ))}
          </div>

          {/* Hubungi Kami */}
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
                {division.email && (
                  <a
                    href={division.emailHref}
                    className="inline-flex items-center gap-2 font-semibold text-[#075B78] hover:underline"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email : {division.email}</span>
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact', 'miswak', division.title)}
              className="px-5 py-3 rounded-lg bg-[#008000] text-white text-sm font-semibold hover:bg-[#006B00] transition-colors shrink-0"
            >
              {t.miswak.openForm}
            </button>
          </div>
        </div>
      </section>

      {/* Pemilih Paket & Jumlah Pesanan */}
      <MiswakOrderBuilder
        lang={lang}
        whatsappDisplay={division.whatsappDisplay}
        selectedVariantTrigger={selectedVariantTrigger}
        onNavigate={onNavigate}
      />

      {/* Panduan Pemakaian & FAQ */}
      <MiswakGuideAndFaq lang={lang} onNavigate={onNavigate} />
    </div>
  );
};
