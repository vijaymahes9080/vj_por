'use client';

import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SKILL_ELEMENTS, SKILL_GROUPS, type SkillGroup } from '@/data/skills';
import { PROJECTS } from '@/data/projects';
import { useLabStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const GROUP_TONE: Record<SkillGroup, string> = {
  'AI & Intelligence': 'border-electric/45 text-electric bg-electric/10',
  Languages: 'border-cyan/45 text-cyan bg-cyan/10',
  Frameworks: 'border-violet/45 text-violet bg-violet/10',
  'Data & Infra': 'border-lime/45 text-lime bg-lime/10',
  'Quality & Ops': 'border-line-strong text-alabaster bg-surface',
};

export function SkillElements() {
  const activeCode = useLabStore((s) => s.activeSkillCode);
  const setActiveCode = useLabStore((s) => s.setActiveSkillCode);
  const openProject = useLabStore((s) => s.openProject);

  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [groupFilter, setGroupFilter] = useState<'All' | SkillGroup>('All');

  const enabled = SKILL_ELEMENTS.filter((el) => el.enabled);
  const visible =
    groupFilter === 'All' ? enabled : enabled.filter((el) => el.group === groupFilter);

  const focusSymbol = hoveredCode ?? activeCode;
  const focusEl = enabled.find((e) => e.symbol === focusSymbol) ?? null;
  const relatedSet = new Set(focusEl?.relations ?? []);
  const selectedEl = enabled.find((e) => e.symbol === activeCode) ?? enabled[0] ?? null;

  const evidenceProjects = selectedEl
    ? PROJECTS.filter((p) => selectedEl.projectSlugs.includes(p.slug))
    : [];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-line bg-void py-20 sm:py-24"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
              Zone 02 · Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
            >
              Periodic Table of Engineering
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Hover or focus an element to highlight connected systems. Click any tile to inspect project evidence. No percentage bars—only traceable proof.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter element groups">
            {(['All', ...SKILL_GROUPS] as const).map((grp) => (
              <button
                key={grp}
                type="button"
                aria-pressed={groupFilter === grp}
                onClick={() => setGroupFilter(grp)}
                className={cn(
                  'min-h-[34px] rounded border px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors',
                  groupFilter === grp
                    ? 'border-lime bg-lime text-void font-semibold'
                    : 'border-line bg-carbon text-muted hover:border-line-strong hover:text-alabaster',
                )}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Responsive periodic grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:col-span-8 lg:grid-cols-7">
            {visible.map((el) => {
              const isSelected = selectedEl?.symbol === el.symbol;
              const isRelated = relatedSet.has(el.symbol);
              const isDimmed = focusEl !== null && !isRelated && focusEl.symbol !== el.symbol;

              return (
                <button
                  key={el.symbol}
                  type="button"
                  aria-pressed={isSelected}
                  onMouseEnter={() => setHoveredCode(el.symbol)}
                  onMouseLeave={() => setHoveredCode(null)}
                  onFocus={() => setHoveredCode(el.symbol)}
                  onBlur={() => setHoveredCode(null)}
                  onClick={() => setActiveCode(el.symbol)}
                  className={cn(
                    'group relative flex min-h-[88px] flex-col justify-between rounded-xl border p-2.5 text-left transition-all duration-150',
                    GROUP_TONE[el.group],
                    isSelected && 'ring-2 ring-lime',
                    isRelated && 'border-lime text-lime',
                    isDimmed && 'opacity-40',
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] text-alabaster/90">
                    <span className="tabular-nums">{String(el.number).padStart(2, '0')}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                  </div>
                  <div className="font-display text-2xl font-bold leading-none tracking-[-0.03em] text-alabaster">
                    {el.symbol}
                  </div>
                  <p className="line-clamp-2 font-mono text-[9px] leading-tight text-alabaster/90">
                    {el.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Evidence panel */}
          {selectedEl ? (
            <aside
              aria-label={`${selectedEl.name} evidence panel`}
              className="rounded-2xl border border-line-strong bg-carbon p-5 lg:sticky lg:top-24 lg:col-span-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
                    Element {String(selectedEl.number).padStart(2, '0')} · {selectedEl.group}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-bold text-alabaster">
                    <span className="mr-2 font-mono text-lime">{selectedEl.symbol}</span>
                    {selectedEl.name}
                  </h3>
                </div>
                {activeCode ? (
                  <button
                    type="button"
                    onClick={() => setActiveCode(null)}
                    aria-label="Reset selected element"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-line text-muted hover:text-alabaster"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-alabaster/90">
                {selectedEl.summary}
              </p>

              <p className="mt-3 rounded-lg border border-line bg-void p-3 text-xs leading-relaxed text-muted">
                <strong className="font-semibold text-alabaster">Evidence:</strong>{' '}
                {selectedEl.evidenceNote}
              </p>

              {selectedEl.relations.length > 0 ? (
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    Connected elements
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedEl.relations.map((rel) => (
                      <button
                        key={rel}
                        type="button"
                        onClick={() => setActiveCode(rel)}
                        className="rounded border border-line-strong bg-void px-2 py-1 font-mono text-[10px] text-cyan hover:border-lime hover:text-lime"
                      >
                        {rel}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {evidenceProjects.length > 0 ? (
                <div className="mt-5 border-t border-line pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    Referenced in systems
                  </p>
                  <ul className="mt-2 space-y-2">
                    {evidenceProjects.map((proj) => (
                      <li key={proj.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            openProject(proj.slug);
                            const url = new URL(window.location.href);
                            url.searchParams.set('project', proj.slug);
                            window.history.pushState({ project: proj.slug }, '', url.toString());
                            const el = document.getElementById('projects');
                            el?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="flex w-full items-center justify-between gap-2 rounded-lg border border-line bg-void px-3 py-2 text-left text-xs font-medium text-alabaster transition-colors hover:border-electric"
                        >
                          <span className="truncate">{proj.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-electric" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}
