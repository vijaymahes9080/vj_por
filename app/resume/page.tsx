import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { PrintButton } from '@/components/ui/PrintButton';

export const metadata: Metadata = {
  title: 'Technical Profile',
  description:
    'Privacy-safe printable technical profile summarizing core AI engineering, software engineering, and architecture competencies.',
};

export default function ResumePage() {
  const { identity, resumeSection, projectsSection, expertiseSection } = PORTFOLIO;
  const selectedProjects = projectsSection.projects.filter((project) =>
    resumeSection.selectedProjectSlugs.includes(project.slug),
  );

  const enabledSkills = expertiseSection.categories.map((cat) => ({
    title: cat.title,
    items: cat.items.filter((i) => i.enabled).map((i) => i.name),
  }));

  return (
    <div className="portfolio-shell py-12 sm:py-16">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/#resume"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </Link>
        <div className="flex flex-wrap gap-2">
          {resumeSection.downloadUrl ? (
            <a
              href={resumeSection.downloadUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {resumeSection.downloadLabel}
            </a>
          ) : null}
          <PrintButton />
        </div>
      </div>

      <article className="print-container mx-auto max-w-4xl rounded-2xl border border-line bg-surface p-6 sm:p-10">
        <header className="border-b border-line pb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-blue-text">
            {identity.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-ink">
            {identity.roleTitle}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Privacy-safe technical profile — personal identifiers intentionally omitted.
          </p>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Professional Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{resumeSection.summary}</p>
        </section>

        <section className="mt-8">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Core Competencies
          </h2>
          <ul className="mt-3 grid gap-2 text-sm text-ink-secondary sm:grid-cols-2">
            {resumeSection.coreCompetencies.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4">
            {selectedProjects.map((project) => (
              <div key={project.slug} className="border-l-2 border-accent-blue/35 pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-ink">{project.title}</h3>
                  <span className="font-mono text-[11px] text-ink-muted">{project.category}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {project.oneLineOutcome}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  Stack: {project.technologyStack.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Enabled Technologies
          </h2>
          <div className="mt-3 space-y-2.5 text-sm">
            {enabledSkills
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <p key={group.title} className="leading-relaxed text-ink-secondary">
                  <strong className="font-semibold text-ink">{group.title}:</strong>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
          </div>
        </section>

        {resumeSection.educationTraining.enabled &&
        resumeSection.educationTraining.items.length > 0 ? (
          <section className="mt-8">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
              Technical Education &amp; Training
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {resumeSection.educationTraining.items.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="text-xs text-ink-secondary">{item.context}</p>
                  <p className="font-mono text-[11px] text-ink-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  );
}
