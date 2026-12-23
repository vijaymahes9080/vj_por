import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  id: string;
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  id,
  label,
  title,
  subtitle,
  align = 'left',
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        Boolean(action) && 'md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('min-w-0 max-w-2xl', align === 'center' && 'mx-auto')}>
        {label ? (
          <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent-blue-text">
            {label}
          </p>
        ) : null}
        <h2
          id={id}
          className={cn(
            'text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl',
            label ? 'mt-2' : '',
          )}
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-ink-muted">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
