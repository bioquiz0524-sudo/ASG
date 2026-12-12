import { Building2, Columns3, Cpu, Layers } from 'lucide-react';
import { SiteContent } from '../i18n/content';

interface ServicesAndStandardsProps {
  services: SiteContent['services'];
  standards: SiteContent['standards'];
}

const SERVICE_ICONS = {
  genpodryad: Building2,
  monolith: Columns3,
  engineering: Cpu,
  fitout: Layers,
} as const;

export function ServicesAndStandards({ services, standards }: ServicesAndStandardsProps) {
  return (
    <>
      {/* Block 4: B2B Services Bento-Grid (2x2) */}
      <section id="services" className="bg-white border-b border-[#D8DEE4] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#14171A] leading-tight">
              {services.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.items.map((service) => {
              const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Building2;
              return (
                <article
                  key={service.id}
                  className="bg-[#F1F3F5] border border-[#D8DEE4] rounded-[6px] p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-[6px] bg-white border border-[#D8DEE4] flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5 text-[#14171A]" strokeWidth={1.75} />
                    </div>

                    <h3 className="text-xl font-bold text-[#14171A] tracking-tight mb-3">
                      {service.title}
                    </h3>

                    <p className="text-[15px] leading-[1.6] text-[#495057] mb-6">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-5 border-t border-[#D8DEE4]">
                    {service.items.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#14171A] leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 bg-[#E63926] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Block 5: Corporate Standards (4 columns on #FFFFFF with 2px #E63926 top bar) */}
      <section id="standards" className="bg-white border-b border-[#D8DEE4] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#14171A] leading-tight">
              {standards.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {standards.items.map((item) => (
              <div key={item.title} className="pt-5 border-t-2 border-[#E63926]">
                <h3 className="text-lg font-bold text-[#14171A] tracking-tight mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#495057]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
