'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '@/data/projects';
import { useLabStore } from '@/lib/store';
import { cn, formatVerifiedResult, safeExternalUrl } from '@/lib/utils';
import { ProjectPanel } from '@/components/ui/ProjectPanel';
import { ProjectArtwork } from '@/components/ui/ProjectArtwork';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

const EASE = [0.16, 1, 0.3, 1] as const;

const shortTitle = (title: string) => title.split(' — ')[0] ?? title;

export function Projects() {
  const activeProjectSlug = useLabStore((s) => s.activeProjectSlug);
  const openProject = useLabStore((s) => s.openProject);
  const reducedMotion = useLabStore((s) => s.reducedMotion);

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured).slice(0, 6), []);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');

  // Sync URL query param (?project=slug) with Browser Back / forward navigation
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('project');
      if (slug && PROJECTS.some((p) => p.slug === slug)) {
        openProject(slug);
      } else {
        openProject(null);
      }
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [openProject]);

  const handleOpenProject = useCallback(
    (slug: string) => {
      openProject(slug);
      const url = new URL(window.location.href);
      url.searchParams.set('project', slug);
      window.history.pushState({ project: slug }, '', url.toString());
    },
    [openProject],
  );

  const handleCloseProject = useCallback(
    (skipHistory = false) => {
      if (!skipHistory) {
        const params = new URLSearchParams(window.location.search);
        if (params.has('project')) {
          const url = new URL(window.location.href);
          url.searchParams.delete('project');
          window.history.pushState({}, '', url.toString());
        }
      }
      openProject(null);
    },
    [openProject],
  );

  const filtered = useMemo(
    () => (category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category],
  );

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.slug === activeProjectSlug) ?? null,
    [activeProjectSlug],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line bg-surface py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionLabel index="03">Selected work</SectionLabel>
            <div className="mt-5">
              <DisplayHeading id="projects-heading" lead="Things I've" accent="built." />
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {PORTFOLIO.studio.intro}
          </p>
        </div>

        {/* Desktop horizontal accordion showcase */}
        <div className="mt-12 hidden h-[500px] gap-2.5 lg:flex">
          {featuredProjects.map((project, i) => {
            const open = featuredIdx === i;
            const repoHref = safeExternalUrl(project.repositoryUrl);
            const demoHref = safeExternalUrl(project.liveDemoUrl);
            const result = formatVerifiedResult(project.verifiedResult);

            return (
              <motion.div
                key={project.slug}
                layout={!reducedMotion}
                transition={{ duration: 0.6, ease: EASE }}
                className={cn(
                  'relative overflow-hidden rounded-card border transition-colors',
                  open
                    ? 'flex-1 border-line-strong bg-bg'
                    : 'w-[68px] shrink-0 border-line bg-surface-2 hover:bg-bg',
                )}
              >
                {open ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={project.slug}
                      initial={reducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.35, delay: reducedMotion ? 0 : 0.18 }}
                      className="grid h-full grid-cols-[1.15fr_0.85fr] gap-8 p-8"
                    >
                      <div className="flex min-w-0 flex-col">
                        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                          <span className="tabular-nums text-ink">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">—</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.status}</span>
                        </p>

                        <h3 className="mt-4 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-bold leading-tight tracking-tight text-ink">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                          {project.problem}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {project.solution}
                        </p>

                        <ul
                          className="mt-4 flex flex-wrap gap-1.5"
                          aria-label={`Technologies used in ${project.title}`}
                        >
                          {project.stack.slice(0, 6).map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-ink-soft"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                          <button
                            type="button"
                            onClick={() => handleOpenProject(project.slug)}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-medium text-on-ink transition-colors hover:bg-ink-soft"
                          >
                            Case study
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          {repoHref ? (
                            <a
                              href={repoHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-ink/80 px-4 py-2 text-xs font-medium text-ink hover:bg-ink hover:text-on-ink"
                            >
                              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : null}
                          {demoHref ? (
                            <a
                              href={demoHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-line-strong px-4 py-2 text-xs font-medium text-ink hover:border-ink"
                            >
                              Live demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-5">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          <span>{project.code}</span>
                          <span className="text-accent-green">{result.text}</span>
                        </div>
                        <div className="my-auto h-[230px] w-full py-2">
                          <ProjectArtwork slug={project.slug} />
                        </div>
                        <p className="font-mono text-[10px] text-muted">{project.originLabel}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFeaturedIdx(i)}
                    aria-label={`Expand ${project.title}`}
                    className="flex h-full w-full flex-col items-center justify-between py-6 text-ink"
                  >
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="writing-vertical text-sm font-semibold tracking-tight">
                      {shortTitle(project.title)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-8 place-items-center rounded-full border border-line-strong text-ink"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / tablet vertically expanding accordion */}
        <ul className="mt-10 space-y-3 lg:hidden">
          {featuredProjects.map((project, i) => {
            const open = featuredIdx === i;
            return (
              <li
                key={project.slug}
                className="overflow-hidden rounded-card border border-line bg-bg"
              >
                <button
                  type="button"
                  onClick={() => setFeaturedIdx(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-base font-semibold text-ink">
                      {shortTitle(project.title)}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {open ? 'Hide' : 'Open'}
                  </span>
                </button>
                {open ? (
                  <div className="border-t border-line px-5 pb-5 pt-4">
                    <div className="mb-4 h-44 w-full rounded-xl border border-line bg-surface p-3">
                      <ProjectArtwork slug={project.slug} />
                    </div>
                    <p className="text-sm leading-relaxed text-ink-soft">
                      {project.oneLineOutcome}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project.slug)}
                      className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-medium text-on-ink"
                    >
                      Open case study
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        {/* Complete Project Archive (editorial hover-inverted list) */}
        <div className="mt-20">
          <div className="flex flex-col gap-4 border-b border-ink pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                All projects{' '}
                <span className="font-mono text-sm font-normal text-muted tabular-nums">
                  {filtered.length}
                </span>
              </h3>
            </div>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(cat)}
                    className={cn(
                      'inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                      selected
                        ? 'border-ink bg-ink text-on-ink'
                        : 'border-line bg-bg text-ink-soft hover:border-ink hover:text-ink',
                    )}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] opacity-70 tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="divide-y divide-line border-b border-line">
            {filtered.map((project) => {
              const result = formatVerifiedResult(project.verifiedResult);
              const repoHref = safeExternalUrl(project.repositoryUrl);
              return (
                <li
                  key={project.slug}
                  className="group grid gap-3 px-2 py-5 transition-colors hover:bg-ink hover:text-on-ink sm:px-4 md:grid-cols-[84px_1.5fr_0.9fr_auto] md:items-center"
                >
                  <span className="font-mono text-[11px] text-muted tabular-nums group-hover:text-on-ink/70">
                    {project.code}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold text-ink group-hover:text-on-ink">
                      {project.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted group-hover:text-on-ink/75">
                      {project.oneLineOutcome}
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted group-hover:text-on-ink/75">
                    <span>{project.category}</span>
                    <span className="text-accent-green group-hover:text-[#c8a97e]">
                      {result.text}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {repoHref ? (
                      <a
                        href={repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open GitHub repository for ${project.title}`}
                        className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink group-hover:border-on-ink/40 group-hover:text-on-ink"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project.slug)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-on-ink transition-colors group-hover:bg-on-ink group-hover:text-ink"
                    >
                      Inspect
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <ProjectPanel project={activeProject} onClose={handleCloseProject} />
    </section>
  );
}
