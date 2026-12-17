import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  Minus,
  Phone,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { LIVINSEA_IMAGES, type DivisionId, type PageId } from '../data/livinseaData';
import type { Language } from '../data/i18n';
import { getMiswakExtraContent } from '../data/miswakContent';
import {
  MISWAK_VARIANT_NAMES,
  applyPackagePreset,
  buildMiswakWhatsAppHref,
  buildMiswakWhatsAppSummary,
  clampQuantity,
  getTotalUnits,
  type MiswakPackageType,
  type MiswakQuantities,
  type MiswakVariantId,
} from '../utils/miswakOrder';
import { ImageWithFallback } from './ImageWithFallback';

interface MiswakOrderBuilderProps {
  lang: Language;
  whatsappDisplay: string;
  selectedVariantTrigger?: { id: MiswakVariantId; seq: number } | null;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

const PACKAGE_IDS: MiswakPackageType[] = ['personal', 'hajj_umrah', 'reseller'];

const VARIANT_IMAGES: Record<MiswakVariantId, string> = {
  regular: LIVINSEA_IMAGES.miswakRegular,
  smart: LIVINSEA_IMAGES.miswakSmart,
  portable: LIVINSEA_IMAGES.miswakPortable,
  potatan_kids: LIVINSEA_IMAGES.miswakPotatanKids,
};

export const MiswakOrderBuilder: React.FC<MiswakOrderBuilderProps> = ({
  lang,
  whatsappDisplay,
  selectedVariantTrigger,
  onNavigate,
}) => {
  const [packageType, setPackageType] = useState<MiswakPackageType>('personal');
  const [quantities, setQuantities] = useState<MiswakQuantities>(() =>
    applyPackagePreset('personal'),
  );
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [highlightedVariant, setHighlightedVariant] =
    useState<MiswakVariantId | null>(null);

  const content = getMiswakExtraContent(lang).orderBuilder;

  useEffect(() => {
    if (!selectedVariantTrigger) return;
    const { id } = selectedVariantTrigger;
    setHighlightedVariant(id);
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, prev[id]),
    }));
  }, [selectedVariantTrigger]);

  const handleSelectPackage = (pkg: MiswakPackageType) => {
    setPackageType(pkg);
    setQuantities(applyPackagePreset(pkg));
    setHighlightedVariant(null);
  };

  const handleStepQuantity = (id: MiswakVariantId, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: clampQuantity(prev[id] + delta),
    }));
  };

  const handleInputQuantity = (id: MiswakVariantId, rawValue: string) => {
    const parsed = rawValue === '' ? 0 : Number.parseInt(rawValue, 10);
    setQuantities((prev) => ({
      ...prev,
      [id]: clampQuantity(parsed),
    }));
  };

  const handleResetQuantities = () => {
    setQuantities({ regular: 0, smart: 0, portable: 0, potatan_kids: 0 });
    setHighlightedVariant(null);
  };

  const totalUnits = getTotalUnits(quantities);
  const summaryText = buildMiswakWhatsAppSummary(
    {
      packageType,
      quantities,
      customerName,
      notes,
    },
    lang,
  );
  const whatsappHref = buildMiswakWhatsAppHref(whatsappDisplay, summaryText);

  return (
    <section
      id="miswak-order-builder"
      className="scroll-mt-20 py-16 lg:py-24 bg-white border-y border-[#082B3A]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2.5">
          <p className="text-sm font-semibold text-[#075B78]">{content.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#082B3A] tracking-tight headline-balance">
            {content.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#082B3A]/75 leading-relaxed">
            {content.subheading}
          </p>
        </div>

        <div className="w-full space-y-8">
          {/* Step 1: Package Category */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#082B3A]">
              {content.step1Label}
            </p>
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
              role="group"
              aria-label={content.step1Label}
            >
              {PACKAGE_IDS.map((pkgId) => {
                const active = packageType === pkgId;
                const pkgCopy = content.packages[pkgId];
                return (
                  <button
                    key={pkgId}
                    type="button"
                    onClick={() => handleSelectPackage(pkgId)}
                    aria-pressed={active}
                    className={`p-4 rounded-xl border text-left transition-colors flex flex-col justify-between gap-2 min-h-[100px] ${
                      active
                        ? 'bg-[#082B3A] text-white border-[#082B3A]'
                        : 'bg-[#F8FAFA] text-[#082B3A] border-[#082B3A]/15 hover:border-[#075B78]'
                    }`}
                  >
                    <span className="text-sm font-display font-bold leading-snug">
                      {pkgCopy.title}
                    </span>
                    <span
                      className={`text-xs leading-relaxed ${
                        active ? 'text-[#DDF4EF]/85' : 'text-[#082B3A]/70'
                      }`}
                    >
                      {pkgCopy.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Variant Quantities */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#082B3A]">
                {content.step2Label}
              </p>
              <button
                type="button"
                onClick={handleResetQuantities}
                className="text-xs font-medium text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1 py-1"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{content.resetQuantities}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {(Object.keys(MISWAK_VARIANT_NAMES) as MiswakVariantId[]).map(
                (variantId) => {
                  const qty = quantities[variantId];
                  const isHighlighted = highlightedVariant === variantId;
                  return (
                    <div
                      key={variantId}
                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                        isHighlighted
                          ? 'bg-[#DDF4EF]/45 border-[#20B8B0]'
                          : 'bg-[#F8FAFA] border-[#082B3A]/12'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-20 aspect-video rounded-lg overflow-hidden shrink-0 border border-[#082B3A]/10 ${
                            variantId === 'potatan_kids'
                              ? 'bg-white p-0.5'
                              : 'bg-[#082B3A]'
                          }`}
                        >
                          <ImageWithFallback
                            src={VARIANT_IMAGES[variantId]}
                            alt={MISWAK_VARIANT_NAMES[variantId]}
                            className={
                              variantId === 'potatan_kids'
                                ? 'w-full h-full object-contain'
                                : 'w-full h-full object-cover'
                            }
                          />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-base font-display font-bold text-[#082B3A]">
                            {MISWAK_VARIANT_NAMES[variantId]}
                          </p>
                          <p className="text-xs text-[#082B3A]/70">
                            {content.variantSubtitles[variantId]}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStepQuantity(variantId, -1)}
                          disabled={qty <= 0}
                          aria-label={`${content.decreasePrefix} ${MISWAK_VARIANT_NAMES[variantId]}`}
                          className="w-11 h-11 rounded-lg border border-[#082B3A]/15 bg-white text-[#082B3A] hover:bg-[#082B3A]/5 disabled:opacity-40 inline-flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <input
                          type="number"
                          min={0}
                          max={999}
                          value={qty}
                          onChange={(e) =>
                            handleInputQuantity(variantId, e.target.value)
                          }
                          aria-label={`${content.quantityInputPrefix} ${MISWAK_VARIANT_NAMES[variantId]}`}
                          className="w-16 h-11 text-center rounded-lg border border-[#082B3A]/15 bg-white text-sm font-mono-tabular font-semibold text-[#082B3A] focus:outline-none focus:border-[#075B78]"
                        />

                        <button
                          type="button"
                          onClick={() => handleStepQuantity(variantId, 1)}
                          aria-label={`${content.increasePrefix} ${MISWAK_VARIANT_NAMES[variantId]}`}
                          className="w-11 h-11 rounded-lg border border-[#082B3A]/15 bg-white text-[#082B3A] hover:bg-[#082B3A]/5 inline-flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>

          {/* Step 3: Optional Customer Name & Notes */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#082B3A]">
              {content.step3Label}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="miswak-order-name"
                  className="block text-xs font-medium text-[#082B3A]/75"
                >
                  {content.nameLabel}
                </label>
                <input
                  id="miswak-order-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={content.namePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFA] border border-[#082B3A]/15 text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:border-[#075B78] focus:bg-white"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="miswak-order-notes"
                  className="block text-xs font-medium text-[#082B3A]/75"
                >
                  {content.notesLabel}
                </label>
                <input
                  id="miswak-order-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={content.notesPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFA] border border-[#082B3A]/15 text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:border-[#075B78] focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Direct Order Action Card Directly Below Step 3 */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#082B3A] text-white space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <h3 className="text-xl font-display font-bold">
                {content.actionPanelTitle}
              </h3>
              <div className="text-right shrink-0">
                <p className="text-xs text-[#DDF4EF]/75">{content.totalUnitsLabel}</p>
                <p
                  data-testid="miswak-total-units"
                  className="text-2xl font-display font-bold font-mono-tabular text-[#FF8068]"
                >
                  {totalUnits} {content.unitLabel}
                </p>
              </div>
            </div>

            {totalUnits === 0 && (
              <p
                role="status"
                className="text-xs text-[#FF8068] bg-[#FF8068]/10 border border-[#FF8068]/30 rounded-lg px-3.5 py-2.5"
              >
                {content.emptyWarning}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {totalUnits > 0 ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="miswak-whatsapp-submit"
                  className="w-full py-3.5 px-5 rounded-lg border border-white/20 bg-[#008000] text-white font-semibold text-sm hover:bg-[#006B00] transition-colors inline-flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{content.sendWhatsAppCta}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  data-testid="miswak-whatsapp-submit"
                  className="w-full py-3.5 px-5 rounded-lg border border-white/10 bg-[#008000]/45 text-white/65 font-semibold text-sm cursor-not-allowed inline-flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{content.sendWhatsAppCta}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    'contact',
                    'miswak',
                    `${content.packages[packageType].title} (${totalUnits} ${content.unitLabel})`,
                  )
                }
                className="w-full py-3.5 px-5 rounded-lg border border-white/25 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors min-h-[46px]"
              >
                {content.sendViaFormCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
