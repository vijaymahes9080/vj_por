'use client';

import { ArrowRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { MetricPanel } from '@/components/ui/MetricPanel';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

const WORKFLOW_STAGES = ['Input', 'Preprocessing', 'Retrieval', 'Model', 'Validation', 'Output'];

export function AILab() {
  const { aiLab } = PORTFOLIO;
  const activeMetricId = useLabStore((s) => s.activeMetricId);
  const setActiveMetricId = useLabStore((s) => s.setActiveMetricId);

  const selectedMetric =
    aiLab.modules.find((m) => m.id === activeMetricId) ?? aiLab.modules[0]!;

  return (
    <section
      id="lab"
      aria-labelledby="ai-lab-heading"
      className="border-t border-line bg-surface py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel index="04A">AI Evaluation Lab</SectionLabel>
            <div className="mt-5">
              <DisplayHeading id="ai-lab-heading" lead="How I evaluate" accent="AI systems." />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {aiLab.subtitle}
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-line-strong bg-bg px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Conceptual demonstration · No live API keys
          </span>
        </div>

        {/* Clean editorial AI flow rail */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-bg p-4"
          aria-label="AI workflow stages"
        >
          {WORKFLOW_STAGES.map((step, idx) => (
            <span key={step} className="inline-flex items-center gap-2">
              <span
                className={cn(
                  'rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium',
                  idx === WORKFLOW_STAGES.length - 1
                    ? 'bg-accent-green text-on-ink'
                    : 'bg-surface text-ink border border-line',
                )}
              >
                {step}
              </span>
              {idx < WORKFLOW_STAGES.length - 1 ? (
                <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              ) : null}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="rounded-card border border-line bg-bg p-6">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Select an evaluation module
                </p>
                <span className="font-mono text-[10px] text-ink tabular-nums">
                  {aiLab.modules.length} modules
                </span>
              </div>

              <div
                role="group"
                aria-label="Evaluation signal modules"
                className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4"
              >
                {aiLab.modules.map((mod) => {
                  const active = selectedMetric.id === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveMetricId(mod.id)}
                      className={cn(
                        'flex min-h-[68px] flex-col items-start justify-between rounded-2xl border p-3 text-left transition-colors',
                        active
                          ? 'border-ink bg-ink text-on-ink'
                          : 'border-line bg-surface text-ink hover:border-ink',
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono text-[10px] font-semibold uppercase tracking-[0.1em]',
                          active ? 'text-[#c8a97e]' : 'text-accent-green',
                        )}
                      >
                        {mod.shortLabel}
                      </span>
                      <span className="mt-1 text-xs font-medium leading-tight">{mod.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MetricPanel
              metric={selectedMetric}
              fallbackLabel={aiLab.unmeasuredFallback}
              onReset={
                selectedMetric.id !== aiLab.modules[0]!.id
                  ? () => setActiveMetricId(aiLab.modules[0]!.id)
                  : undefined
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
