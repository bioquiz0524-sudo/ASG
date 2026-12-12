import { SiteContent } from '../i18n/content';

interface StatsBarProps {
  stats: SiteContent['stats'];
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <section aria-label="Company metrics" className="bg-white border-b border-[#D8DEE4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-x border-[#D8DEE4] divide-y sm:divide-y-0 sm:divide-x divide-[#D8DEE4]">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-6 py-7 sm:py-8 flex flex-col justify-between ${
                idx === 2 ? 'sm:border-t lg:border-t-0 sm:border-l-0 lg:border-l border-[#D8DEE4]' : ''
              } ${idx === 3 ? 'sm:border-t lg:border-t-0 border-[#D8DEE4]' : ''}`}
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14171A] tabular-nums leading-none">
                {stat.main === 'I / II' ? (
                  <>
                    I <span className="text-[#E63926]">/</span> II
                  </>
                ) : (
                  <>
                    {stat.main}
                    {stat.accent && <span className="text-[#E63926]">{stat.accent}</span>}
                  </>
                )}
              </div>
              <p className="mt-3 text-sm leading-snug text-[#495057]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
