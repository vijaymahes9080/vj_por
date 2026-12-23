'use client';

import { useState } from 'react';
import { PORTFOLIO } from '@/data/portfolio';
import { cn } from '@/lib/utils';

export function EngineeringPipeline() {
  const { pipeline } = PORTFOLIO;
  const [selectedNumber, setSelectedNumber] = useState(pipeline.stages[0]!.number);
  const activeStage =
    pipeline.stages.find((s) => s.number === selectedNumber) ?? pipeline.stages[0]!;

  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="border-t border-line bg-carbon py-20 sm:py-24"
    >
      <div className="lab-shell">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electric">
            Zone 04B · Production System
          </p>
          <h2
            id="pipeline-heading"
            className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
          >
            {pipeline.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {pipeline.subtitle}
          </p>
        </div>

        {/* Interactive 9-stage production rail */}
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
                    'flex h-full w-full flex-col justify-between rounded-xl border p-3 text-left transition-colors',
                    active
                      ? 'border-lime bg-lime/12 text-alabaster'
                      : 'border-line bg-void text-muted hover:border-electric/50 hover:text-alabaster',
                  )}
                >
                  <span className={cn('font-mono text-[10px] tabular-nums', active ? 'text-lime' : 'text-cyan')}>
                    {stage.number}
                  </span>
                  <span className="mt-3 font-display text-sm font-semibold">
                    {stage.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 grid gap-6 rounded-2xl border border-line-strong bg-void p-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-lime">
              Stage {activeStage.number} · {activeStage.title}
            </p>
            <p className="mt-2 text-lg leading-relaxed text-alabaster">
              {activeStage.principle}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeStage.practices.map((pr) => (
                <span
                  key={pr}
                  className="rounded border border-electric/40 bg-electric/10 px-2.5 py-1 font-mono text-[11px] text-cyan"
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
                      'rounded border px-2 py-1 font-mono text-[10px]',
                      highlighted
                        ? 'border-lime/50 bg-lime/10 text-lime'
                        : 'border-line bg-carbon text-muted',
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
