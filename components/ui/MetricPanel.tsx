'use client';

import type { EvaluationModule } from '@/data/portfolio';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const TONE_CLASS = {
  electric: 'text-electric border-electric/40 bg-electric/10',
  cyan: 'text-cyan border-cyan/40 bg-cyan/10',
  lime: 'text-lime border-lime/40 bg-lime/10',
  violet: 'text-violet border-violet/40 bg-violet/10',
} as const;

export function MetricPanel({
  metric,
  fallbackLabel,
  onReset,
}: {
  metric: EvaluationModule;
  fallbackLabel: string;
  onReset?: () => void;
}) {
  return (
    <div
      role="region"
      aria-label={`${metric.label} evaluation details`}
      className="rounded-2xl border border-line-strong bg-carbon p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <span
            className={cn(
              'inline-flex rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]',
              TONE_CLASS[metric.tone],
            )}
          >
            {metric.shortLabel}
          </span>
          <h3 className="text-xl font-semibold text-alabaster">{metric.label}</h3>
        </div>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset to first evaluation metric"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-line-strong text-muted hover:text-alabaster"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            What it measures
          </dt>
          <dd className="mt-1 leading-relaxed text-alabaster/90">{metric.meaning}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Test method
          </dt>
          <dd className="mt-1 leading-relaxed text-alabaster/90">{metric.testMethod}</dd>
        </div>
        <div className="rounded-xl border border-line bg-void p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Verified result
          </dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-lime">
            {metric.verifiedValue ?? fallbackLabel}
          </dd>
        </div>
      </dl>
      {!metric.verifiedValue ? (
        <p className="mt-3 text-xs text-muted">
          No synthetic values displayed. Supply verified benchmark figures inside data/portfolio.ts.
        </p>
      ) : null}
    </div>
  );
}
