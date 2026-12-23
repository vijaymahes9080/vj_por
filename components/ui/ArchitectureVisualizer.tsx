'use client';

import { useEffect, useRef, useState } from 'react';
import type { ArchPipelineStage } from '@/data/projects';
import { cn } from '@/lib/utils';

const ACCENT_HEX = {
  electric: '#1D9BFF',
  cyan: '#43E6FF',
  lime: '#C7FF2E',
  violet: '#7657FF',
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

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-xl border border-line bg-void p-4 sm:p-5',
        className,
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
          Custom Architecture Pipeline · {title}
        </p>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
          {inView ? 'Packets flowing' : 'Paused off-screen'}
        </span>
      </div>

      <div className="space-y-2">
        {stages.map((stage, index) => {
          const color = ACCENT_HEX[stage.accent];
          return (
            <div key={stage.id}>
              <div
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-carbon px-3.5 py-2.5"
                style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-alabaster">
                    0{index + 1} · {stage.label}
                  </p>
                  <p className="text-[11px] text-muted">{stage.detail}</p>
                </div>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.1em]"
                  style={{ color }}
                >
                  {stage.id}
                </span>
              </div>
              {index < stages.length - 1 ? (
                <div className="flex justify-center" aria-hidden="true">
                  <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
                    <line
                      x1="12"
                      y1="0"
                      x2="12"
                      y2="18"
                      stroke={color}
                      strokeWidth="1.8"
                      className={inView ? 'packet-flow' : undefined}
                      strokeOpacity={inView ? 0.9 : 0.35}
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
