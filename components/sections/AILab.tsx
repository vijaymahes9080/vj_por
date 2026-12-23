'use client';

import { ArrowRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { MetricPanel } from '@/components/ui/MetricPanel';
import { cn } from '@/lib/utils';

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
      className="border-t border-line bg-void py-20 sm:py-24"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#a794ff]">
              Zone 04A · Evaluation Rigor
            </p>
            <h2
              id="ai-lab-heading"
              className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
            >
              {aiLab.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {aiLab.subtitle}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-line-strong bg-carbon px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em]"
            aria-label="AI engineering evaluation loop"
          >
            {aiLab.workflow.map((step, idx) => (
              <span key={step} className="inline-flex items-center gap-2">
                <span className={idx === aiLab.workflow.length - 1 ? 'text-lime' : 'text-cyan'}>
                  {step}
                </span>
                {idx < aiLab.workflow.length - 1 ? (
                  <ArrowRight className="h-3 w-3 text-muted" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Illuminated model core + orbiting evaluation nodes */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-line bg-[radial-gradient(circle_at_center,rgba(29,155,255,0.14),rgba(118,87,255,0.06)_45%,transparent_72%)] p-6 sm:p-8">
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-cyan/60 bg-carbon shadow-[0_0_48px_-8px_rgba(67,230,255,0.4)]">
                <div className="text-center font-mono">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-cyan">MODEL</p>
                  <p className="text-xs font-semibold text-lime">CORE</p>
                </div>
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
                        'flex min-h-[58px] flex-col items-start justify-between rounded-xl border p-3 text-left transition-all',
                        active
                          ? 'border-lime bg-lime/10 text-alabaster ring-1 ring-lime/50'
                          : 'border-line bg-carbon/90 text-muted hover:border-cyan/50 hover:text-alabaster',
                      )}
                    >
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-cyan">
                        {mod.shortLabel}
                      </span>
                      <span className="mt-1 text-xs font-medium leading-tight">
                        {mod.label}
                      </span>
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
              onReset={selectedMetric.id !== aiLab.modules[0]!.id ? () => setActiveMetricId(aiLab.modules[0]!.id) : undefined}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
