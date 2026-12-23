import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function SoftwareEngineeringSection() {
  const { softwareEngineeringSection } = PORTFOLIO;

  return (
    <SectionWrapper id="engineering" labelledBy="engineering-heading" tone="canvas">
      <SectionHeader
        id="engineering-heading"
        label="Software delivery"
        title={softwareEngineeringSection.title}
        subtitle={softwareEngineeringSection.subtitle}
      />

      {/* 8-step engineering lifecycle */}
      <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {softwareEngineeringSection.lifecycle.map((item) => (
          <li
            key={item.step}
            className="flex flex-col rounded-xl border border-line bg-surface p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-accent-blue-text tabular-nums">
                Step 0{item.step}
              </span>
              <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                {item.artifact}
              </span>
            </div>
            <h3 className="mt-2.5 text-sm font-semibold text-ink">{item.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {item.description}
            </p>
          </li>
        ))}
      </ol>

      {/* 9 core engineering practice cards */}
      <div className="mt-12 border-t border-line pt-10">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
          Core production practices
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {softwareEngineeringSection.practices.map((practice) => (
            <div
              key={practice.id}
              className="rounded-xl border border-line bg-surface/80 p-5 transition-colors hover:border-line-strong hover:bg-surface"
            >
              <h3 className="text-sm font-semibold text-ink">{practice.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {practice.description}
              </p>
              <p className="mt-3 border-t border-line pt-2.5 font-mono text-[11px] text-ink-muted">
                Example: {practice.evidenceExample}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
