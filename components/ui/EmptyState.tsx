import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-start gap-2 rounded-xl border border-dashed border-line-strong bg-surface-muted/50 p-6',
        className,
      )}
    >
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-ink-muted border border-line">
        <Inbox className="h-4 w-4" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <p className="max-w-[56ch] text-sm leading-relaxed text-ink-muted">{description}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
