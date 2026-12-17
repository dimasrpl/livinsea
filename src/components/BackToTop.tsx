import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { getSiteStrings, type Language } from '../data/i18n';

interface BackToTopProps {
  lang?: Language;
}

export const BackToTop: React.FC<BackToTopProps> = ({ lang = 'en' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={getSiteStrings(lang).backToTop}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#082B3A] text-white border border-white/15 shadow-lg hover:bg-[#075B78] transition-colors inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20B8B0]"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
};
