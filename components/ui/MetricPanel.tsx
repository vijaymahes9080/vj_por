'use client';

import type { EvaluationModule } from '@/data/portfolio';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const TONE_CLASS = {
  electric: 'bg-ink text-on-ink',
  cyan: 'bg-tone-2 text-on-ink',
  lime: 'bg-accent-green text-on-ink',
  violet: 'bg-surface-2 text-ink border border-line-strong',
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
      className="rounded-card border border-line-strong bg-surface p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2.5">
          <span
            className={cn(
              'inline-flex rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]',
              TONE_CLASS[metric.tone],
            )}
          >
            {metric.shortLabel}
          </span>
          <h3 className="font-display text-2xl font-bold text-ink">{metric.label}</h3>
        </div>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset to first evaluation metric"
            className="inline-flex size-8 items-center justify-center rounded-full border border-line text-muted hover:border-ink hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            What it measures
          </dt>
          <dd className="mt-1 leading-relaxed text-ink-soft">{metric.meaning}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Test method
          </dt>
          <dd className="mt-1 leading-relaxed text-ink-soft">{metric.testMethod}</dd>
        </div>
        <div className="rounded-2xl border border-line bg-bg p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Verified result
          </dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-accent-green">
            {metric.verifiedValue ?? fallbackLabel}
          </dd>
        </div>
      </dl>
      {!metric.verifiedValue ? (
        <p className="mt-3 text-xs text-muted">
          Conceptual demonstration only. Verified benchmarks are published inside data/portfolio.ts
          once measured.
        </p>
      ) : null}
    </div>
  );
}
