import type { ReactNode } from 'react';
import type { AccentTone } from '@/lib/types';
import { cn } from '@/lib/utils';

const TONE_CLASSES: Record<AccentTone, string> = {
  blue: 'bg-accent-blue-soft text-accent-blue-text border-accent-blue/20',
  violet: 'bg-accent-violet-soft text-accent-violet-text border-accent-violet/20',
  emerald: 'bg-accent-emerald-soft text-accent-emerald-text border-accent-emerald/20',
  slate: 'bg-surface-muted text-ink-secondary border-line',
};

interface BadgeProps {
  children: ReactNode;
  tone?: AccentTone;
  mono?: boolean;
  className?: string;
}

export function Badge({ children, tone = 'slate', mono = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none',
        mono && 'font-mono text-[11px] tracking-tight',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
