'use client';

import { PORTFOLIO } from '@/data/portfolio';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

export function Journey() {
  const { journey } = PORTFOLIO;
  if (journey.entries.length === 0) return null;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel index="04" className="justify-center">
            Journey
          </SectionLabel>
          <div className="mt-5">
            <DisplayHeading id="journey-heading" lead="Engineering" accent="journey." />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {journey.subtitle}
          </p>
        </div>

        <ol className="relative mt-16">
          {/* Center vertical line on desktop, left line on mobile */}
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[11px] w-px bg-line-strong lg:left-1/2"
          />

          {journey.entries.map((entry, idx) => {
            const right = idx % 2 === 1;
            return (
              <li
                key={entry.id}
                className="relative pb-14 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-14"
              >
                {/* Milestone node */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-[6px] size-[11px] rounded-full border-2 border-ink bg-bg lg:left-1/2 lg:-translate-x-1/2"
                />

                {/* Period & category marker */}
                <div
                  className={
                    right
                      ? 'pl-9 lg:col-start-1 lg:row-start-1 lg:pl-0 lg:text-right'
                      : 'pl-9 lg:col-start-2 lg:row-start-1 lg:pl-0'
                  }
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-green">
                    {entry.category}
                  </p>
                  <p className="mt-1 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                    {entry.period}
                  </p>
                </div>

                {/* Editorial milestone card */}
                <div
                  className={
                    right
                      ? 'mt-4 pl-9 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:pl-0'
                      : 'mt-4 pl-9 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:pl-0'
                  }
                >
                  <article className="rounded-card border border-line bg-surface p-6 transition-colors hover:border-ink">
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{entry.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                      {entry.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[10px] text-ink-soft"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
