import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { DivisionId, PageId } from '../data/livinseaData';
import { getSiteStrings, type Language } from '../data/i18n';

interface NavbarProps {
  currentPage: PageId;
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  lang,
  onChangeLanguage,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getSiteStrings(lang);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'seafood', label: t.nav.seafood },
    { id: 'dental', label: t.nav.dental },
    { id: 'miswak', label: t.nav.miswak },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white text-[#082B3A] border-b border-[#082B3A]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="Livinsea Cakrawala Asia Home"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20B8B0] rounded"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/image_457c252b.png`}
            alt="Livinsea Cakrawala Asia"
            className="h-7 sm:h-9 w-auto object-contain shrink-0 mix-blend-multiply"
          />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20B8B0] rounded ${
                  isActive
                    ? 'text-[#075B78] font-semibold'
                    : 'text-[#082B3A]/75 hover:text-[#082B3A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#075B78]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#082B3A]/15 bg-[#F8FAFA] p-0.5 shrink-0"
          >
            <Globe
              className="hidden sm:block w-3.5 h-3.5 text-[#075B78] ml-2 mr-1 shrink-0"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => onChangeLanguage('id')}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              className={`px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors min-h-[34px] ${
                lang === 'id'
                  ? 'bg-[#082B3A] text-white'
                  : 'text-[#082B3A]/75 hover:text-[#082B3A]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={lang === 'en'}
              aria-label="English"
              className={`px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors min-h-[34px] ${
                lang === 'en'
                  ? 'bg-[#082B3A] text-white'
                  : 'text-[#082B3A]/75 hover:text-[#082B3A]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#008000] text-white hover:bg-[#006B00] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008000]"
          >
            {t.nav.contactCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors text-[#082B3A] hover:bg-[#082B3A]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20B8B0]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#F8FAFA] text-[#082B3A] border-t border-[#082B3A]/10 px-4 py-5 space-y-1 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] flex items-center ${
                    isActive
                      ? 'bg-[#DDF4EF] text-[#082B3A] font-semibold'
                      : 'text-[#082B3A]/80 hover:bg-[#082B3A]/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#082B3A]/10">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="w-full py-3 px-4 rounded-lg bg-[#008000] text-white font-semibold text-sm min-h-[44px] hover:bg-[#006B00] transition-colors"
            >
              {t.nav.contactCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
