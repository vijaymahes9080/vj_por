import { lazy, Suspense } from 'react';
import { ArrowDown, ArrowUpRight, Compass, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import CommandTerminal from './CommandTerminal';

const HeroUniverseCanvas = lazy(() => import('../scenes/HeroUniverseCanvas'));

export default function HeroSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="hero" className="relative pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left 7-col Editorial Bento Card */}
          <div className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <div className="flex items-center gap-3">
                  <img
                    src={PROFILE.photoUrl}
                    alt={`${PROFILE.name} portrait`}
                    className="h-11 w-11 rounded-xl border border-white/15 object-cover object-top"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-white leading-tight">
                      {PROFILE.name} <span className="font-mono text-xs text-electric">({PROFILE.brand})</span>
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">{PROFILE.roleLine}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {PROFILE.status}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.05]">
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                {PROFILE.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 font-sans text-sm font-bold text-void transition hover:brightness-110"
                >
                  <Compass className="h-4 w-4" />
                  Explore My Work
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-sans text-sm font-semibold text-white transition hover:border-electric/50"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4 text-electric" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-void/60 px-5 py-3 font-sans text-sm font-semibold text-slate-200 transition hover:border-violet/50 hover:text-white"
                >
                  <Download className="h-4 w-4 text-violet-300" />
                  Resume (PDF)
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">6</p>
                <p className="font-mono text-[11px] text-slate-400">Featured Systems</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-electric">182</p>
                <p className="font-mono text-[11px] text-slate-400">Verified Records</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">208+</p>
                <p className="font-mono text-[11px] text-slate-400">GitHub Repos</p>
              </div>
            </div>
          </div>

          {/* Right 5-col Stacked Bento: 3D Studio Viewport + Interactive Terminal */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="surface-card relative h-60 sm:h-64 overflow-hidden rounded-3xl">
              <WebGLErrorBoundary
                fallback={
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-electric/10 to-violet/10 font-mono text-xs text-slate-400">
                    3D Studio Preview Unavailable
                  </div>
                }
              >
                <Suspense fallback={null}>
                  <HeroUniverseCanvas reducedMotion={reducedMotion} />
                </Suspense>
              </WebGLErrorBoundary>
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <span>Interactive 3D Core</span>
                <span>Move pointer</span>
              </div>
            </div>

            <CommandTerminal />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 transition hover:text-electric"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
