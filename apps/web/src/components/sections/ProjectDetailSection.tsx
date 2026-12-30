'use client';

import { PROJECTS } from '@/data/projects';
import { VinylTurntable } from '@/components/vinyl/VinylTurntable';
import { ProjectMockupCarousel } from '@/components/vinyl/ProjectMockupCarousel';

interface ProjectDetailSectionProps {
  activeIndex: number;
  revealNonce: number;
  incomingFlight?: boolean;
  landNonce?: number;
  landAngleDeg?: number;
  onSelectIndex?: (index: number) => void;
}

export function ProjectDetailSection({
  activeIndex,
  revealNonce,
  incomingFlight = false,
  landNonce = 0,
  landAngleDeg = 0,
  onSelectIndex,
}: ProjectDetailSectionProps) {
  const project = PROJECTS[activeIndex] ?? PROJECTS[0];
  const revealKey = `${project.id}-${revealNonce}`;
  const totalProjects = PROJECTS.length;

  const demoHref = project.demoUrl?.trim() || '';
  const repoHref = project.repoUrl?.trim() || '';
  const hasDemo = Boolean(demoHref);
  const hasRepo = Boolean(repoHref);
  const accessNote = project.accessNote?.trim() || '';
  const hasAccessNote = Boolean(accessNote);
  const hasAnyLink = hasDemo || hasRepo || hasAccessNote;
  const isExternalUrl = (url: string) => /^https?:\/\//i.test(url);

  const handleStepProject = (delta: number) => {
    if (!onSelectIndex || totalProjects <= 1) return;
    const nextIdx = (activeIndex + delta + totalProjects) % totalProjects;
    onSelectIndex(nextIdx);
  };

  // Group tech stack into rows of max 5 items (items 6+ flow neatly onto the row below)
  const techRows: string[][] = [];
  for (let i = 0; i < project.techStack.length; i += 5) {
    techRows.push(project.techStack.slice(i, i + 5));
  }

  return (
    <section
      id="project-detail"
      aria-label={`Project Details: ${project.title}`}
      className="relative w-full min-h-[100svh] -scroll-mt-4 md:-scroll-mt-14 bg-[var(--paper)] px-4 md:px-9 pt-28 md:pt-36 lg:pt-44 pb-24 md:pb-32"
    >
      <div className="relative max-w-[1520px] mx-auto">
        {/* Top Row: Project Narrative (Left) & Fixed Turntable (Right) — locked height keeps button & slide 100% static */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start lg:min-h-[560px]">
          {/* Right Column comes FIRST on phones (order-1 lg:order-2) */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex items-start justify-center lg:justify-end">
            <div className="w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[580px]">
              <VinylTurntable
                project={project}
                incomingFlight={incomingFlight}
                landNonce={landNonce}
                startAngleDeg={landAngleDeg}
              />
            </div>
          </div>

          {/* Left Column: Masked Editorial Narrative, Challenge/Solution, Tech Stack | Direct Links */}
          <div
            key={revealKey}
            className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-5 max-w-[650px]"
          >
            <div className="flex flex-col gap-4">
              <span className="mask-line">
                <h2
                  className="animate-mask-up font-extrabold tracking-[-0.035em] leading-[0.94] text-[var(--ink)] text-[clamp(40px,5vw,72px)]"
                  style={{ animationDelay: '130ms' }}
                >
                  {project.title}
                </h2>
              </span>

              <span className="mask-line">
                <p
                  className="animate-mask-up lbl text-[var(--muted)]"
                  style={{ animationDelay: '200ms' }}
                >
                  {project.year} / {project.theme.toUpperCase()} / {project.role.toUpperCase()}
                </p>
              </span>

              <span className="mask-line">
                <p
                  className="animate-mask-up text-[17.5px] md:text-[18.5px] font-medium leading-[1.56] tracking-[-0.015em] text-[var(--ink)] max-w-[48ch]"
                  style={{ animationDelay: '270ms' }}
                >
                  {project.synopsis}
                </p>
              </span>
            </div>

            {/* What I Do */}
            <div className="pt-2">
              <h3 className="lbl text-[var(--ink)] mb-2">WHAT I DO</h3>
              <p className="text-[15.5px] font-medium leading-[1.52] tracking-[-0.01em] text-[var(--ink)]/82 max-w-[54ch]">
                {project.whatIDo}
              </p>
            </div>

            {/* Tech Stack (max 5 per row) + Thick Vertical "|" Divider + Bare Direct Links */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-stretch gap-4 sm:gap-5">
              <div className="min-w-0 flex-1">
                <h3 className="lbl text-[var(--ink)] mb-2">TECH STACK</h3>
                <div className="flex flex-col gap-1.5">
                  {techRows.map((row, rowIdx) => (
                    <div
                      key={rowIdx}
                      className="flex flex-wrap items-center gap-x-2.5 gap-y-1"
                    >
                      {row.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]/90">
                            {tech}
                          </span>
                          {idx < row.length - 1 && (
                            <span className="text-[var(--muted)]/50 font-semibold" aria-hidden="true">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {hasAnyLink && (
                <>
                  {/* Sturdy Vertical "|" Separator */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block w-[2.5px] shrink-0 self-stretch bg-[var(--ink)]/80 rounded-full my-0.5"
                  />

                  {/* Bare Direct Links beside Tech Stack */}
                  <div className="flex flex-row sm:flex-col justify-center gap-x-6 gap-y-2 shrink-0 sm:max-w-[250px]">
                    {hasDemo && (
                      <a
                        href={demoHref}
                        target={isExternalUrl(demoHref) ? '_blank' : undefined}
                        rel={isExternalUrl(demoHref) ? 'noopener noreferrer' : undefined}
                        className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold tracking-[0.02em] text-[var(--ink)] hover:text-[var(--cobalt)] transition-colors duration-200 whitespace-nowrap"
                      >
                        <span>{project.demoLabel?.trim() || 'VIEW PROJECT'}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    )}
                    {hasRepo && (
                      <a
                        href={repoHref}
                        target={isExternalUrl(repoHref) ? '_blank' : undefined}
                        rel={isExternalUrl(repoHref) ? 'noopener noreferrer' : undefined}
                        className={`group inline-flex items-center gap-1.5 text-[13.5px] font-bold tracking-[0.02em] hover:text-[var(--cobalt)] transition-colors duration-200 whitespace-nowrap ${hasDemo ? 'text-[var(--muted)]' : 'text-[var(--ink)]'
                          }`}
                      >
                        <span>{project.repoLabel?.trim() || 'SOURCE / CASE NOTES'}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    )}
                    {hasAccessNote && (
                      <span className="inline-flex items-start gap-1.5 text-[13.5px] font-bold leading-[1.4] tracking-[0.02em] text-[var(--muted)] max-w-[280px] sm:max-w-[250px] whitespace-normal select-none">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="shrink-0 mt-[3px] opacity-80"
                        >
                          <rect x="4" y="11" width="16" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                        <span className="whitespace-pre-line [text-wrap:balance]">{accessNote}</span>
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Centered Circular Project Switcher (in-flow below top grid so tall text never overlaps it) */}
        <div
          className="relative z-20 mt-10 mb-8 lg:mt-8 lg:mb-10 flex items-center justify-center gap-2"
          aria-label="Switch vinyl project"
        >
          <button
            type="button"
            onClick={() => handleStepProject(-1)}
            aria-label="Previous vinyl project"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--ink)]/25 bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => handleStepProject(1)}
            aria-label="Next vinyl project"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--ink)]/25 bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" />
            </svg>
          </button>
        </div>

        {/* Centered Compact Panoramic Rounded Mockup Slide directly beneath Details & Turntable */}
        <ProjectMockupCarousel project={project} />
      </div>
    </section>
  );
}
