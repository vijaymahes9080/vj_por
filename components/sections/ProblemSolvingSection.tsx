import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function ProblemSolvingSection() {
  const { problemSolvingSection } = PORTFOLIO;

  return (
    <SectionWrapper id="approach" labelledBy="approach-heading" tone="muted">
      <SectionHeader
        id="approach-heading"
        label="Operating principles"
        title={problemSolvingSection.title}
        subtitle={problemSolvingSection.subtitle}
      />

      <div className="mt-10 grid gap-x-10 divide-y divide-line border-y border-line md:grid-cols-2">
        {problemSolvingSection.principles.map((principle, index) => (
          <div key={principle.id} className="flex gap-4 py-6">
            <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-accent-blue-text tabular-nums">
              0{index + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-ink">{principle.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                {principle.summary}
              </p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-ink-muted">
                In practice: {principle.inPractice}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
