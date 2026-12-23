import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  id: string;
  labelledBy: string;
  tone?: 'canvas' | 'surface' | 'muted';
  bordered?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE_MAP = {
  canvas: 'bg-canvas',
  surface: 'bg-surface',
  muted: 'bg-surface-muted/55',
} as const;

export function SectionWrapper({
  id,
  labelledBy,
  tone = 'canvas',
  bordered = true,
  className,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'scroll-mt-20 py-16 sm:py-20 lg:py-24',
        TONE_MAP[tone],
        bordered && 'border-t border-line',
        className,
      )}
    >
      <div className="portfolio-shell">{children}</div>
    </section>
  );
}
