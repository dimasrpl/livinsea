import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { DivisionId, PageId } from '../data/livinseaData';
import { getSiteStrings, type Language } from '../data/i18n';

interface BackToHomeButtonProps {
  lang: Language;
  onNavigate: (page: PageId, division?: DivisionId, prefillSubject?: string) => void;
  variant?: 'dark' | 'light';
  className?: string;
}

export const BackToHomeButton: React.FC<BackToHomeButtonProps> = ({
  lang,
  onNavigate,
  variant = 'dark',
  className = '',
}) => {
  const t = getSiteStrings(lang);

  const variantClasses =
    variant === 'dark'
      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-[#20B8B0]'
      : 'border-[#082B3A]/15 bg-white text-[#082B3A] hover:bg-[#DDF4EF]/70 focus-visible:outline-[#075B78]';

  return (
    <button
      type="button"
      onClick={() => onNavigate('home')}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm font-semibold transition-colors min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses} ${className}`}
    >
      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{t.backToHome}</span>
    </button>
  );
};
