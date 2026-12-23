'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { useLabStore } from '@/lib/store';
import { ensureGsapRegistered, ScrollTrigger } from '@/lib/animations';
import { prefersReducedMotionMedia } from '@/lib/performance';

export function SmoothScroll() {
  const reducedMotion = useLabStore((s) => s.reducedMotion);

  useEffect(() => {
    if (reducedMotion || prefersReducedMotionMedia()) return;
    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return null;
}
