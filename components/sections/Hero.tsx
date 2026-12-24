'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { safeExternalUrl } from '@/lib/utils';
import { SceneFallback } from '@/components/ui/SceneFallback';

const Experience = dynamic(() => import('@/components/canvas/Experience'), {
  ssr: false,
  loading: () => <SceneFallback reason="Loading 3D portrait studio…" />,
});

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { hero, brand, contact } = PORTFOLIO;
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const github = contact.platformLinks.find((p) => p.id === 'github');
  const linkedin = contact.platformLinks.find((p) => p.id === 'linkedin');
  const githubUrl = safeExternalUrl(github?.url);
  const linkedinUrl = safeExternalUrl(linkedin?.url);

  const enter = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  return (
    <section
      id="identity"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-bg pt-24 pb-14"
    >
      {/* Oversized faint editorial background wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[11vh] select-none text-center font-display text-[clamp(4.5rem,17vw,15rem)] font-black leading-[0.82] tracking-[-0.06em] text-wordmark"
      >
        VIJAY
      </p>

      <div className="lab-shell relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <motion.p
            {...enter(0.05)}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
          >
            <span className="size-2 rounded-full bg-accent-green" aria-hidden="true" />
            {brand.location} · {brand.availability}
          </motion.p>

          <motion.p
            {...enter(0.12)}
            className="mt-6 font-serif text-2xl italic text-ink-soft sm:text-3xl"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            id="hero-title"
            {...enter(0.18)}
            className="mt-1 font-display text-[clamp(3.2rem,8.5vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.055em] text-ink"
          >
            {hero.headlineLines[0]}
            <br />
            {hero.headlineLines[1]}
            <em className="font-serif font-normal italic text-accent-green">.</em>
          </motion.h1>

          <motion.p
            {...enter(0.28)}
            className="mt-5 font-display text-xl font-medium tracking-tight text-ink-soft sm:text-2xl"
          >
            {brand.title}
          </motion.p>

          <motion.p
            {...enter(0.36)}
            className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted"
          >
            I build intelligent software that connects AI models, data and real-world applications.
          </motion.p>

          <motion.div {...enter(0.46)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.secondaryCta.target}
              className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-medium text-on-ink transition-colors hover:bg-ink-soft"
            >
              View my work
              <span className="grid size-8 place-items-center rounded-full bg-on-ink text-ink transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={hero.primaryCta.target}
              className="inline-flex min-h-[48px] items-center rounded-full border border-ink/80 px-6 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-on-ink"
            >
              About me
            </a>
          </motion.div>

          <motion.div {...enter(0.56)} className="mt-6 flex items-center gap-5 text-sm text-ink-soft">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 hover:text-ink hover:underline"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 hover:text-ink hover:underline"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </motion.div>
        </div>

        <motion.div
          {...enter(0.2)}
          className="relative mx-auto aspect-[4/4.6] w-full max-w-[440px] lg:col-span-6 lg:max-w-[540px]"
        >
          <Experience />
        </motion.div>
      </div>
    </section>
  );
}
