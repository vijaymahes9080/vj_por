'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Shield, TestTube2, X } from 'lucide-react';
import type { ProjectRecord } from '@/data/projects';
import { formatVerifiedResult, safeExternalUrl } from '@/lib/utils';
import { ArchitectureVisualizer } from '@/components/ui/ArchitectureVisualizer';

interface ProjectPanelProps {
  project: ProjectRecord | null;
  onClose: (skipHistory?: boolean) => void;
}

export function ProjectPanel({ project, onClose }: ProjectPanelProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const repoHref = safeExternalUrl(project?.repositoryUrl);
  const demoHref = safeExternalUrl(project?.liveDemoUrl);
  const result = formatVerifiedResult(project?.verifiedResult);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-panel-title"
        >
          <motion.button
            type="button"
            aria-label="Close case study backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onClose()}
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-line-strong bg-surface p-6 text-ink sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-on-ink">
                    {project.code}
                  </span>
                  <span>{project.category}</span>
                  <span>· {project.status}</span>
                </div>
                <h2
                  id="project-panel-title"
                  className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.oneLineOutcome}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => onClose()}
                aria-label="Close case study panel (Escape)"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-bg text-ink hover:border-ink hover:bg-ink hover:text-on-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div className="rounded-2xl border border-line bg-bg p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-green">
                  Verified result
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-ink">{result.text}</p>
                <p className="mt-1 text-xs text-muted">{project.originLabel}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-bg p-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Problem
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-line bg-bg p-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-green">
                    Solution
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{project.solution}</p>
                </div>
              </div>

              <ArchitectureVisualizer title={project.code} stages={project.pipeline} />

              <dl className="space-y-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    AI component
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-soft">{project.aiComponent}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Key challenge &amp; trade-off
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-soft">
                    {project.keyChallenge} — {project.tradeoff}
                  </dd>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-line bg-bg p-4">
                    <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                      <TestTube2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Testing
                    </dt>
                    <dd className="mt-1.5 text-xs leading-relaxed text-muted">
                      {project.testingMethod}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg p-4">
                    <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-green">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      Security
                    </dt>
                    <dd className="mt-1.5 text-xs leading-relaxed text-muted">
                      {project.securityConsideration}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[11px] text-ink-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                <Link
                  href={`/projects/${project.slug}/`}
                  prefetch={false}
                  onClick={() => onClose(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-medium text-on-ink hover:bg-ink-soft"
                >
                  Open full case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {repoHref ? (
                  <a
                    href={repoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ink/80 px-4 py-2 text-xs font-medium text-ink hover:bg-ink hover:text-on-ink"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {demoHref ? (
                  <a
                    href={demoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-xs font-medium text-ink hover:border-ink"
                  >
                    Live demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
