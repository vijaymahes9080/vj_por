import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Shield, TestTube2 } from 'lucide-react';
import type { ProjectItem } from '@/lib/types';
import { formatMeasuredResult, safeExternalUrl } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { ProjectArchDiagram } from '@/components/diagrams/ProjectArchDiagram';

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  const result = formatMeasuredResult(project.measuredResult);
  const githubHref = safeExternalUrl(project.githubUrl);
  const liveHref = safeExternalUrl(project.liveDemoUrl);

  return (
    <article
      className={
        featuredLayout
          ? 'surface-elevated grid gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-7 lg:grid-cols-12 lg:items-start lg:gap-8'
          : 'surface-elevated flex h-full flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6'
      }
    >
      <div className={featuredLayout ? 'min-w-0 lg:col-span-6' : 'min-w-0 flex-1'}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">{project.category}</Badge>
          <Badge tone={result.isVerified ? 'emerald' : 'slate'} mono>
            {project.status}
          </Badge>
          {project.isSample ? (
            <Badge tone="violet" mono>
              Sample record
            </Badge>
          ) : null}
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
          <Link
            href={`/projects/${project.slug}/`}
            prefetch={false}
            className="transition-colors hover:text-accent-blue-text"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm font-medium leading-relaxed text-ink-secondary">
          {project.oneLineOutcome}
        </p>

        <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Problem
            </dt>
            <dd className="mt-0.5 leading-relaxed text-ink-secondary">{project.problemStatement}</dd>
          </div>

          {featuredLayout ? (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                Target users &amp; approach
              </dt>
              <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                {project.targetUsers} {project.engineeringApproach}
              </dd>
            </div>
          ) : (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                AI &amp; architecture
              </dt>
              <dd className="mt-0.5 leading-relaxed text-ink-secondary">{project.aiComponent}</dd>
            </div>
          )}
        </dl>

        {featuredLayout ? (
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-canvas p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent-violet-text">
                AI component
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {project.aiComponent}
              </dd>
            </div>
            <div className="rounded-lg border border-line bg-canvas p-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent-blue-text">
                Challenge &amp; trade-off
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {project.solutionAndTradeoff}
              </dd>
            </div>
          </dl>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-accent-emerald-text" aria-hidden="true" />
            Security reviewed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TestTube2 className="h-3.5 w-3.5 text-accent-blue-text" aria-hidden="true" />
            Testing strategy documented
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologyStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
              Measured result
            </p>
            <p
              className={
                result.isVerified
                  ? 'mt-0.5 text-xs font-semibold text-accent-emerald-text'
                  : 'mt-0.5 text-xs font-medium text-ink-secondary'
              }
            >
              {result.text}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {githubHref ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line-strong bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {liveHref ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line-strong bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <Link
              href={`/projects/${project.slug}/`}
              prefetch={false}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-accent-blue-soft px-3.5 py-1.5 text-xs font-semibold text-accent-blue-text transition-colors hover:bg-accent-blue hover:text-white"
            >
              Read case study
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {featuredLayout ? (
        <div className="min-w-0 space-y-3 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
              System topology
            </p>
            <span className="font-mono text-[11px] text-ink-muted">Tailored diagram</span>
          </div>
          <ProjectArchDiagram diagram={project.architectureDiagram} title={project.title} />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-canvas p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                Security &amp; privacy
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {project.securityAndPrivacy}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-canvas p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                Testing approach
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {project.testingApproach}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
