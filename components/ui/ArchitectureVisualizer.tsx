'use client';

import { useEffect, useRef, useState } from 'react';
import type { ArchPipelineStage } from '@/data/projects';
import { cn } from '@/lib/utils';

const ACCENT_HEX = {
  electric: '#121a2e',
  cyan: '#2b3550',
  lime: '#32604e',
  violet: '#8a6d46',
} as const;

interface ArchitectureVisualizerProps {
  title: string;
  stages: ArchPipelineStage[];
  className?: string;
}

export function ArchitectureVisualizer({
  title,
  stages,
  className,
}: ArchitectureVisualizerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [selectedId, setSelectedId] = useState(stages[0]?.id ?? '');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const activeStage = stages.find((s) => s.id === selectedId) ?? stages[0];

  return (
    <div
      ref={ref}
      className={cn('rounded-2xl border border-line bg-bg p-4 sm:p-5', className)}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Architecture Pipeline · {title}
        </p>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-green">
          {inView ? 'Interactive' : 'Paused'}
        </span>
      </div>

      <div className="space-y-1.5">
        {stages.map((stage, index) => {
          const color = ACCENT_HEX[stage.accent];
          const selected = activeStage?.id === stage.id;
          return (
            <div key={stage.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedId(stage.id)}
                className={cn(
                  'flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors',
                  selected
                    ? 'border-ink bg-ink text-on-ink'
                    : 'border-line bg-surface text-ink hover:border-ink/50',
                )}
                style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold">
                    0{index + 1} · {stage.label}
                  </p>
                  <p className={cn('text-[11px]', selected ? 'text-on-ink/80' : 'text-muted')}>
                    {stage.detail}
                  </p>
                </div>
                <span
                  className={cn(
                    'shrink-0 font-mono text-[10px] uppercase tracking-[0.1em]',
                    selected ? 'text-[#c8a97e]' : 'text-muted',
                  )}
                >
                  {stage.id}
                </span>
              </button>
              {index < stages.length - 1 ? (
                <div className="flex justify-center" aria-hidden="true">
                  <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                    <line
                      x1="10"
                      y1="0"
                      x2="10"
                      y2="14"
                      stroke={color}
                      strokeWidth="1.5"
                      className={inView ? 'packet-flow' : undefined}
                      strokeOpacity={inView ? 0.75 : 0.3}
                    />
                  </svg>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
