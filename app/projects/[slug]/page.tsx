import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Shield, TestTube2 } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { formatVerifiedResult, safeExternalUrl } from '@/lib/utils';
import { ArchitectureVisualizer } from '@/components/ui/ArchitectureVisualizer';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'System Not Found' };
  return {
    title: `${project.code} — ${project.title}`,
    description: project.oneLineOutcome,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx]!;
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const result = formatVerifiedResult(project.verifiedResult);
  const repoHref = safeExternalUrl(project.repositoryUrl);
  const demoHref = safeExternalUrl(project.liveDemoUrl);

  return (
    <article className="lab-shell pb-20 pt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          prefetch={false}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line-strong bg-carbon px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] text-alabaster hover:border-cyan hover:text-cyan"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Systems
        </Link>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
          <span className="rounded border border-electric/40 bg-electric/10 px-2.5 py-1 text-electric">
            {project.code}
          </span>
          <span className="rounded border border-line-strong bg-carbon px-2.5 py-1 text-cyan">
            {project.category}
          </span>
          <span className="rounded border border-lime/35 bg-lime/10 px-2.5 py-1 text-lime">
            {project.status}
          </span>
        </div>
      </div>

      <header className="max-w-3xl border-b border-line pb-8">
        <h1 className="text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{project.oneLineOutcome}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-line-strong bg-carbon px-2.5 py-1 font-mono text-xs text-alabaster/90"
            >
              {tech}
            </span>
          ))}
        </div>

        {(repoHref || demoHref) ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {repoHref ? (
              <a
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-lime px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-void hover:bg-[#d8ff66]"
              >
                GitHub Repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {demoHref ? (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-cyan/50 bg-cyan/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-cyan hover:bg-cyan hover:text-void"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-2xl border border-line bg-carbon p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">
              Problem Statement
            </h2>
            <p className="mt-2 leading-relaxed text-alabaster/90">{project.problem}</p>
          </section>

          <section className="rounded-2xl border border-line bg-carbon p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-electric">
              Engineering Solution
            </h2>
            <p className="mt-2 leading-relaxed text-alabaster/90">{project.solution}</p>
          </section>

          <section className="rounded-2xl border border-line bg-carbon p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-violet">
              AI Component
            </h2>
            <p className="mt-2 leading-relaxed text-alabaster/90">{project.aiComponent}</p>
          </section>

          <section className="rounded-2xl border border-line bg-carbon p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-lime">
              Key Technical Challenge &amp; Trade-off
            </h2>
            <p className="mt-2 leading-relaxed text-alabaster/90">{project.keyChallenge}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.tradeoff}</p>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <section className="rounded-2xl border border-line bg-carbon p-5">
              <h2 className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-electric">
                <TestTube2 className="h-4 w-4" aria-hidden="true" />
                Testing Method
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-alabaster/90">
                {project.testingMethod}
              </p>
            </section>
            <section className="rounded-2xl border border-line bg-carbon p-5">
              <h2 className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
                <Shield className="h-4 w-4" aria-hidden="true" />
                Security Consideration
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-alabaster/90">
                {project.securityConsideration}
              </p>
            </section>
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-lime/30 bg-lime/5 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
              Verified Result
            </p>
            <p className="mt-1 font-mono text-base font-semibold text-alabaster">
              {result.text}
            </p>
            <p className="mt-1 text-xs text-muted">{project.originLabel}</p>
          </div>

          <ArchitectureVisualizer title={project.code} stages={project.pipeline} />

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}/`}
              prefetch={false}
              className="group block rounded-2xl border border-line-strong bg-carbon p-5 hover:border-cyan"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Next system module
              </p>
              <p className="mt-1.5 flex items-center justify-between gap-2 font-semibold text-alabaster group-hover:text-cyan">
                <span>{nextProject.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </p>
            </Link>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
