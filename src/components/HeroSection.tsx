import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Download, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const HeroUniverseCanvas = lazy(() => import('../scenes/HeroUniverseCanvas'));

export default function HeroSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <WebGLErrorBoundary
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_30%_70%,rgba(139,92,246,0.15),transparent_50%)]"
          />
        }
      >
        <Suspense fallback={null}>
          <HeroUniverseCanvas reducedMotion={reducedMotion} />
        </Suspense>
      </WebGLErrorBoundary>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold text-electric">
              <Sparkles className="h-3.5 w-3.5" />
              {PROFILE.brand} · {PROFILE.name}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.status}
            </span>
          </div>

          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-violet-300 mb-3">
            {PROFILE.roleLine}
          </p>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.03]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-violet px-5 py-3.5 font-sans text-sm font-bold text-void shadow-lg shadow-electric/20 transition hover:brightness-110"
            >
              <Compass className="h-4 w-4" />
              Explore My Universe
            </a>
            <a
              href="#projects"
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3.5 font-sans text-sm font-semibold text-white transition hover:border-electric/50"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 text-electric" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-subtle inline-flex items-center gap-2 rounded-xl px-5 py-3.5 font-sans text-sm font-semibold text-slate-200 transition hover:border-violet/50 hover:text-white"
            >
              <Download className="h-4 w-4 text-violet-300" />
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 transition hover:text-electric"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
