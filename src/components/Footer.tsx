import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  SITE_BRAND,
  type DivisionId,
  type PageId,
} from '../data/livinseaData';
import {
  getDivisionsByLanguage,
  getSiteStrings,
  type Language,
} from '../data/i18n';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const divisions = getDivisionsByLanguage(lang);
  const t = getSiteStrings(lang);
  const seafood = divisions[0];
  const dental = divisions[1];
  const miswak = divisions[2];

  return (
    <footer className="bg-[#082B3A] text-[#F8FAFA] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2.5">
              <div className="inline-block bg-white px-3.5 py-2 rounded-lg">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/image_457c252b.png`}
                  alt={SITE_BRAND.companyName}
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-[#20B8B0] font-medium">
                {SITE_BRAND.tagline}
              </p>
            </div>
            <p className="text-sm text-[#DDF4EF]/80 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-display font-semibold text-white">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DDF4EF]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors text-left"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('seafood')}
                  className="hover:text-white transition-colors text-left"
                >
                  Livinsea-food & inspection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dental')}
                  className="hover:text-white transition-colors text-left"
                >
                  Klinik Gigi Anak
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('miswak')}
                  className="hover:text-white transition-colors text-left"
                >
                  Miswak Toothbrush Indonesia
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors text-left"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Division Direct Contacts */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2.5">
              <h3 className="text-sm font-display font-semibold text-white">
                Livinsea-food
              </h3>
              <div className="space-y-2 text-xs text-[#DDF4EF]/80">
                <a
                  href={seafood.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-[#20B8B0] shrink-0" aria-hidden="true" />
                  <span>{seafood.whatsappDisplay}</span>
                </a>
                {seafood.email && (
                  <a
                    href={seafood.emailHref}
                    className="flex items-center gap-2 hover:text-white break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#20B8B0] shrink-0" aria-hidden="true" />
                    <span>{seafood.email}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-sm font-display font-semibold text-white">
                Klinik Gigi Anak
              </h3>
              <div className="space-y-2 text-xs text-[#DDF4EF]/80">
                <a
                  href={dental.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-[#20B8B0] shrink-0" aria-hidden="true" />
                  <span>{dental.whatsappDisplay}</span>
                </a>
                {dental.mapsUrl && (
                  <a
                    href={dental.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#20B8B0] shrink-0" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1">
                      Google Maps
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-sm font-display font-semibold text-white">
                Miswak Indonesia
              </h3>
              <div className="space-y-2 text-xs text-[#DDF4EF]/80">
                <a
                  href={miswak.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-[#20B8B0] shrink-0" aria-hidden="true" />
                  <span>{miswak.whatsappDisplay}</span>
                </a>
                {miswak.email && (
                  <a
                    href={miswak.emailHref}
                    className="flex items-center gap-2 hover:text-white break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#20B8B0] shrink-0" aria-hidden="true" />
                    <span>{miswak.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DDF4EF]/70">
          <p>{SITE_BRAND.copyright}</p>
          <p>
            {SITE_BRAND.companyName} · {SITE_BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};
