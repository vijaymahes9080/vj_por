import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { HERO_STATS } from '../data/site';
import HeroCoreCard from './HeroCoreCard';
import LocalTime from './LocalTime';

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div aria-hidden="true" className="paper-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,240,232,0)_0%,rgba(244,240,232,0.4)_55%,#f4f0e8_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-flare/10 blur-3xl motion-safe:animate-[float_12s_ease-in-out_infinite]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-parchment/70 blur-3xl motion-safe:animate-[float_16s_ease-in-out_infinite_reverse]"
      />

      <div className="shell relative grid gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
        <div className="flex flex-col lg:col-span-7 lg:pr-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 eyebrow text-muted">
            <span className="flex items-center gap-2 text-ink">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-flare" />
              {PROFILE.name}
            </span>
            <span className="hidden h-px w-8 bg-ink/20 sm:block" />
            <span>{PROFILE.roleLine}</span>
          </div>

          <h1 className="display-title mt-7 max-w-[13ch] text-[clamp(3.5rem,7.2vw,6.7rem)] leading-[0.91] tracking-[-0.035em]">
            {PROFILE.headlineLead}{' '}
            <em className="italic text-flare">{PROFILE.headlineAccent}</em>{' '}
            {PROFILE.headlineTail}
          </h1>

          <p className="mt-7 max-w-[58ch] text-[15px] leading-relaxed text-ink/70 sm:text-[17px]">
            {PROFILE.subheadline}{' '}
            <span className="text-ink">
              I care about the line between what a model guesses and what the system can prove.
            </span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a href="#work" className="btn-primary group">
              View selected work
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-line ml-1 text-muted transition-colors hover:text-ink"
            >
              Email me
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="display-title text-4xl leading-none sm:text-[2.75rem]">{stat.value}</p>
                <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3 w-3 text-flare-deep" />
              {PROFILE.location}
            </span>
            <LocalTime className="inline-flex items-center gap-2" />
            <a href="#work" className="inline-flex items-center gap-2 transition-colors hover:text-ink">
              Scroll to inspect
              <ArrowDown className="h-3 w-3 animate-drift" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[410px] lg:ml-auto lg:mr-0">
            <span
              aria-hidden="true"
              className="absolute -left-7 top-24 hidden font-mono text-[9px] uppercase tracking-[0.28em] text-muted [writing-mode:vertical-rl] lg:block"
            >
              Portrait / Engineering dossier
            </span>

            <div className="relative border border-ink bg-parchment p-2.5 sm:p-3">
              <div className="flex items-center justify-between px-1 pb-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                <span>Portrait / 001</span>
                <span className="inline-flex items-center gap-1.5 text-flare-deep">
                  <span className="h-1.5 w-1.5 rounded-full bg-flare" />
                  {PROFILE.status}
                </span>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden bg-[#ded5c4]">
                <img
                  src={PROFILE.photoUrl}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={800}
                  height={1000}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top grayscale transition-[filter] duration-700 hover:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-ink/40"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-ink/40"
                />
              </div>

              <div className="flex items-center justify-between px-1 pt-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                <span>MCA / GRI</span>
                <span>2026</span>
              </div>
            </div>

            <HeroCoreCard />
          </div>
        </div>
      </div>
    </section>
  );
}
