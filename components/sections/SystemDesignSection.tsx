import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SystemDesignDiagram } from '@/components/diagrams/SystemDesignDiagram';

export function SystemDesignSection() {
  const { systemDesignSection } = PORTFOLIO;

  return (
    <SectionWrapper id="system-design" labelledBy="system-design-heading" tone="surface">
      <SectionHeader
        id="system-design-heading"
        label="System design"
        title={systemDesignSection.title}
        subtitle={systemDesignSection.subtitle}
      />

      <div className="mt-10">
        <SystemDesignDiagram
          layers={systemDesignSection.layers}
          annotations={systemDesignSection.annotations}
        />
      </div>
    </SectionWrapper>
  );
}
