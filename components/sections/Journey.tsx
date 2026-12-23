'use client';

import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/animations';

export function Journey() {
  const { journey } = PORTFOLIO;
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || journey.entries.length === 0) return;
    ensureGsapRegistered();

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDistance = () => Math.max(0, track.scrollWidth - section.clientWidth + 72);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.6,
          start: 'top top',
          end: () => `+=${Math.max(500, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion, journey.entries.length]);

  // Automatically hide section if no entries exist
  if (journey.entries.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="overflow-hidden border-t border-line bg-void py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-24"
    >
      <div className="lab-shell w-full">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
              Zone 04C · Engineering Timeline
            </p>
            <h2
              id="journey-heading"
              className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
            >
              {journey.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{journey.subtitle}</p>
          </div>

          <div className="hidden w-48 lg:block" aria-hidden="true">
            <div className="flex justify-between font-mono text-[10px] text-muted">
              <span>TRACK</span>
              <span className="tabular-nums text-lime">{Math.round(progress * 100)}%</span>
            </div>
            <div className="mt-1.5 h-1 w-full rounded-full bg-line">
              <div
                className="h-full rounded-full bg-gradient-to-r from-electric via-cyan to-lime"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal pinned rail on desktop, clean vertical stack on tablet/mobile */}
      <div className="mt-10 w-full px-4 sm:px-6 lg:px-9">
        <div
          ref={trackRef}
          className="flex flex-col gap-4 lg:w-max lg:flex-row lg:gap-6"
        >
          {journey.entries.map((entry, index) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between rounded-2xl border border-line-strong bg-carbon p-6 lg:w-[390px] lg:shrink-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-electric">{entry.category}</span>
                  <span className="text-lime tabular-nums">0{index + 1}</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted">{entry.period}</p>
                <h3 className="mt-3 text-xl font-semibold text-alabaster">{entry.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{entry.summary}</p>
              </div>
              <ul className="mt-5 space-y-1.5 border-t border-line pt-4 font-mono text-[11px] text-alabaster/85">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
