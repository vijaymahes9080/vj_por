'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '@/data/projects';
import { useLabStore } from '@/lib/store';
import { cn, formatVerifiedResult, safeExternalUrl } from '@/lib/utils';
import { ProjectPanel } from '@/components/ui/ProjectPanel';

const ProjectModule = dynamic(
  () => import('@/components/canvas/ProjectModule').then((m) => m.ProjectModule),
  { ssr: false },
);

export function Projects() {
  const activeProjectSlug = useLabStore((s) => s.activeProjectSlug);
  const openProject = useLabStore((s) => s.openProject);
  const scene3DEnabled = useLabStore((s) => s.scene3DEnabled);
  const liteMode = useLabStore((s) => s.liteMode);
  const reducedMotion = useLabStore((s) => s.reducedMotion);

  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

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
    () =>
      category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category),
    [category],
  );

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.slug === activeProjectSlug) ?? null,
    [activeProjectSlug],
  );

  const show3DModules = isDesktop && scene3DEnabled && !liteMode;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line bg-carbon py-20 sm:py-24"
    >
      <div className="lab-shell">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electric">
            Zone 03 · Systems Gallery
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
          >
            Intelligent Systems &amp; Internship Builds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {PROJECTS.length} documented builds spanning flagship GitHub repositories, virtual internship tracks, and Azure AI Foundry labs. Hover any 3D module on desktop to separate architecture layers; click to open the case-study panel (closes with Escape or Browser Back).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
            const selected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCategory(cat)}
                className={cn(
                  'inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors',
                  selected
                    ? 'border-electric bg-electric/15 text-cyan'
                    : 'border-line bg-void text-muted hover:border-line-strong hover:text-alabaster',
                )}
              >
                <span>{cat}</span>
                <span className="tabular-nums text-[10px] opacity-80">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const result = formatVerifiedResult(project.verifiedResult);
            const repoHref = safeExternalUrl(project.repositoryUrl);
            const mount3D = show3DModules && idx < 6;

            return (
              <article
                key={project.slug}
                className="flex h-full flex-col rounded-2xl border border-line bg-void p-4 transition-colors hover:border-electric/50 sm:p-5"
              >
                {mount3D ? (
                  <ProjectModule
                    project={project}
                    reducedMotion={reducedMotion}
                    onSelect={() => handleOpenProject(project.slug)}
                  />
                ) : (
                  <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                    <span className="text-cyan">{project.code}</span>
                    <span className="text-muted">{project.status}</span>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em]">
                  <span className="rounded border border-electric/35 bg-electric/10 px-2 py-0.5 text-electric">
                    {project.category}
                  </span>
                  <span className="text-muted">{project.originLabel}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-alabaster">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.oneLineOutcome}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-carbon px-2 py-0.5 font-mono text-[10px] text-alabaster/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                  <span className="font-mono text-[10px] text-lime">{result.text}</span>
                  <div className="flex items-center gap-2">
                    {repoHref ? (
                      <a
                        href={repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open GitHub repository for ${project.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-carbon text-muted hover:border-cyan hover:text-cyan"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project.slug)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-electric/15 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-cyan hover:bg-electric hover:text-void"
                    >
                      Inspect
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectPanel project={activeProject} onClose={handleCloseProject} />
    </section>
  );
}
