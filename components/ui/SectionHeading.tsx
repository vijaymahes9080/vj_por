import { cn } from '@/lib/utils';

export function SectionLabel({
  index,
  children,
  className,
}: {
  index: string;
  children: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted',
        className,
      )}
    >
      <span className="tabular-nums text-ink">{index}</span>
      <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function DisplayHeading({
  id,
  lead,
  accent,
  tail,
  className,
}: {
  id?: string;
  lead: string;
  accent: string;
  tail?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        'font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink',
        className,
      )}
    >
      {lead}{' '}
      <em className="font-serif font-normal italic tracking-[-0.01em] text-accent-green">
        {accent}
      </em>
      {tail ? <> {tail}</> : null}
    </h2>
  );
}
