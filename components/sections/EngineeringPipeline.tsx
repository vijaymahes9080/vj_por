'use client';

import { useState } from 'react';
import { PORTFOLIO } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

export function EngineeringPipeline() {
  const { pipeline } = PORTFOLIO;
  const [selectedNumber, setSelectedNumber] = useState(pipeline.stages[0]!.number);
  const activeStage =
    pipeline.stages.find((s) => s.number === selectedNumber) ?? pipeline.stages[0]!;

  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="max-w-2xl">
          <SectionLabel index="04B">Engineering Process</SectionLabel>
          <div className="mt-5">
            <DisplayHeading id="pipeline-heading" lead="How I" accent="build." />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {pipeline.subtitle}
          </p>
        </div>

        <ol
          className="mt-10 grid gap-2 sm:grid-cols-3 lg:grid-cols-9"
          aria-label="Nine stage engineering pipeline"
        >
          {pipeline.stages.map((stage) => {
            const active = stage.number === activeStage.number;
            return (
              <li key={stage.number}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedNumber(stage.number)}
                  className={cn(
                    'flex h-full min-h-[82px] w-full flex-col justify-between rounded-2xl border p-3.5 text-left transition-all',
                    active
                      ? '-translate-y-1 border-ink bg-ink text-on-ink'
                      : 'border-line bg-surface text-ink hover:border-ink',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[10px] tabular-nums',
                      active ? 'text-[#c8a97e]' : 'text-muted',
                    )}
                  >
                    {stage.number}
                  </span>
                  <span className="mt-3 font-display text-sm font-semibold">{stage.title}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 grid gap-6 rounded-card border border-line bg-surface p-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-green">
              Stage {activeStage.number} · {activeStage.title}
            </p>
            <p className="mt-2 font-display text-xl leading-snug text-ink">
              {activeStage.principle}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeStage.practices.map((pr) => (
                <span
                  key={pr}
                  className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] text-on-ink"
                >
                  {pr}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-5 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              14 Production standards enforced
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {pipeline.principles.map((p) => {
                const highlighted = activeStage.practices.includes(p);
                return (
                  <span
                    key={p}
                    className={cn(
                      'rounded-full border px-2.5 py-1 font-mono text-[10px]',
                      highlighted
                        ? 'border-accent-green bg-accent-green text-on-ink'
                        : 'border-line bg-bg text-muted',
                    )}
                  >
                    {p}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
