import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import type { DivisionId, PageId } from '../data/livinseaData';
import type { Language } from '../data/i18n';
import { getMiswakExtraContent } from '../data/miswakContent';
import { ImageWithFallback } from './ImageWithFallback';

interface MiswakGuideAndFaqProps {
  lang: Language;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const MiswakGuideAndFaq: React.FC<MiswakGuideAndFaqProps> = ({
  lang,
  onNavigate,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-no-toothpaste');
  const content = getMiswakExtraContent(lang).guideAndFaq;

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Panduan Pemakaian & Kebersihan Kuarsa */}
      <section className="py-16 lg:py-24 bg-[#F8FAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-sm font-semibold text-[#075B78]">
              {content.guideEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#082B3A] tracking-tight headline-balance">
              {content.guideHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#082B3A]/75 leading-relaxed">
              {content.guideSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.steps.map((step) => (
              <article
                key={step.stepNumber}
                className="rounded-2xl bg-white border border-[#082B3A]/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F8FAFA]">
                  <ImageWithFallback
                    src={step.image}
                    alt={`${step.stepNumber}. ${step.title}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-2.5 flex-1">
                  <p className="text-xs font-mono-tabular font-semibold text-[#075B78]">
                    {step.stepNumber}.
                  </p>
                  <h3 className="text-xl font-display font-bold text-[#082B3A]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#082B3A]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#DDF4EF]/55 border border-[#082B3A]/10 space-y-6">
            <h3 className="text-xl font-display font-bold text-[#082B3A]">
              {content.careTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.careTips.map((tip) => (
                <article
                  key={tip.title}
                  className="rounded-xl bg-white border border-[#082B3A]/10 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F8FAFA]">
                    <ImageWithFallback
                      src={tip.image}
                      alt={tip.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2 flex-1">
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#075B78] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <h4 className="text-base font-display font-bold text-[#082B3A]">
                        {tip.title}
                      </h4>
                    </div>
                    <p className="text-sm text-[#082B3A]/80 leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Interaktif */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#082B3A]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#082B3A] tracking-tight headline-balance">
              {content.faqEyebrow}
            </h2>
          </div>

          <div className="max-w-4xl divide-y divide-[#082B3A]/12 border-y border-[#082B3A]/12">
            {content.faqs.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20B8B0]"
                  >
                    <span className="text-base sm:text-lg font-display font-bold text-[#082B3A]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#075B78] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="pb-6 space-y-3">
                      <p className="text-sm sm:text-base text-[#082B3A]/80 leading-relaxed">
                        {item.answer}
                      </p>
                      {item.actionType === 'dental-consult' && item.actionLabel && (
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(
                                'contact',
                                'miswak',
                                lang === 'id'
                                  ? 'Klaim Konsultasi Dokter Gigi Spesialis Gratis (Pembelian Miswak)'
                                  : 'Free Specialist Dentist Consultation Claim (Miswak Purchase)',
                              )
                            }
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075B78] hover:text-[#082B3A]"
                          >
                            <span>{item.actionLabel}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
