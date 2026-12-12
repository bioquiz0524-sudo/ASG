import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, SiteContent } from '../i18n/content';
import { BrandLogo } from './BrandLogo';

interface LeadFormAndFooterProps {
  leadForm: SiteContent['leadForm'];
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
  mobileActions: SiteContent['mobileActions'];
}

export function LeadFormAndFooter({
  leadForm,
  footer,
  nav,
  mobileActions,
}: LeadFormAndFooterProps) {
  return (
    <>
      {/* Block 10: Contacts & Commercial Proposal Details */}
      <section id="lead-form" className="bg-[#F1F3F5] border-b border-[#D8DEE4] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="w-10 h-[2px] bg-[#E63926] mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#14171A] leading-tight mb-4">
                {leadForm.heading}
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#495057] max-w-xl">
                {leadForm.subheading}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-[#D8DEE4] rounded-[6px] p-6 sm:p-8 space-y-5">
                <div className="pb-4 border-b border-[#D8DEE4]">
                  <p className="text-xs font-semibold text-[#868E96] mb-1">
                    {leadForm.guaranteeTitle}
                  </p>
                  <p className="text-sm font-medium text-[#14171A] leading-relaxed">
                    {leadForm.guaranteeText}
                  </p>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#E63926] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-xs text-[#868E96]">{leadForm.phoneLabel}</span>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="font-mono font-semibold text-[#14171A] hover:text-[#E63926] transition-colors tabular-nums"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#E63926] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-xs text-[#868E96]">{leadForm.emailLabel}</span>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="font-medium text-[#14171A] hover:text-[#E63926] transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#E63926] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-xs text-[#868E96]">{leadForm.addressLabel}</span>
                      <p className="text-[#495057] leading-snug">{footer.address}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D8DEE4] text-xs font-mono text-[#868E96] tabular-nums">
                  {footer.legalName} · {footer.binLabel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 11: Corporate Footer (#14171A) */}
      <footer className="bg-[#14171A] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#2C3137]">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo variant="dark" />
              <p className="text-sm font-semibold text-white pt-1">{footer.legalName}</p>
              <p className="text-sm text-[#868E96] font-mono tabular-nums">{footer.binLabel}</p>
              <p className="text-sm text-[#868E96] max-w-sm leading-relaxed">{footer.address}</p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-sm font-semibold text-white">{footer.navTitle}</h3>
              <ul className="space-y-2 text-sm text-[#868E96]">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    {nav.services}
                  </a>
                </li>
                <li>
                  <a href="#standards" className="hover:text-white transition-colors">
                    {nav.standards}
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white transition-colors">
                    {nav.projects}
                  </a>
                </li>
                <li>
                  <a href="#team" className="hover:text-white transition-colors">
                    {nav.team}
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-white transition-colors">
                    {nav.testimonials}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-sm font-semibold text-white">{footer.contactsTitle}</h3>
              <div className="space-y-2 text-sm text-[#868E96]">
                <p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-white hover:text-[#E63926] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="text-white hover:text-[#E63926] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#868E96]">
            <p>{footer.copyright}</p>
            <p className="font-mono tabular-nums">Astana, Kazakhstan</p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Quick Contact Buttons (bottom-right, compact) */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2 md:hidden">
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={mobileActions.whatsappLabel}
          className="w-11 h-11 rounded-[6px] bg-[#14171A] text-white border border-[#2C3137] flex items-center justify-center hover:bg-[#2C3137] transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <a
          href={COMPANY_INFO.phoneHref}
          aria-label={mobileActions.callLabel}
          className="w-11 h-11 rounded-[6px] bg-[#E63926] text-white flex items-center justify-center hover:bg-[#C92A1A] transition-colors"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </>
  );
}
