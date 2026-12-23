'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDownRight, Compass } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SceneFallback } from '@/components/ui/SceneFallback';

const Experience = dynamic(() => import('@/components/canvas/Experience'), {
  ssr: false,
  loading: () => <SceneFallback reason="Loading 3D studio…" />,
});

export function Hero() {
  const { hero, brand } = PORTFOLIO;

  return (
    <section
      id="identity"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-void pb-16 pt-24 sm:items-center sm:pb-20"
    >
      {/* Full-viewport 3D canvas layer (non-blocking behind clean editorial HUD) */}
      <div className="absolute inset-0 z-0">
        <Experience />
      </div>

      {/* Soft light-studio gradient overlay ensuring crisp text contrast while keeping portrait clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#f8fafc]/95 via-[#f8fafc]/72 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#f8fafc] to-transparent"
      />

      <div className="lab-shell relative z-10 w-full">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/35 bg-lime/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
              {brand.availability}
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0.9, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="extruded-type mt-3 text-4xl font-bold uppercase leading-[1.02] tracking-[-0.035em] text-alabaster sm:text-6xl lg:text-[4.25rem]"
          >
            {hero.headlineLines[0]}
            <br />
            <span className="text-electric">{hero.headlineLines[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0.85, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.supporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={hero.primaryCta.target}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-alabaster px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-carbon transition-transform hover:-translate-y-0.5 hover:bg-electric"
            >
              {hero.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.target}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-line-strong bg-carbon/90 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-alabaster backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-electric hover:text-electric"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6"
          >
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Public Repos</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-bold text-alabaster">206</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Credentials</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-bold text-alabaster">182</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Architectures</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-bold text-alabaster">12</dd>
            </div>
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}
