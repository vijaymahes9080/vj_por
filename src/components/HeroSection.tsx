import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const HeroUniverseCanvas = lazy(() => import('../scenes/HeroUniverseCanvas'));

export default function HeroSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/[0.07] py-20 sm:py-28"
    >
      <WebGLErrorBoundary
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(226,157,72,0.10),transparent_48%)]"
          />
        }
      >
        <Suspense fallback={null}>
          <HeroUniverseCanvas reducedMotion={reducedMotion} />
        </Suspense>
      </WebGLErrorBoundary>

      {/* Contrast scrim so hero copy stays crisp over the 3D canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/90 to-void/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian/90 px-3 py-1 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {PROFILE.status}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-ink leading-[1.08]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-[58ch] text-base sm:text-lg text-muted leading-relaxed">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-void transition hover:brightness-110"
            >
              See my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-obsidian px-5 py-3 text-sm font-medium text-ink transition hover:border-white/30"
            >
              <Download className="h-4 w-4 text-muted" />
              Resume (PDF)
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
