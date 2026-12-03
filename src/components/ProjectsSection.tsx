import { useState } from 'react';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectFilter,
  ProjectItem,
} from '../data/projects';
import CaseArt from './CaseArt';
import ProjectCaseModal from './ProjectCaseModal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All systems');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visible = filter === 'All systems' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);
  const featured = visible[0];
  const rest = visible.slice(1);

  return (
    <section id="work" className="relative">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected systems"
            title={
              <>
                Work that survives <em className="italic text-flare">contact with reality.</em>
              </>
            }
            description={
              <>
                Six systems across AI, IoT, security, and full-stack engineering. Each case file shows the
                problem, the architecture, and the evidence — not just the stack list.
              </>
            }
          />
        </Reveal>

        <div className="relative mt-8">
          <div
            className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
            role="group"
            aria-label="Filter case studies"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={`shrink-0 border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                  filter === category
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/15 text-muted hover:border-ink/40 hover:text-ink'
                }`}
              >
                {category}
              </button>
            ))}
            <span className="ml-auto hidden shrink-0 items-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:flex">
              {String(visible.length).padStart(2, '0')} files
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-paper to-transparent sm:hidden"
          />
        </div>

        {featured && (
          <Reveal>
            <article
              key={featured.id}
              className="mt-10 grid border-y border-ink/15 motion-safe:animate-[fadeIn_0.4s_ease-out] lg:grid-cols-12"
            >
              <div className="order-2 flex flex-col justify-between gap-8 py-8 lg:order-1 lg:col-span-7 lg:border-r lg:border-ink/15 lg:py-10 lg:pr-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    <span className="text-flare-deep">
                      {String(PROJECTS.findIndex((project) => project.id === featured.id) + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-7 bg-ink/20" />
                    <span>{featured.category}</span>
                    <span>/</span>
                    <span>{featured.year}</span>
                  </div>

                  <h3 className="display-title mt-5 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.94] tracking-[-0.03em]">
                    {featured.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {featured.subtitle}
                  </p>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
                    {featured.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featured.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button type="button" onClick={() => setActiveProject(featured)} className="btn-primary group">
                    <Layers className="h-4 w-4" />
                    Open case file
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                  {featured.githubUrl && (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line text-muted transition-colors hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  )}
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line text-muted transition-colors hover:text-ink"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      Live
                    </a>
                  )}
                </div>
              </div>

              <div className="order-1 py-8 lg:order-2 lg:col-span-5 lg:py-10 lg:pl-10">
                <CaseArt
                  project={featured}
                  index={PROJECTS.findIndex((project) => project.id === featured.id)}
                  className="min-h-[280px] sm:min-h-[340px]"
                />
              </div>
            </article>
          </Reveal>
        )}

        {rest.length > 0 && (
          <div className="border-b border-ink/15">
            {rest.map((project, rowIndex) => {
              const projectIndex = PROJECTS.findIndex((item) => item.id === project.id);
              return (
                <Reveal key={project.id} delay={rowIndex * 0.04}>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group grid w-full gap-4 border-t border-ink/15 py-7 text-left transition-colors duration-300 hover:bg-ink md:grid-cols-12 md:items-center md:gap-4 md:px-5 md:py-8"
                  >
                    <div className="flex items-center gap-3 md:col-span-1 md:block">
                      <span className="font-mono text-[10px] text-flare-deep">
                        {String(projectIndex + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="md:col-span-6">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-paper/45">
                        {project.category} / {project.year}
                      </span>
                      <h3 className="display-title mt-1.5 text-3xl leading-none transition-colors group-hover:text-paper sm:text-[2.4rem]">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-1 text-sm text-muted transition-colors group-hover:text-paper/55">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 md:col-span-3">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-ink/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-muted transition-colors group-hover:border-paper/20 group-hover:text-paper/55"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-paper/60">
                        Case file
                      </span>
                      <span className="grid h-9 w-9 place-items-center border border-ink/20 transition-colors group-hover:border-flare group-hover:bg-flare group-hover:text-ink">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-xs leading-relaxed text-muted">
            Every selected system links back to a public repository or a clearly labelled concept scope.
            No invented metrics, no borrowed screenshots.
          </p>
          <a
            href="https://github.com/vijaymahes9080?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="link-line text-muted transition-colors hover:text-ink"
          >
            All 208 repositories
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {activeProject && (
        <ProjectCaseModal
          project={activeProject}
          index={PROJECTS.findIndex((project) => project.id === activeProject.id)}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
