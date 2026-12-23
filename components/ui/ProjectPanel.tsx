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
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-line-strong bg-carbon p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="rounded border border-electric/40 bg-electric/10 px-2 py-0.5 text-electric">
                    {project.code}
                  </span>
                  <span className="text-cyan">{project.category}</span>
                  <span className="text-muted">· {project.status}</span>
                </div>
                <h2
                  id="project-panel-title"
                  className="mt-3 text-2xl font-bold tracking-[-0.02em] text-alabaster sm:text-3xl"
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
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-void text-alabaster hover:border-lime hover:text-lime"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div className="rounded-xl border border-lime/25 bg-lime/5 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-lime">
                  Verified result
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-alabaster">
                  {result.text}
                </p>
                <p className="mt-1 text-xs text-muted">{project.originLabel}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-void p-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-cyan">
                    Problem
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-alabaster/90">{project.problem}</p>
                </div>
                <div className="rounded-xl border border-line bg-void p-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-electric">
                    Engineering solution
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-alabaster/90">{project.solution}</p>
                </div>
              </div>

              <ArchitectureVisualizer title={project.code} stages={project.pipeline} />

              <dl className="space-y-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-violet">
                    AI component
                  </dt>
                  <dd className="mt-1 leading-relaxed text-alabaster/90">{project.aiComponent}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Key technical challenge &amp; design trade-off
                  </dt>
                  <dd className="mt-1 leading-relaxed text-alabaster/90">
                    {project.keyChallenge} — {project.tradeoff}
                  </dd>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-void p-4">
                    <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-electric">
                      <TestTube2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Testing method
                    </dt>
                    <dd className="mt-1.5 text-xs leading-relaxed text-alabaster/90">
                      {project.testingMethod}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-line bg-void p-4">
                    <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-lime">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      Security consideration
                    </dt>
                    <dd className="mt-1.5 text-xs leading-relaxed text-alabaster/90">
                      {project.securityConsideration}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-line-strong bg-void px-2.5 py-1 font-mono text-[11px] text-alabaster/85"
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
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-lime px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-void hover:bg-[#d8ff66]"
                >
                  Open full case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {repoHref ? (
                  <a
                    href={repoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-line-strong bg-void px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-alabaster hover:border-electric"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {demoHref ? (
                  <a
                    href={demoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-line-strong bg-void px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-cyan hover:border-cyan"
                  >
                    Live demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
