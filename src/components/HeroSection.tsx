import { useState } from 'react';
import { ArrowRight, Download, Building2 } from 'lucide-react';
import { Language, SiteContent } from '../i18n/content';

interface HeroSectionProps {
  lang: Language;
  content: SiteContent['hero'];
  onPrimaryClick: () => void;
}

export function HeroSection({ lang, content, onPrimaryClick }: HeroSectionProps) {
  const [downloading, setDownloading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(`/api/presentation?lang=${lang}`);
      if (!response.ok) {
        throw new Error('Failed to generate presentation');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Astana_Service_Group_Presentation_${lang.toUpperCase()}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Presentation download error:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section id="top" className="bg-white border-b border-[#D8DEE4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column (55% -> 7 of 12 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-5">
              <div className="w-10 h-[2px] bg-[#E63926] mb-3" />
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.06em] text-[#495057]">
                {content.kicker}
              </p>
            </div>

            <h1 className="text-[clamp(2rem,3.6vw,3.25rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#14171A] mb-5 max-w-2xl">
              {content.h1}
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.65] text-[#495057] max-w-xl mb-8">
              {content.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onPrimaryClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#E63926] hover:bg-[#C92A1A] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63926]"
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-[#14171A] bg-white hover:bg-[#F1F3F5] border border-[#D8DEE4] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14171A]"
              >
                <Download className="w-4 h-4 shrink-0 text-[#E63926]" />
                <span>{downloading ? content.downloadingPdf : content.secondaryCta}</span>
              </button>
            </div>

            <p className="mt-6 text-xs font-mono text-[#868E96] tabular-nums">
              {content.directorBadge}
            </p>
          </div>

          {/* Right Column (45% -> 5 of 12 cols) */}
          <div className="lg:col-span-5 flex">
            <div className="w-full flex flex-col bg-[#F1F3F5] border border-[#D8DEE4] rounded-[6px] overflow-hidden">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[440px] bg-[#F1F3F5] flex items-end justify-center overflow-hidden">
                {!imgError ? (
                  <img
                    src="/src/assets/images/webp/director.webp"
                    alt={content.directorName}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#495057]">
                    <Building2 className="w-12 h-12 text-[#868E96] mb-3" />
                    <p className="font-semibold text-[#14171A]">{content.directorName}</p>
                    <p className="text-sm text-[#495057]">{content.directorRole}</p>
                  </div>
                )}
              </div>

              <div className="bg-white border-t border-[#D8DEE4] px-5 py-4">
                <p className="text-[15px] font-bold text-[#14171A] leading-snug">
                  {content.directorName}
                </p>
                <p className="text-xs sm:text-[13px] text-[#495057] mt-0.5">
                  {content.directorRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
