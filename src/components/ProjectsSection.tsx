import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';

const CATEGORIES = ['All', 'AI & IoT', 'AI & Automation', 'Cybersecurity', 'RAG & Full-Stack'] as const;

export default function ProjectsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-shell">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="section-kicker">03 // ENGINEERING SYSTEMS</span>
          <h2 className="section-title">Selected Work &amp; Architectures</h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition border ${
                filter === cat
                  ? 'border-electric bg-electric text-void font-bold'
                  : 'border-white/10 bg-obsidian text-slate-300 hover:border-electric/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, idx) => {
          const isFeatured = filter === 'All' && idx === 0;
          return (
            <article
              key={project.id}
              className={`surface-card group flex flex-col justify-between rounded-3xl p-6 transition hover:border-electric/45 ${
                isFeatured ? 'md:col-span-2' : ''
              }`}
            >
              <div className={isFeatured ? 'grid gap-6 md:grid-cols-12 md:items-center' : ''}>
                {project.imageUrl && (
                  <div
                    className={`overflow-hidden rounded-2xl border border-white/10 bg-void ${
                      isFeatured ? 'md:col-span-5 h-48 md:h-52' : 'mb-4 h-36 w-full'
                    }`}
                  >
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading={isFeatured ? 'eager' : 'lazy'}
                    />
                  </div>
                )}

                <div className={isFeatured && project.imageUrl ? 'md:col-span-7' : ''}>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-electric">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white">{project.title}</h3>
                  <p className="text-xs font-mono text-violet-300 mt-0.5">{project.subtitle}</p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{project.solution}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, isFeatured ? 6 : 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-void/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-electric hover:underline"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Inspect Architecture
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-electric/50 hover:text-white"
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
                      className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-electric/50 hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-void/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 rounded-xl border border-white/10 bg-obsidian p-2 text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-xs uppercase tracking-wider text-electric">
                {activeProject.category}
              </span>
              <h3 id="proj-modal-title" className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                {activeProject.title}
              </h3>
              <p className="font-mono text-xs text-violet-300 mt-1">{activeProject.subtitle}</p>

              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">Problem Statement</h4>
                  <p className="mt-1 leading-relaxed">{activeProject.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">Proposed Solution</h4>
                  <p className="mt-1 leading-relaxed">{activeProject.solution}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">Architecture</h4>
                  <p className="mt-1 rounded-xl border border-white/10 bg-void/80 p-3 font-mono text-xs text-electric">
                    {activeProject.architecture}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">Key Features</h4>
                  <ul className="mt-1.5 space-y-1.5">
                    {activeProject.features.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-electric/30 bg-electric/10 px-2.5 py-1 font-mono text-xs text-electric"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-mono text-[11px] text-slate-400 pt-2 border-t border-white/10">
                  {activeProject.verifiedNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2.5 font-mono text-xs font-bold text-void"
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
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian px-4 py-2.5 font-mono text-xs font-semibold text-white"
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
