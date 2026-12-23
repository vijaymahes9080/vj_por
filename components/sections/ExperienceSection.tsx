import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { safeExternalUrl } from '@/lib/utils';

export function ExperienceSection() {
  const { experienceSection, flags } = PORTFOLIO;
  const isJourney = flags.experienceMode === 'journey';
  const title = isJourney
    ? experienceSection.journeyTitle
    : experienceSection.professionalTitle;
  const subtitle = isJourney
    ? experienceSection.journeySubtitle
    : experienceSection.professionalSubtitle;

  return (
    <SectionWrapper id="experience" labelledBy="experience-heading" tone="canvas">
      <SectionHeader
        id="experience-heading"
        label={isJourney ? 'Progression' : 'Experience'}
        title={title}
        subtitle={subtitle}
      />

      <ol className="relative mt-10 space-y-6 border-l border-line pl-6 sm:pl-8">
        {experienceSection.entries.map((entry) => {
          const isInternalEvidence = entry.evidenceUrl?.startsWith('#') || entry.evidenceUrl?.startsWith('/');
          const safeExternal = !isInternalEvidence ? safeExternalUrl(entry.evidenceUrl) : null;

          return (
            <li key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-canvas bg-accent-blue sm:-left-[39px]"
              />
              <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="blue">{entry.organizationType}</Badge>
                      {entry.isSample ? (
                        <Badge tone="violet" mono>
                          Sample milestone
                        </Badge>
                      ) : null}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-ink">{entry.milestone}</h3>
                  </div>
                  <span className="font-mono text-xs text-ink-muted">{entry.duration}</span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-ink-secondary">
                  {entry.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue/70" aria-hidden="true" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
                  <strong className="font-semibold text-ink">Outcome:</strong> {entry.outcome}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {entry.evidenceLabel && isInternalEvidence && entry.evidenceUrl ? (
                    <Link
                      href={entry.evidenceUrl}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-blue-text hover:underline"
                    >
                      {entry.evidenceLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                  {entry.evidenceLabel && safeExternal ? (
                    <a
                      href={safeExternal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-blue-text hover:underline"
                    >
                      {entry.evidenceLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionWrapper>
  );
}
