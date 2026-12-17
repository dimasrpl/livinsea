import { useEffect, useState } from 'react';
import type { DivisionId, PageId } from './data/livinseaData';
import type { Language } from './data/i18n';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { BackToHomeButton } from './components/BackToHomeButton';
import { HomePage } from './pages/HomePage';
import { SeafoodPage } from './pages/SeafoodPage';
import { DentalPage } from './pages/DentalPage';
import { MiswakPage } from './pages/MiswakPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = ['home', 'seafood', 'dental', 'miswak', 'contact'];
const LANG_STORAGE_KEY = 'livinsea_lang';

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'en';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [selectedDivision, setSelectedDivision] = useState<DivisionId>('seafood');
  const [prefillSubject, setPrefillSubject] = useState<string>('');
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const onRouteChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  const handleNavigate = (
    page: PageId,
    division?: DivisionId,
    subject?: string,
  ) => {
    if (division) {
      setSelectedDivision(division);
    }
    if (subject) {
      setPrefillSubject(subject);
    } else if (page !== 'contact') {
      setPrefillSubject('');
    }
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFA] text-[#082B3A]">
      <Navbar
        currentPage={currentPage}
        lang={lang}
        onChangeLanguage={setLang}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage lang={lang} onNavigate={handleNavigate} />}
        {currentPage === 'seafood' && (
          <SeafoodPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'dental' && (
          <DentalPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'miswak' && (
          <MiswakPage lang={lang} onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            lang={lang}
            initialDivision={selectedDivision}
            prefillSubject={prefillSubject}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage !== 'home' && (
          <div className="bg-[#F8FAFA] border-t border-[#082B3A]/10 py-6">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <BackToHomeButton lang={lang} onNavigate={handleNavigate} variant="light" />
            </div>
          </div>
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
      <BackToTop lang={lang} />
    </div>
  );
}
