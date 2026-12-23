'use client';

import { useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, ShieldCheck } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore } from '@/lib/store';

export function IdentityCard() {
  const { identityCard } = PORTFOLIO;
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <section
      id="identity-card"
      aria-labelledby="identity-card-heading"
      className="border-t border-line bg-carbon py-20 sm:py-24"
    >
      <div className="lab-shell grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
            Zone 01 · Identity
          </p>
          <h2
            id="identity-card-heading"
            className="mt-2 text-3xl font-bold uppercase tracking-[-0.025em] text-alabaster sm:text-4xl"
          >
            Engineering Access Card
          </h2>
          <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-muted">
            Verified digital identity card using a neutral geometric visual instead of a raw photograph, and zero exposed phone or personal email. Hover to tilt, or click / press Enter to flip capabilities.
          </p>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line-strong bg-void px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-cyan hover:border-cyan"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            {flipped ? 'Show front face' : 'Flip access card'}
          </button>
        </div>

        <div className="flex justify-center lg:col-span-7">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={handleLeave}
            className="perspective-card w-full max-w-md"
          >
            <motion.button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label={
                flipped
                  ? 'Identity card back showing capabilities. Activate to flip to front.'
                  : 'Identity card front. Activate to flip and inspect capabilities.'
              }
              animate={{
                rotateX: reducedMotion ? 0 : tilt.rx,
                rotateY: (flipped ? 180 : 0) + (reducedMotion ? 0 : tilt.ry),
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="preserve-3d relative block h-64 w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-lime sm:h-72"
            >
              {/* Front face */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-electric/40 bg-gradient-to-br from-[#0e1420] via-[#0b0d10] to-[#050505] p-6 shadow-[0_24px_60px_-20px_rgba(29,155,255,0.28)]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric">
                      {identityCard.frontEyebrow}
                    </p>
                    <p className="mt-2 font-display text-xl font-bold uppercase tracking-[-0.02em] text-alabaster sm:text-2xl">
                      {identityCard.frontRole}
                    </p>
                  </div>
                  <ShieldCheck className="h-6 w-6 shrink-0 text-lime" aria-hidden="true" />
                </div>

                <div className="space-y-1.5 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <p className="flex items-center gap-2 text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                    {identityCard.systemStatus}
                  </p>
                  <p className="text-alabaster/90">{identityCard.roleClass}</p>
                  <p className="text-cyan">{identityCard.accessLevel}</p>
                </div>
              </div>

              {/* Back face */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-lime/40 bg-gradient-to-br from-[#0a140d] via-[#0b0d10] to-[#050505] p-6 shadow-[0_24px_60px_-20px_rgba(199,255,46,0.2)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
                  Authorized capability domains
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {identityCard.backCapabilities.map((cap, idx) => (
                    <li
                      key={cap}
                      className="rounded border border-line-strong bg-void/80 px-2.5 py-2 font-mono text-[11px] text-alabaster"
                    >
                      <span className="mr-1.5 text-cyan">0{idx + 1}</span>
                      {cap}
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  AI &amp; Software Engineer · Click or Enter to return
                </p>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
