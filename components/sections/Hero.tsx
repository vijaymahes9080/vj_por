'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDownRight, Compass } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SceneFallback } from '@/components/ui/SceneFallback';

const Experience = dynamic(() => import('@/components/canvas/Experience'), {
  ssr: false,
  loading: () => <SceneFallback reason="Initializing neural laboratory…" />,
});

export function Hero() {
  const { hero, brand } = PORTFOLIO;
  const [phase, setPhase] = useState<'init' | 'core' | 'ready'>('init');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('core'), 1200);
    const t2 = window.setTimeout(() => setPhase('ready'), 2500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <section
      id="identity"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-void pb-16 pt-24 sm:items-center sm:pb-20"
    >
      {/* Full-viewport 3D canvas layer (non-blocking behind editorial HUD) */}
      <div className="absolute inset-0 z-0">
        <Experience />
      </div>

      {/* Subtle directional vignette ensuring >= 7:1 text contrast over 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050505]/92 via-[#050505]/62 to-[#050505]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#050505] to-transparent"
      />

      <div className="lab-shell relative z-10 w-full">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
              {brand.availability}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
              {phase === 'init'
                ? 'SYS.INIT // LINKING NODES'
                : phase === 'core'
                  ? 'CORE.ONLINE // CALIBRATING'
                  : 'ZONE 01 // READY'}
            </span>
          </div>

          <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.2em] text-electric">
            {hero.eyebrow}
          </p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0.92, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="extruded-type mt-3 text-4xl font-bold uppercase leading-[1.0] tracking-[-0.035em] text-alabaster sm:text-6xl lg:text-[4.25rem]"
          >
            {hero.headlineLines[0]}
            <br />
            <span className="text-cyan">{hero.headlineLines[1]}</span>
          </motion.h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-alabaster/85 sm:text-lg">
            {hero.supporting}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.target}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-lime px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-void transition-colors hover:bg-[#d8ff66]"
            >
              {hero.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.target}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-line-strong bg-carbon/80 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-alabaster backdrop-blur-sm transition-colors hover:border-cyan hover:text-cyan"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
