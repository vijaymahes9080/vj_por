import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';

const CATEGORIES = ['All', 'AI & IoT', 'AI & Automation', 'Cybersecurity', 'RAG & Full-Stack'] as const;

export default function ProjectsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-shell border-b border-white/[0.07]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="section-title">Selected Work</h2>
          <p className="mt-2 text-sm text-muted">
            Systems I built and shipped, with links to source repositories where public.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition border ${
                filter === cat
                  ? 'border-electric bg-electric text-void font-semibold'
                  : 'border-white/10 bg-obsidian text-muted hover:text-ink hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <article
            key={project.id}
            className="surface-card group flex flex-col justify-between rounded-xl p-6 transition-colors hover:border-white/20"
          >
            <div>
              {project.imageUrl && (
                <div className="mb-4 h-36 w-full overflow-hidden rounded-lg border border-white/[0.08] bg-void">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              )}

              <span className="font-mono text-[11px] text-electric">{project.category}</span>
              <h3 className="mt-1 font-display text-xl font-bold text-ink">{project.title}</h3>
              <p className="text-xs text-muted mt-0.5">{project.subtitle}</p>
              <p className="mt-3 text-sm text-ink/85 leading-relaxed line-clamp-3">{project.solution}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-void px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-electric hover:underline"
              >
                Read architecture
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-1.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="rounded-md border border-white/10 p-1.5 text-muted transition hover:border-white/25 hover:text-ink"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="rounded-md border border-white/10 p-1.5 text-muted transition hover:border-white/25 hover:text-ink"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? undefined : { scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 rounded-lg border border-white/10 bg-void p-2 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs text-electric">{activeProject.category}</span>
              <h3 id="proj-modal-title" className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink">
                {activeProject.title}
              </h3>
              <p className="text-sm text-muted mt-1">{activeProject.subtitle}</p>

              <div className="mt-6 space-y-5 text-sm text-ink/90">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Context</h4>
                  <p className="mt-1.5 leading-relaxed">{activeProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">What I Built</h4>
                  <p className="mt-1.5 leading-relaxed">{activeProject.solution}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Pipeline</h4>
                  <p className="mt-1.5 rounded-lg border border-white/10 bg-void p-3 font-mono text-xs text-electric leading-relaxed">
                    {activeProject.architecture}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">Details</h4>
                  <ul className="mt-1.5 space-y-1.5 text-muted">
                    {activeProject.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-electric" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Stack</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-void px-2.5 py-1 font-mono text-xs text-ink/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-mono text-[11px] text-muted pt-3 border-t border-white/[0.08]">
                  {activeProject.verifiedNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2 text-xs font-semibold text-void"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-void px-4 py-2 text-xs font-semibold text-ink hover:border-white/30"
                  >
                    <ExternalLink className="h-4 w-4 text-electric" />
                    Live Deployment
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
