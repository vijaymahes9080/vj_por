import { BrainCircuit, Compass, Layers } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';

const PILLAR_ICONS = {
  'ai-engineering': BrainCircuit,
  'software-engineering': Layers,
  'product-thinking': Compass,
} as const;

const ICON_TONES = {
  blue: 'bg-accent-blue-soft text-accent-blue-text border-accent-blue/20',
  violet: 'bg-accent-violet-soft text-accent-violet-text border-accent-violet/20',
  emerald: 'bg-accent-emerald-soft text-accent-emerald-text border-accent-emerald/20',
  slate: 'bg-surface-muted text-ink-secondary border-line',
} as const;

export function ValueSection() {
  const { valueSection } = PORTFOLIO;

  return (
    <SectionWrapper id="value" labelledBy="value-heading" tone="surface" bordered={false}>
      <SectionHeader
        id="value-heading"
        label="Core value"
        title={valueSection.title}
        subtitle={valueSection.subtitle}
      />

      <div className="mt-12 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {valueSection.pillars.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Layers;
          return (
            <div key={pillar.id} className="py-8 md:px-7 md:first:pl-0 md:last:pr-0">
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${ICON_TONES[pillar.tone]}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {pillar.description}
              </p>
              <ul className="mt-5 space-y-1.5 font-mono text-xs text-ink-muted">
                {pillar.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-accent-blue" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
