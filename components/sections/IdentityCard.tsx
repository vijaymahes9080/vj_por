'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';
import { supportsWebGL2 } from '@/lib/performance';
import { safeExternalUrl } from '@/lib/utils';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

const LanyardScene = dynamic(() => import('@/components/canvas/LanyardScene'), {
  ssr: false,
});

function StaticBadgeFallback({
  flipped,
  onFlip,
  reducedMotion,
}: {
  flipped: boolean;
  onFlip: () => void;
  reducedMotion: boolean;
}) {
  const { identityCard, brand } = PORTFOLIO;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <div className="perspective-card mx-auto w-full max-w-[300px] py-6">
      <div className="mx-auto h-14 w-5 rounded-t bg-ink" aria-hidden="true" />
      <div className="mx-auto -mt-1 h-4 w-12 rounded bg-[#9aa0a8]" aria-hidden="true" />
      <motion.button
        type="button"
        onClick={onFlip}
        aria-label={
          flipped
            ? 'Identity card back showing capabilities. Activate to flip to front.'
            : 'Identity card front. Activate to flip and inspect capabilities.'
        }
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 24 }}
        className="preserve-3d relative block h-[430px] w-full cursor-pointer rounded-[26px] text-left"
      >
        <div className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-[26px] border border-line-strong bg-surface">
          <div className="flex items-center justify-between bg-ink px-5 py-4 text-on-ink">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-80">
                {brand.labName}
              </p>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] opacity-60">
                AI &amp; Software
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-full border border-accent-gold font-serif text-sm italic">
              {PORTFOLIO.studio.monogram}
            </span>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-5 text-center">
            <div
              className="aspect-[800/904] w-36 rounded-2xl border-2 border-accent-gold bg-cover bg-center"
              style={{ backgroundImage: `url("${basePath}/portrait.jpg")` }}
            />
            <p className="mt-4 font-display text-xl font-bold text-ink">{brand.ownerName}</p>
            <p className="font-serif text-lg italic text-accent-green">{brand.title}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {brand.location}
            </p>
          </div>
        </div>

        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[26px] bg-ink p-6 text-on-ink">
          <div>
            <p className="font-serif text-4xl italic leading-none">vp.</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c8a97e]">
              Authorized capability domains
            </p>
            <ul className="mt-4 space-y-2">
              {identityCard.backCapabilities.map((cap, idx) => (
                <li
                  key={cap}
                  className="flex items-center gap-3 border-b border-on-ink/15 pb-1.5 text-sm"
                >
                  <span className="font-mono text-[10px] text-[#c8a97e]">0{idx + 1}</span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="font-mono text-[10px] opacity-65">Click or Enter to return</p>
        </div>
      </motion.button>
    </div>
  );
}

export function IdentityCard() {
  const { brand, identityCard, contact } = PORTFOLIO;
  const scene3DEnabled = useLabStore((s) => s.scene3DEnabled);
  const liteMode = useLabStore((s) => s.liteMode);
  const reducedMotion = useLabStore((s) => s.reducedMotion);

  const [flipped, setFlipped] = useState(false);
  const [flipSignal, setFlipSignal] = useState(0);
  const [inView, setInView] = useState(false);
  const [canWebGL, setCanWebGL] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setCanWebGL(supportsWebGL2()));
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
    };
  }, []);

  const handleFlip = () => {
    setFlipped((f) => !f);
    setFlipSignal((n) => n + 1);
  };

  const show3DLanyard = scene3DEnabled && !liteMode && !reducedMotion && canWebGL;
  const github = safeExternalUrl(contact.platformLinks.find((p) => p.id === 'github')?.url);
  const linkedin = safeExternalUrl(contact.platformLinks.find((p) => p.id === 'linkedin')?.url);

  return (
    <section
      ref={sectionRef}
      id="identity-card"
      aria-labelledby="identity-card-heading"
      className="relative border-t border-line bg-surface py-20 [clip-path:inset(0_-100vmax)] md:py-28"
    >
      <div className="lab-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left: About intro */}
        <div className="lg:col-span-4">
          <SectionLabel index="01">About</SectionLabel>
          <div className="mt-5">
            <DisplayHeading id="identity-card-heading" lead="Hi, I'm" accent="Vijay." />
          </div>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft">
            {PORTFOLIO.studio.bio}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            My work focuses on grounded RAG systems, tool-calling agents, reliable backend APIs,
            and clean software architecture built to be evaluated rather than just demonstrated.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleFlip}
              aria-pressed={flipped}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-medium text-on-ink transition-colors hover:bg-ink-soft"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              {flipped ? 'Show front face' : 'Flip access card'}
            </button>
            {github ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-ink/80 px-4 py-2 text-xs font-medium text-ink hover:bg-ink hover:text-on-ink"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-ink/80 px-4 py-2 text-xs font-medium text-ink hover:bg-ink hover:text-on-ink"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Center: Physics-based Hanging Lanyard ID Badge */}
        <div className="relative min-h-[480px] lg:col-span-4 lg:min-h-[580px]">
          {show3DLanyard ? (
            <div className="relative h-[500px] w-full lg:h-[580px]">
              <LanyardScene active={inView} flipSignal={flipSignal} />
              <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Drag to swing · Click to flip
              </p>
              {flipped ? (
                <span className="sr-only">Authorized capability domains visible on back face</span>
              ) : null}
            </div>
          ) : (
            <StaticBadgeFallback
              flipped={flipped}
              onFlip={handleFlip}
              reducedMotion={reducedMotion}
            />
          )}
        </div>

        {/* Right: Quick facts & authorized capability summary */}
        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            At a glance
          </p>
          <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
            {[
              { k: 'Role', v: brand.title },
              { k: 'Education', v: 'MCA (Ongoing) · B.Sc. CS' },
              { k: 'Institute', v: 'Gandhigram Rural Institute' },
              { k: 'Location', v: brand.location },
              { k: 'Status', v: brand.availability },
            ].map((row) => (
              <div key={row.k} className="grid grid-cols-[96px_1fr] gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {row.k}
                </dt>
                <dd className="text-right font-medium text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Authorized capability domains
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {identityCard.backCapabilities.map((cap) => (
              <span
                key={cap}
                className="rounded-full border border-line bg-bg px-3 py-1 text-xs text-ink-soft"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
