import Link from 'next/link';
import { ArrowRight, Download, Printer } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';

export function ResumeSection() {
  const { resumeSection, projectsSection } = PORTFOLIO;
  const selectedProjects = projectsSection.projects.filter((project) =>
    resumeSection.selectedProjectSlugs.includes(project.slug),
  );

  return (
    <SectionWrapper id="resume" labelledBy="resume-heading" tone="muted">
      <SectionHeader
        id="resume-heading"
        label="Technical profile"
        title="Compact resume snapshot"
        subtitle="Privacy-safe summary highlighting core engineering competencies, selected case studies, and tools. No personal identifiers are embedded."
        action={
          <div className="flex flex-wrap gap-2">
            {resumeSection.downloadUrl ? (
              <a
                href={resumeSection.downloadUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {resumeSection.downloadLabel}
              </a>
            ) : null}
            <ButtonLink href="/resume/" variant="secondary" size="md">
              <Printer className="h-4 w-4" aria-hidden="true" />
              Open printable profile
            </ButtonLink>
          </div>
        }
      />

      <div className="mt-10 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                Professional summary
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {resumeSection.summary}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                Selected projects
              </h3>
              <ul className="mt-3 space-y-2.5">
                {selectedProjects.map((project) => (
                  <li
                    key={project.slug}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-canvas px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{project.title}</p>
                      <p className="text-xs text-ink-muted">{project.category}</p>
                    </div>
                    <Link
                      href={`/projects/${project.slug}/`}
                      prefetch={false}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-blue-text hover:underline"
                    >
                      Case study
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {resumeSection.educationTraining.enabled &&
            resumeSection.educationTraining.items.length > 0 ? (
              <div>
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                  Technical education &amp; training
                </h3>
                <ul className="mt-3 space-y-3">
                  {resumeSection.educationTraining.items.map((item) => (
                    <li key={item.title} className="border-l-2 border-accent-blue/35 pl-3.5">
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="text-xs text-ink-secondary">{item.context}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-ink-muted">{item.period}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                Core competencies
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                {resumeSection.coreCompetencies.map((comp) => (
                  <li key={comp} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald" aria-hidden="true" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                Tools &amp; technologies
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {resumeSection.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {resumeSection.certifications.enabled &&
            resumeSection.certifications.items.length > 0 ? (
              <div>
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                  Certifications
                </h3>
                <ul className="mt-2 space-y-2 text-xs text-ink-secondary">
                  {resumeSection.certifications.items.map((cert) => (
                    <li key={cert.title}>
                      <strong className="text-ink">{cert.title}</strong> — {cert.issuerType} ({cert.status})
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {!resumeSection.downloadUrl ? (
              <p className="rounded-xl border border-dashed border-line-strong bg-canvas p-3.5 text-xs leading-relaxed text-ink-muted">
                {resumeSection.unavailableNotice}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
