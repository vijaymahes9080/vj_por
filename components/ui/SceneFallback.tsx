'use client';

import { PORTFOLIO } from '@/data/portfolio';

export function SceneFallback({ reason }: { reason?: string }) {
  return (
    <div
      className="lab-grid-bg relative flex h-full w-full items-center justify-center overflow-hidden bg-void"
      role="img"
      aria-label="Static schematic representation of The Intelligence Lab"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none h-72 w-72 rounded-full border border-electric/25 bg-[radial-gradient(circle,rgba(29,155,255,0.16),rgba(118,87,255,0.06)_45%,transparent_72%)] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full border border-cyan/30 sm:h-64 sm:w-64"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-24 w-24 rounded-full border border-lime/40 bg-lime/5"
      />
      <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>{PORTFOLIO.hero.rings.join(' · ')}</span>
        {reason ? <span className="text-cyan">{reason}</span> : null}
      </div>
    </div>
  );
}
