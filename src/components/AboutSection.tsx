import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Compass, ShieldCheck, Target } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const IdentityCard3D = lazy(() => import('../scenes/IdentityCard3D'));

export default function AboutSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="about" className="section-shell">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl p-6">
            <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-void/70 border border-white/10">
              <WebGLErrorBoundary
                fallback={<div className="h-full w-full bg-gradient-to-br from-electric/15 to-violet/15" />}
              >
                <Suspense fallback={null}>
                  <IdentityCard3D reducedMotion={reducedMotion} />
                </Suspense>
              </WebGLErrorBoundary>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-28 w-28 overflow-hidden rounded-2xl border-2 border-electric/50 shadow-2xl shadow-electric/20 bg-obsidian">
                  <img
                    src={PROFILE.photoUrl}
                    alt={`${PROFILE.name} portrait`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <div>
                <p className="font-display text-xl font-bold text-white">{PROFILE.name}</p>
                <p className="font-mono text-xs text-electric">{PROFILE.educationShort}</p>
              </div>
              <span className="rounded-lg border border-violet/30 bg-violet/10 px-2.5 py-1 font-mono text-xs text-violet-300">
                {PROFILE.brand}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          <div>
            <span className="section-kicker">01 // DIGITAL IDENTITY</span>
            <h2 className="section-title">Engineering Intelligent Systems</h2>
          </div>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{PROFILE.about.intro}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-subtle rounded-2xl p-4">
              <div className="flex items-center gap-2 text-electric font-mono text-xs uppercase tracking-wider mb-2">
                <Cpu className="h-4 w-4" />
                Technical Interests
              </div>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {PROFILE.about.interests.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="glass-subtle rounded-2xl p-4">
              <div className="flex items-center gap-2 text-violet-300 font-mono text-xs uppercase tracking-wider mb-2">
                <ShieldCheck className="h-4 w-4" />
                Philosophy
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{PROFILE.about.philosophy}</p>
            </div>

            <div className="glass-subtle rounded-2xl p-4">
              <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase tracking-wider mb-2">
                <Compass className="h-4 w-4" />
                Problem-Solving
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{PROFILE.about.approach}</p>
            </div>

            <div className="glass-subtle rounded-2xl p-4">
              <div className="flex items-center gap-2 text-electric font-mono text-xs uppercase tracking-wider mb-2">
                <Target className="h-4 w-4" />
                Career Objective
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{PROFILE.about.objective}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
