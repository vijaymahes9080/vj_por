import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '@/lib/types';
import { formatMeasuredResult, safeExternalUrl } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { ProjectArchDiagram } from '@/components/diagrams/ProjectArchDiagram';

interface CaseStudyViewProps {
  project: ProjectItem;
  nextProject?: ProjectItem;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const result = formatMeasuredResult(project.measuredResult);
  const githubHref = safeExternalUrl(project.githubUrl);
  const liveHref = safeExternalUrl(project.liveDemoUrl);

  return (
    <article className="portfolio-shell py-12 sm:py-16 lg:py-20">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">{project.category}</Badge>
          <Badge tone={result.isVerified ? 'emerald' : 'slate'} mono>
            {project.status}
          </Badge>
          {project.isSample ? (
            <Badge tone="violet" mono>
              Anonymized sample record
            </Badge>
          ) : null}
        </div>
      </div>

      <header className="max-w-3xl border-b border-line pb-8">
        <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-secondary">
          {project.oneLineOutcome}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologyStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {(githubHref || liveHref) ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {githubHref ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
              >
                Source Repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {liveHref ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Live Demonstration
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : (
          <p className="mt-5 rounded-lg border border-dashed border-line-strong bg-surface-muted/60 px-4 py-3 text-xs leading-relaxed text-ink-muted">
            Repository and live demo links are intentionally omitted in this privacy-safe build. Add verified links inside <code className="font-mono text-ink-secondary">data/portfolio.ts</code>.
          </p>
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section aria-labelledby="cs-context">
            <h2 id="cs-context" className="text-xl font-semibold text-ink">
              1. Context
            </h2>
            <p className="mt-3 max-w-[68ch] leading-relaxed text-ink-secondary">
              {project.caseStudy.context}
            </p>
          </section>

          <section aria-labelledby="cs-problem">
            <h2 id="cs-problem" className="text-xl font-semibold text-ink">
              2. Problem
            </h2>
            <p className="mt-3 max-w-[68ch] leading-relaxed text-ink-secondary">
              {project.caseStudy.problem}
            </p>
          </section>

          <section aria-labelledby="cs-constraints">
            <h2 id="cs-constraints" className="text-xl font-semibold text-ink">
              3. Constraints
            </h2>
            <ul className="mt-3 space-y-2.5 text-ink-secondary">
              {project.caseStudy.constraints.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cs-architecture">
            <h2 id="cs-architecture" className="text-xl font-semibold text-ink">
              4. Architecture
            </h2>
            <p className="mt-3 max-w-[68ch] leading-relaxed text-ink-secondary">
              {project.caseStudy.architecture}
            </p>
            <ProjectArchDiagram
              diagram={project.architectureDiagram}
              title={project.title}
              className="mt-5"
            />
          </section>

          <section aria-labelledby="cs-implementation">
            <h2 id="cs-implementation" className="text-xl font-semibold text-ink">
              5. Implementation
            </h2>
            <ul className="mt-3 space-y-2.5 text-ink-secondary">
              {project.caseStudy.implementation.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald-text" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cs-ai-eval" className="rounded-2xl border border-line bg-surface p-6">
            <h2 id="cs-ai-eval" className="text-xl font-semibold text-ink">
              6. AI evaluation
            </h2>
            <p className="mt-3 leading-relaxed text-ink-secondary">
              {project.caseStudy.aiEvaluation}
            </p>
          </section>

          <section aria-labelledby="cs-testing">
            <h2 id="cs-testing" className="text-xl font-semibold text-ink">
              7. Software testing
            </h2>
            <p className="mt-3 max-w-[68ch] leading-relaxed text-ink-secondary">
              {project.caseStudy.softwareTesting}
            </p>
          </section>

          <section aria-labelledby="cs-result" className="rounded-2xl border border-accent-blue/25 bg-accent-blue-soft/50 p-6">
            <h2 id="cs-result" className="text-xl font-semibold text-ink">
              8. Result
            </h2>
            <p className="mt-2 font-mono text-sm font-medium text-accent-blue-text">
              {result.text}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {result.isVerified
                ? 'Verified against documented evaluation records.'
                : 'No unverified numbers are published here. Replace measuredResult in data/portfolio.ts once reproducible benchmark artifacts are recorded.'}
            </p>
          </section>

          <section aria-labelledby="cs-lessons">
            <h2 id="cs-lessons" className="text-xl font-semibold text-ink">
              9. Lessons learned
            </h2>
            <ul className="mt-3 space-y-2.5 text-ink-secondary">
              {project.caseStudy.lessonsLearned.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cs-next">
            <h2 id="cs-next" className="text-xl font-semibold text-ink">
              10. Next iteration
            </h2>
            <ul className="mt-3 space-y-2.5 text-ink-secondary">
              {project.caseStudy.nextIteration.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
              Case study summary
            </p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Target users
                </dt>
                <dd className="mt-1 leading-relaxed text-ink-secondary">{project.targetUsers}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Major technical challenge
                </dt>
                <dd className="mt-1 leading-relaxed text-ink-secondary">
                  {project.majorTechnicalChallenge}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Solution &amp; trade-off
                </dt>
                <dd className="mt-1 leading-relaxed text-ink-secondary">
                  {project.solutionAndTradeoff}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  Security &amp; privacy
                </dt>
                <dd className="mt-1 leading-relaxed text-ink-secondary">
                  {project.securityAndPrivacy}
                </dd>
              </div>
            </dl>
          </div>

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}/`}
              className="group block rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent-blue/40 hover:bg-surface-muted/40"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                Next case study
              </p>
              <p className="mt-1.5 flex items-center justify-between gap-2 text-sm font-semibold text-ink group-hover:text-accent-blue-text">
                <span>{nextProject.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </p>
            </Link>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
