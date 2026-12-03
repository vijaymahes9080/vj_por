import { ReactNode } from 'react';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
}

export default function SectionHeading({ index, label, title, description, dark = false }: SectionHeadingProps) {
  const border = dark ? 'border-paper/15' : 'border-ink/15';
  const labelColor = dark ? 'text-paper/45' : 'text-muted';
  const bodyColor = dark ? 'text-paper/55' : 'text-muted';

  return (
    <div className={`border-t pt-5 ${border}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className={`flex items-center gap-3 eyebrow ${labelColor}`}>
          <span className="text-flare">{index}</span>
          <span className={`h-px w-8 ${dark ? 'bg-paper/25' : 'bg-ink/20'}`} />
          <span>{label}</span>
        </div>
        <span className={`hidden font-mono text-[10px] uppercase tracking-[0.2em] sm:block ${labelColor}`}>
          Vijay Pradhap S. / Portfolio 2026
        </span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="display-title text-[clamp(2.6rem,5.5vw,4.9rem)] leading-[0.94] lg:col-span-8">
          {title}
        </h2>
        {description ? (
          <div className={`max-w-md text-sm leading-relaxed lg:col-span-4 ${bodyColor}`}>{description}</div>
        ) : null}
      </div>
    </div>
  );
}
