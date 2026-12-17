import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import {
  LIVINSEA_IMAGES,
  SITE_BRAND,
  type DivisionId,
  type PageId,
} from '../data/livinseaData';
import {
  getDivisionsByLanguage,
  getSiteStrings,
  type Language,
} from '../data/i18n';
import { filterDivisions } from '../utils/filters';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  const [selectedDivision, setSelectedDivision] = useState<DivisionId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const t = getSiteStrings(lang);
  const divisions = useMemo(() => getDivisionsByLanguage(lang), [lang]);

  const filterTabs: { id: DivisionId | 'all'; label: string }[] = [
    { id: 'all', label: t.home.filterAll },
    { id: 'seafood', label: t.nav.seafood },
    { id: 'dental', label: t.nav.dental },
    { id: 'miswak', label: t.nav.miswak },
  ];

  const filteredDivisions = useMemo(
    () => filterDivisions(divisions, selectedDivision, searchQuery),
    [divisions, selectedDivision, searchQuery],
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[78vh] lg:min-h-[82vh] flex items-center bg-gradient-to-br from-[#082B3A] via-[#082B3A] to-[#075B78] text-white overflow-hidden">
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-[#20B8B0] tracking-wide">
                {SITE_BRAND.companyName} · {SITE_BRAND.shortName}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.08] headline-balance text-white">
                {SITE_BRAND.tagline}.
              </h1>
              <p className="text-base sm:text-lg text-[#DDF4EF]/90 leading-relaxed max-w-2xl">
                {t.home.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#divisions-section"
                  className="px-6 py-3.5 rounded-lg bg-[#FF8068] text-[#082B3A] font-semibold text-sm sm:text-base hover:bg-[#ff9480] transition-colors inline-flex items-center gap-2 min-h-[46px]"
                >
                  <span>{t.home.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/95 text-[#082B3A] p-5 sm:p-6 shadow-xl border border-white/20 space-y-3">
                {divisions.map((div) => {
                  const thumbSrc =
                    div.id === 'seafood'
                      ? LIVINSEA_IMAGES.seafoodLogo
                      : div.id === 'dental'
                        ? LIVINSEA_IMAGES.dentalLogo
                        : div.image;
                  return (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() => onNavigate(div.pageId)}
                      className="w-full p-3.5 rounded-xl bg-[#F8FAFA] hover:bg-[#DDF4EF]/60 border border-[#082B3A]/10 flex items-center justify-between gap-4 text-left transition-colors group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-14 h-14 rounded-xl bg-white border border-[#082B3A]/10 overflow-hidden flex items-center justify-center shrink-0 p-1">
                          <ImageWithFallback
                            src={thumbSrc}
                            alt={div.title}
                            className={
                              div.id === 'miswak'
                                ? 'w-full h-full object-cover rounded-lg'
                                : 'w-full h-full object-contain'
                            }
                            eager
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#075B78] truncate">
                            {div.languageLabel}
                          </p>
                          <p className="text-sm sm:text-base font-display font-bold text-[#082B3A] truncate">
                            {div.shortTitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#075B78] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <a
          href="#divisions-section"
          aria-label={t.home.primaryCta}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-xs text-[#DDF4EF]/80 hover:text-white transition-colors"
        >
          <span>{t.home.scrollLabel}</span>
          <ChevronDown className="w-5 h-5 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* Our Quality Services & Products */}
      <section
        id="divisions-section"
        className="scroll-mt-16 py-20 lg:py-24 bg-[#F8FAFA] text-[#082B3A]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-[#075B78]">
                {SITE_BRAND.companyName} · {SITE_BRAND.tagline}
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight headline-balance text-[#082B3A]">
                {t.home.sectionHeading}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label={t.home.filterGroupAria}
              >
                {filterTabs.map((tab) => {
                  const active = selectedDivision === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedDivision(tab.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        active
                          ? 'bg-[#082B3A] text-white'
                          : 'bg-white text-[#082B3A]/75 border border-[#082B3A]/15 hover:text-[#082B3A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-56">
                <label htmlFor="hub-division-search" className="sr-only">
                  {t.home.searchLabel}
                </label>
                <Search
                  className="w-4 h-4 text-[#082B3A]/45 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="hub-division-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.home.searchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-[#082B3A]/15 text-sm text-[#082B3A] placeholder:text-[#082B3A]/45 focus:outline-none focus:border-[#075B78] min-h-[40px]"
                />
              </div>
            </div>
          </div>

          {filteredDivisions.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-white border border-[#082B3A]/10 space-y-4">
              <p className="text-lg font-display font-bold text-[#082B3A]">
                {t.home.emptyTitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2.5 rounded-lg bg-[#082B3A] text-white text-sm font-semibold hover:bg-[#075B78] transition-colors"
              >
                {t.home.resetFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {filteredDivisions.map((division, idx) => (
                <article
                  key={division.id}
                  className="group rounded-2xl bg-white border border-[#082B3A]/10 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#082B3A]">
                      <ImageWithFallback
                        src={division.image}
                        alt={division.title}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="flex items-center gap-2 text-xs text-[#075B78] font-medium">
                        <span className="font-mono-tabular">0{idx + 1}.</span>
                        <span aria-hidden="true">·</span>
                        <span>{division.languageLabel}</span>
                      </div>
                      <h3 className="text-2xl font-display font-bold text-[#082B3A] leading-snug">
                        {division.title}
                      </h3>
                      <p className="text-sm text-[#082B3A]/75 leading-relaxed">
                        {division.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(division.pageId)}
                      className="text-sm font-semibold text-[#075B78] hover:text-[#082B3A] inline-flex items-center gap-1.5 py-2"
                    >
                      <span>{t.home.exploreDivision}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', division.id, division.title)
                      }
                      className="px-4 py-2 rounded-lg bg-[#008000] text-white text-xs font-semibold hover:bg-[#006B00] transition-colors shrink-0"
                    >
                      {t.home.contactShort}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Complete 1:1 Service Breakdown Overview */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#082B3A]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {divisions.map((division, idx) => (
            <div
              key={division.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 first:pt-0 border-t first:border-t-0 border-[#082B3A]/10"
            >
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-mono-tabular font-medium text-[#075B78]">
                  0{idx + 1}. {division.languageLabel}
                </p>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#082B3A] headline-balance">
                  {division.title}
                </h2>
                <div className="space-y-2 text-sm text-[#082B3A]/80 pt-1">
                  <p className="font-semibold text-[#082B3A]">
                    {division.contactHeading}
                  </p>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#075B78] shrink-0" aria-hidden="true" />
                    <a
                      href={division.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#075B78] hover:underline font-mono-tabular"
                    >
                      WhatsApp {division.whatsappDisplay}
                    </a>
                  </div>
                  {division.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#075B78] shrink-0" aria-hidden="true" />
                      <a
                        href={division.emailHref}
                        className="text-[#075B78] hover:underline"
                      >
                        {division.email}
                      </a>
                    </div>
                  )}
                  {division.mapsUrl && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#075B78] shrink-0" aria-hidden="true" />
                      <a
                        href={division.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#075B78] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(division.pageId)}
                    className="px-4 py-2.5 rounded-lg bg-[#082B3A] text-white text-xs sm:text-sm font-semibold hover:bg-[#075B78] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>
                      {t.home.viewPrefix} {division.shortTitle}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {division.features.map((feat) => (
                  <div
                    key={feat.id}
                    className="p-6 rounded-2xl bg-[#F8FAFA] border border-[#082B3A]/10 space-y-2.5"
                  >
                    <h3 className="text-lg font-display font-bold text-[#082B3A]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#082B3A]/75 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
