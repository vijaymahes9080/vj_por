'use client';

import { motion } from 'framer-motion';
import type { ProjectFilterTag } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProjectFilterBarProps {
  filters: ProjectFilterTag[];
  activeFilter: ProjectFilterTag;
  counts: Record<ProjectFilterTag, number>;
  onChange: (filter: ProjectFilterTag) => void;
}

export function ProjectFilterBar({
  filters,
  activeFilter,
  counts,
  onChange,
}: ProjectFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by engineering area"
      className="flex flex-wrap gap-2"
    >
      {filters.map((filter) => {
        const selected = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(filter)}
            className={cn(
              'relative inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
              selected
                ? 'border-accent-blue text-white'
                : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink',
            )}
          >
            {selected ? (
              <motion.span
                layoutId="project-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-0 rounded-full bg-accent-blue"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-10">{filter}</span>
            <span
              className={cn(
                'relative z-10 font-mono text-[11px] tabular-nums',
                selected ? 'text-blue-100' : 'text-ink-muted',
              )}
            >
              {counts[filter]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
