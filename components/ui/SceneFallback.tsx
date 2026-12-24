'use client';

import { PORTFOLIO } from '@/data/portfolio';

export function SceneFallback({ reason }: { reason?: string }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <div
      role="img"
      aria-label={PORTFOLIO.brand.ownerName}
      title={reason}
      className="relative grid h-full w-full place-items-center bg-bg p-6"
    >
      {reason ? <span className="sr-only">{reason}</span> : null}
      <div className="relative w-full max-w-[340px] rounded-[24px] border border-line-strong bg-surface p-3 shadow-sm">
        <div
          className="aspect-[800/904] w-full overflow-hidden rounded-[16px] border border-line bg-cover bg-center"
          style={{ backgroundImage: `url("${basePath}/portrait.jpg")` }}
        />
        <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span>{PORTFOLIO.brand.ownerName}</span>
          <span className="text-accent-green">2D view</span>
        </div>
      </div>
    </div>
  );
}
