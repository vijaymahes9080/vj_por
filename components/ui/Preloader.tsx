'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { prefersReducedMotionMedia } from '@/lib/performance';
import { useLabStore } from '@/lib/store';

const SESSION_KEY = 'vp-lab-intro-seen';

export function Preloader() {
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const liteMode = useLabStore((s) => s.liteMode);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || liteMode || prefersReducedMotionMedia()) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      return;
    }

    const startId = requestAnimationFrame(() => setVisible(true));
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => {
      cancelAnimationFrame(startId);
      window.clearTimeout(timer);
    };
  }, [reducedMotion, liteMode]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center bg-bg"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.85, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="grid size-20 place-items-center rounded-full border border-ink bg-ink text-on-ink"
            >
              <span className="font-serif text-3xl italic leading-none">VP</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted"
            >
              The Intelligence Lab
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
