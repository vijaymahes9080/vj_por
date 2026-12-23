'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { ensureGsapRegistered, gsap } from '@/lib/animations';

export function KineticTransition() {
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kinetic-word',
        { yPercent: 60 },
        {
          yPercent: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering discipline sequence"
      className="overflow-hidden border-y border-line bg-void py-20 sm:py-28"
    >
      <div className="lab-shell">
        <div className="space-y-1 sm:space-y-2">
          {PORTFOLIO.kinetic.words.map((word, idx) => (
            <div key={word} className="overflow-hidden">
              <p
                className="kinetic-word font-display text-[clamp(2.8rem,9.5vw,7.25rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]"
                style={{
                  color:
                    idx === 4
                      ? '#C7FF2E'
                      : idx === 2
                        ? '#43E6FF'
                        : idx === 0
                          ? '#1D9BFF'
                          : '#F4F4F2',
                }}
              >
                {word}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {PORTFOLIO.kinetic.caption}
        </p>
      </div>
    </section>
  );
}
