import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { safeExternalUrl } from '@/lib/utils';

export function ActivitySection() {
  const { activitySection, flags } = PORTFOLIO;
  if (!flags.showActivitySection) return null;

  const enabledGroups = activitySection.groups.filter((group) => group.enabled);
  if (enabledGroups.length === 0) return null;

  return (
    <SectionWrapper id="activity" labelledBy="activity-heading" tone="canvas">
      <SectionHeader
        id="activity-heading"
        label="Engineering activity"
        title={activitySection.title}
        subtitle={activitySection.subtitle}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {enabledGroups.map((group) => (
          <div key={group.id} className="rounded-2xl border border-line bg-surface p-6">
            <div className="border-b border-line pb-4">
              <h3 className="text-base font-semibold text-ink">{group.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{group.description}</p>
            </div>

            {group.items.length === 0 ? (
              <EmptyState
                className="mt-4"
                title="No public entries added yet"
                description={`Add verified ${group.title.toLowerCase()} inside data/portfolio.ts when ready.`}
              />
            ) : (
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => {
                  const safeUrl = safeExternalUrl(item.url);
                  return (
                    <li
                      key={item.id}
                      className="rounded-xl border border-line bg-canvas p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-ink">{item.title}</h4>
                        <Badge tone="slate" mono>
                          {item.status}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-ink-muted">{item.tag}</span>
                        {safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent-blue-text hover:underline"
                          >
                            Open
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
