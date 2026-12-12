import { useEffect, useState } from 'react';
import { CONTENT, Language } from './i18n/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StatsBar } from './components/StatsBar';
import { ServicesAndStandards } from './components/ServicesAndStandards';
import { ProjectsAndTeam } from './components/ProjectsAndTeam';
import { TestimonialsAndProcess } from './components/TestimonialsAndProcess';
import { LeadFormAndFooter } from './components/LeadFormAndFooter';

const LANG_STORAGE_KEY = 'asg_b2b_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ru' || saved === 'kz') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'ru';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const handleLanguageSwitch = (nextLang: Language) => {
    if (nextLang === lang || isTransitioning) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      setLang(nextLang);
      setIsTransitioning(false);
    }, 125);
  };

  const scrollToLeadForm = () => {
    const target = document.getElementById('lead-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeContent = CONTENT[lang];

  return (
    <div
      className={`min-h-screen bg-white text-[#14171A] transition-opacity duration-[125ms] ease-out ${
        isTransitioning ? 'opacity-20' : 'opacity-100'
      }`}
    >
      <Header
        lang={lang}
        onChangeLang={handleLanguageSwitch}
        content={activeContent.nav}
        onCtaClick={scrollToLeadForm}
      />

      <main>
        <HeroSection
          lang={lang}
          content={activeContent.hero}
          onPrimaryClick={scrollToLeadForm}
        />

        <StatsBar stats={activeContent.stats} />

        <ServicesAndStandards
          services={activeContent.services}
          standards={activeContent.standards}
        />

        <ProjectsAndTeam
          projects={activeContent.projects}
          team={activeContent.team}
        />

        <TestimonialsAndProcess
          testimonials={activeContent.testimonials}
          process={activeContent.process}
        />
      </main>

      <LeadFormAndFooter
        leadForm={activeContent.leadForm}
        footer={activeContent.footer}
        nav={activeContent.nav}
        mobileActions={activeContent.mobileActions}
      />
    </div>
  );
}
