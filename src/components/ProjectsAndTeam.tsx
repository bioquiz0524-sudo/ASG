import { useState } from 'react';
import { Building, UserCheck } from 'lucide-react';
import { SiteContent } from '../i18n/content';

interface ProjectsAndTeamProps {
  projects: SiteContent['projects'];
  team: SiteContent['team'];
}

function ProjectCard({
  project,
  areaLabel,
  durationLabel,
  scopeLabel,
}: {
  project: SiteContent['projects']['items'][number];
  areaLabel: string;
  durationLabel: string;
  scopeLabel: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="bg-[#F1F3F5] border border-[#D8DEE4] rounded-[6px] overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-white border-b border-[#D8DEE4] overflow-hidden">
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F1F3F5] text-[#495057]">
            <Building className="w-10 h-10 text-[#868E96] mb-2" />
            <span className="text-sm font-semibold text-[#14171A]">{project.title}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#868E96] mb-2 tabular-nums">
            <span>{project.city}</span>
            <span aria-hidden="true">·</span>
            <span>{project.area}</span>
            <span aria-hidden="true">·</span>
            <span>{project.duration}</span>
          </div>

          <h3 className="text-lg font-bold text-[#14171A] tracking-tight leading-snug mb-4">
            {project.title}
          </h3>
        </div>

        <div className="pt-4 border-t border-[#D8DEE4] space-y-2 text-sm">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[#868E96]">{areaLabel}</span>
            <span className="font-mono font-medium text-[#14171A] tabular-nums">
              {project.area}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[#868E96]">{durationLabel}</span>
            <span className="font-mono font-medium text-[#14171A] tabular-nums">
              {project.duration}
            </span>
          </div>
          <div className="pt-2 border-t border-[#D8DEE4]">
            <span className="block text-xs text-[#868E96] mb-1">{scopeLabel}</span>
            <span className="text-[13px] font-medium text-[#495057] leading-snug block">
              {project.scope}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function TeamMemberCard({ member }: { member: SiteContent['team']['members'][number] }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="bg-white border border-[#D8DEE4] rounded-[6px] overflow-hidden flex flex-col">
      <div className="aspect-[3/4] bg-[#22272E] border-b border-[#D8DEE4] overflow-hidden">
        {!imgFailed ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F1F3F5] text-[#495057]">
            <UserCheck className="w-10 h-10 text-[#868E96] mb-2" />
            <span className="text-sm font-semibold text-[#14171A]">{member.name}</span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-base font-bold text-[#14171A] leading-snug">{member.name}</h3>
        <p className="text-xs font-semibold text-[#E63926] mt-1 leading-snug">{member.role}</p>
        <p className="text-[13px] leading-[1.55] text-[#495057] mt-3 pt-3 border-t border-[#D8DEE4]">
          {member.experience}
        </p>
      </div>
    </article>
  );
}

export function ProjectsAndTeam({ projects, team }: ProjectsAndTeamProps) {
  const [directorImgFailed, setDirectorImgFailed] = useState(false);

  return (
    <>
      {/* Block 6: Completed Projects (Portfolio) */}
      <section id="projects" className="bg-white border-b border-[#D8DEE4] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#14171A] leading-tight">
              {projects.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.items.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                areaLabel={projects.areaLabel}
                durationLabel={projects.durationLabel}
                scopeLabel={projects.scopeLabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Block 7: Leadership (1 Director + 5 Specialists) */}
      <section id="team" className="bg-white border-b border-[#D8DEE4] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-10 sm:mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#14171A] leading-tight">
              {team.heading}
            </h2>
          </div>

          {/* A) Full-width Director Featured Card */}
          <article className="bg-[#22272E] border border-[#D8DEE4] rounded-[6px] overflow-hidden mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-4 lg:col-span-3 bg-[#22272E] border-b md:border-b-0 md:border-r border-[#D8DEE4] overflow-hidden min-h-[280px]">
                {!directorImgFailed ? (
                  <img
                    src="/src/assets/images/webp/director.webp"
                    alt={team.directorName}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setDirectorImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-[#495057]">
                    <UserCheck className="w-12 h-12 text-[#868E96]" />
                  </div>
                )}
              </div>

              <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white">
                <div className="w-8 h-[2px] bg-[#E63926] mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-[#14171A] tracking-tight">
                  {team.directorName}
                </h3>
                <p className="text-sm font-semibold text-[#495057] mt-1 mb-5">
                  {team.directorRole}
                </p>
                <blockquote className="text-base sm:text-[17px] leading-[1.65] text-[#14171A] max-w-3xl">
                  {team.directorQuote}
                </blockquote>
              </div>
            </div>
          </article>

          {/* B) 5 Team Specialists: 3 top row, 2 centered bottom row on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {team.members.map((member, index) => {
              let gridPositionClass = 'lg:col-span-2';
              if (index === 3) {
                gridPositionClass = 'lg:col-span-2 lg:col-start-2';
              } else if (index === 4) {
                gridPositionClass = 'lg:col-span-2 lg:col-start-4';
              }

              return (
                <div key={member.id} className={gridPositionClass}>
                  <TeamMemberCard member={member} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
