import { SiteContent } from '../i18n/content';

interface TestimonialsAndProcessProps {
  testimonials: SiteContent['testimonials'];
  process: SiteContent['process'];
}

export function TestimonialsAndProcess({ testimonials, process }: TestimonialsAndProcessProps) {
  return (
    <>
      {/* Block 8: Corporate Testimonials */}
      <section id="testimonials" className="bg-white border-b border-[#D8DEE4] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#14171A] leading-tight">
              {testimonials.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.items.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#D8DEE4] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <p className="text-[15px] leading-[1.65] text-[#495057] mb-6">{item.quote}</p>

                <div className="pt-5 border-t border-[#D8DEE4]">
                  <p className="text-[15px] font-bold text-[#14171A] leading-snug">
                    {item.author}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#868E96] mt-1 leading-snug">
                    {item.role} <span aria-hidden="true">·</span>{' '}
                    <span className="text-[#495057] font-medium">{item.company}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Block 9: Collaboration Workflow (4 Steps: 01 -> 02 -> 03 -> 04) */}
      <section className="bg-white border-b border-[#D8DEE4]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#14171A] leading-tight">
              {process.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D8DEE4] rounded-[6px] divide-y sm:divide-y-0 sm:divide-x divide-[#D8DEE4] bg-[#F1F3F5]">
            {process.steps.map((step, index) => (
              <div
                key={step.num}
                className={`p-6 sm:p-7 flex flex-col justify-between ${
                  index === 2 ? 'sm:border-t lg:border-t-0 sm:border-l-0 lg:border-l border-[#D8DEE4]' : ''
                } ${index === 3 ? 'sm:border-t lg:border-t-0 border-[#D8DEE4]' : ''}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-[#E63926] tabular-nums">
                    {step.num}
                  </span>
                  {index < process.steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline-block text-sm font-mono text-[#868E96]"
                    >
                      →
                    </span>
                  )}
                </div>
                <p className="text-base font-bold text-[#14171A] leading-snug">{step.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
