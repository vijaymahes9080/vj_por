'use client';

import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { SKILL_ELEMENTS, SKILL_GROUPS, type SkillGroup } from '@/data/skills';
import { PROJECTS } from '@/data/projects';
import { useLabStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

const GROUP_TONE: Record<SkillGroup, string> = {
  'AI & Intelligence': 'bg-tone-1 text-on-ink',
  Languages: 'bg-tone-2 text-on-ink',
  Frameworks: 'bg-tone-3 text-on-ink',
  'Data & Infra': 'bg-tone-4 text-ink',
  'Quality & Ops': 'bg-tone-5 text-ink ring-1 ring-inset ring-line-strong/40',
};

const GROUP_SWATCH: Record<SkillGroup, string> = {
  'AI & Intelligence': 'bg-tone-1',
  Languages: 'bg-tone-2',
  Frameworks: 'bg-tone-3',
  'Data & Infra': 'bg-tone-4',
  'Quality & Ops': 'bg-tone-5',
};

export function SkillElements() {
  const activeCode = useLabStore((s) => s.activeSkillCode);
  const setActiveCode = useLabStore((s) => s.setActiveSkillCode);
  const openProject = useLabStore((s) => s.openProject);
  const reducedMotion = useLabStore((s) => s.reducedMotion);

  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [groupFilter, setGroupFilter] = useState<'All' | SkillGroup>('All');

  const enabled = SKILL_ELEMENTS.filter((el) => el.enabled);
  const focusSymbol = hoveredCode ?? activeCode;
  const focusEl = enabled.find((e) => e.symbol === focusSymbol) ?? null;
  const relatedSet = new Set(focusEl?.relations ?? []);
  const selectedEl = enabled.find((e) => e.symbol === activeCode) ?? enabled[0] ?? null;

  const evidenceProjects = selectedEl
    ? PROJECTS.filter((p) => selectedEl.projectSlugs.includes(p.slug))
    : [];

  const handleKeyNav = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const step =
      e.key === 'ArrowRight'
        ? 1
        : e.key === 'ArrowLeft'
          ? -1
          : e.key === 'ArrowDown'
            ? 7
            : e.key === 'ArrowUp'
              ? -7
              : 0;
    if (!step) return;
    e.preventDefault();
    const next = enabled[(idx + step + enabled.length) % enabled.length];
    if (next) setActiveCode(next.symbol);
  };

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionLabel index="02">Skills</SectionLabel>
            <div className="mt-5">
              <DisplayHeading
                id="capabilities-heading"
                lead="The"
                accent="periodic table"
                tail="of my stack."
              />
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {enabled.length} verified technologies arranged like elements. Filter by group or select
            a tile to inspect project evidence—no arbitrary percentage bars.
          </p>
        </div>

        {/* Category filter pills */}
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter element groups">
          {(['All', ...SKILL_GROUPS] as const).map((grp) => {
            const on = groupFilter === grp;
            const count =
              grp === 'All' ? enabled.length : enabled.filter((e) => e.group === grp).length;
            return (
              <button
                key={grp}
                type="button"
                aria-pressed={on}
                onClick={() => setGroupFilter(grp)}
                className={cn(
                  'inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                  on
                    ? 'border-ink bg-ink text-on-ink'
                    : 'border-line bg-surface text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                {grp !== 'All' ? (
                  <span
                    className={cn('size-2.5 rounded-sm', GROUP_SWATCH[grp])}
                    aria-hidden="true"
                  />
                ) : null}
                <span>{grp}</span>
                <span className="font-mono text-[10px] opacity-70 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Periodic table grid (dims non-matching tiles instead of collapsing layout rhythm) */}
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-7 lg:col-span-8">
            {enabled.map((el, idx) => {
              const isSelected = selectedEl?.symbol === el.symbol;
              const isRelated = relatedSet.has(el.symbol);
              const filterDim = groupFilter !== 'All' && el.group !== groupFilter;
              const relationDim =
                hoveredCode !== null && !isRelated && hoveredCode !== el.symbol && !filterDim;

              return (
                <button
                  key={el.symbol}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${el.name} (${el.symbol}) — ${el.group}`}
                  onMouseEnter={() => setHoveredCode(el.symbol)}
                  onMouseLeave={() => setHoveredCode(null)}
                  onFocus={() => setHoveredCode(el.symbol)}
                  onBlur={() => setHoveredCode(null)}
                  onClick={() => setActiveCode(el.symbol)}
                  onKeyDown={(e) => handleKeyNav(e, idx)}
                  className={cn(
                    'group relative flex aspect-square flex-col justify-between rounded-tile p-2 text-left transition-[transform,opacity,filter] duration-300',
                    GROUP_TONE[el.group],
                    filterDim && 'scale-[0.94] opacity-[0.18] grayscale',
                    relationDim && 'opacity-45',
                    isSelected
                      ? 'z-10 scale-[1.04] outline-2 outline-offset-2 outline-ink'
                      : 'hover:-translate-y-1',
                  )}
                >
                  <span className="font-mono text-[9px] leading-none tabular-nums sm:text-[10px]">
                    {String(el.number).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-bold leading-none tracking-tight sm:text-[22px]">
                    {el.symbol}
                  </span>
                  <span className="truncate text-[8.5px] leading-none sm:text-[9.5px]">
                    {el.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sticky evidence detail panel */}
          {selectedEl ? (
            <aside
              aria-label={`${selectedEl.name} evidence panel`}
              aria-live="polite"
              className="rounded-card border border-line bg-surface p-6 lg:sticky lg:top-28 lg:col-span-4"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedEl.symbol}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={cn(
                        'grid size-16 shrink-0 place-items-center rounded-2xl font-display text-2xl font-bold',
                        GROUP_TONE[selectedEl.group],
                      )}
                      aria-hidden="true"
                    >
                      {selectedEl.symbol}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted tabular-nums">
                        No. {String(selectedEl.number).padStart(2, '0')}
                      </span>
                      {activeCode ? (
                        <button
                          type="button"
                          onClick={() => setActiveCode(null)}
                          aria-label="Reset selected element"
                          className="inline-flex size-7 items-center justify-center rounded-full border border-line text-muted hover:border-ink hover:text-ink"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-green">
                    {selectedEl.group}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
                    {selectedEl.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{selectedEl.summary}</p>

                  <p className="mt-4 rounded-xl border border-line bg-bg p-3 text-xs leading-relaxed text-muted">
                    <strong className="font-semibold text-ink">Evidence:</strong>{' '}
                    {selectedEl.evidenceNote}
                  </p>

                  {selectedEl.relations.length > 0 ? (
                    <div className="mt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Connected elements
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedEl.relations.map((rel) => (
                          <button
                            key={rel}
                            type="button"
                            onClick={() => setActiveCode(rel)}
                            className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[10px] font-medium text-ink hover:border-ink hover:bg-ink hover:text-on-ink"
                          >
                            {rel}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {evidenceProjects.length > 0 ? (
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Referenced in projects
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {evidenceProjects.map((proj) => (
                          <li key={proj.slug}>
                            <button
                              type="button"
                              onClick={() => {
                                openProject(proj.slug);
                                const url = new URL(window.location.href);
                                url.searchParams.set('project', proj.slug);
                                window.history.pushState(
                                  { project: proj.slug },
                                  '',
                                  url.toString(),
                                );
                                document
                                  .getElementById('projects')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-ink"
                            >
                              <span className="truncate">{proj.title}</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}
