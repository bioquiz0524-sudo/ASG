import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, SiteContent } from '../i18n/content';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: SiteContent['nav'];
  onCtaClick: () => void;
}

export function Header({ lang, onChangeLang, content, onCtaClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: content.services },
    { href: '#standards', label: content.standards },
    { href: '#projects', label: content.projects },
    { href: '#team', label: content.team },
    { href: '#testimonials', label: content.testimonials },
    { href: '#lead-form', label: content.contacts },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#D8DEE4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63926] rounded-[6px]"
          aria-label="Astana Service Group"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#495057]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#14171A] border-b border-transparent hover:border-[#E63926] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63926]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher (RU | KZ) + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-[#D8DEE4] rounded-[6px] bg-[#F1F3F5] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              aria-pressed={lang === 'ru'}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E63926] ${
                lang === 'ru'
                  ? 'bg-white text-[#14171A] border border-[#D8DEE4]'
                  : 'text-[#495057] hover:text-[#14171A] border border-transparent'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('kz')}
              aria-pressed={lang === 'kz'}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E63926] ${
                lang === 'kz'
                  ? 'bg-white text-[#14171A] border border-[#D8DEE4]'
                  : 'text-[#495057] hover:text-[#14171A] border border-transparent'
              }`}
            >
              KZ
            </button>
          </div>

          <button
            type="button"
            onClick={onCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs xl:text-sm font-semibold text-white bg-[#E63926] hover:bg-[#C92A1A] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
          >
            {content.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D8DEE4] rounded-[6px] text-[#14171A] hover:bg-[#F1F3F5] transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D8DEE4] bg-white px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-[#14171A] hover:bg-[#F1F3F5] rounded-[6px] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#D8DEE4]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onCtaClick();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#E63926] hover:bg-[#C92A1A] rounded-[6px] transition-colors cursor-pointer"
            >
              {content.cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
