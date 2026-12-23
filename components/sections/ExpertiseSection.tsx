import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';

export function ExpertiseSection() {
  const { expertiseSection } = PORTFOLIO;

  const visibleCategories = expertiseSection.categories
    .map((category) => ({
      ...category,
      enabledItems: category.items.filter((item) => item.enabled),
    }))
    .filter((category) => category.enabledItems.length > 0);

  return (
    <SectionWrapper id="expertise" labelledBy="expertise-heading" tone="canvas">
      <SectionHeader
        id="expertise-heading"
        label="Expertise"
        title={expertiseSection.title}
        subtitle={expertiseSection.subtitle}
      />

      <p className="mt-4 max-w-[70ch] text-xs leading-relaxed text-ink-muted">
        {expertiseSection.policyNote}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {visibleCategories.map((category, index) => (
          <div
            key={category.id}
            className={
              index === visibleCategories.length - 1 && visibleCategories.length % 2 === 1
                ? 'rounded-2xl border border-line bg-surface p-6 md:col-span-2'
                : 'rounded-2xl border border-line bg-surface p-6'
            }
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">{category.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{category.summary}</p>
              </div>
              <Badge tone={category.tone} mono>
                {category.enabledItems.length} enabled
              </Badge>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2">
              {category.enabledItems.map((item) => (
                <li
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-1.5 text-sm text-ink-secondary"
                >
                  <span className="font-medium text-ink">{item.name}</span>
                  {item.context ? (
                    <span className="font-mono text-[11px] text-ink-muted">· {item.context}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
