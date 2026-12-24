'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { ensureGsapRegistered, gsap } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function KineticTransition() {
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kinetic-word',
        { yPercent: 50 },
        {
          yPercent: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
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
      className="overflow-hidden bg-ink py-20 text-on-ink md:py-28"
    >
      <div className="lab-shell">
        <div className="space-y-1 sm:space-y-2">
          {PORTFOLIO.kinetic.words.map((word, idx) => {
            const isItalic = idx % 2 === 1;
            return (
              <div key={word} className="overflow-hidden">
                <p
                  className={cn(
                    'kinetic-word text-[clamp(2.8rem,10vw,7.4rem)] leading-[0.9] tracking-[-0.04em] text-on-ink',
                    isItalic
                      ? 'text-right font-serif font-normal italic text-[#c8a97e]'
                      : 'font-display font-bold uppercase',
                  )}
                >
                  {word}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-on-ink/65">
          {PORTFOLIO.kinetic.caption}
        </p>
      </div>
    </section>
  );
}
