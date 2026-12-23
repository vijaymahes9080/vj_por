import { ArrowRight, FlaskConical } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';

export function AILabSection() {
  const { aiLabSection } = PORTFOLIO;

  return (
    <SectionWrapper id="ai-lab" labelledBy="ai-lab-heading" tone="muted">
      <SectionHeader
        id="ai-lab-heading"
        label="Evaluation rigor"
        title={aiLabSection.title}
        subtitle={aiLabSection.subtitle}
        action={
          <div
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 font-mono text-xs font-medium text-ink"
            aria-label="Evaluation workflow loop"
          >
            {aiLabSection.workflow.map((stage, index) => (
              <span key={stage} className="inline-flex items-center gap-2">
                <span className="text-accent-violet-text">{stage}</span>
                {index < aiLabSection.workflow.length - 1 ? (
                  <ArrowRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
        }
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {aiLabSection.metrics.map((metric) => {
          const hasVerifiedValue = Boolean(metric.measuredValue?.trim());
          return (
            <div
              key={metric.id}
              className="flex h-full flex-col rounded-xl border border-line bg-surface p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <FlaskConical
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet-text"
                  aria-hidden="true"
                />
                {hasVerifiedValue ? (
                  <Badge tone="emerald" mono>
                    Verified
                  </Badge>
                ) : (
                  <span className="font-mono text-[10px] text-ink-muted">Pending</span>
                )}
              </div>

              <h3 className="mt-3 text-sm font-semibold leading-snug text-ink">{metric.title}</h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-secondary">
                {metric.description}
              </p>

              <div className="mt-4 border-t border-line pt-3">
                {hasVerifiedValue ? (
                  <p className="font-mono text-sm font-semibold text-accent-emerald-text tabular-nums">
                    {metric.measuredValue}
                  </p>
                ) : (
                  <p className="font-mono text-[11px] text-ink-muted">
                    {aiLabSection.unmeasuredLabel}
                  </p>
                )}
                <p className="mt-1 text-[11px] leading-snug text-ink-muted">{metric.method}</p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
