import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader({ reducedMotion }: { reducedMotion: boolean }) {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const t = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          aria-hidden="true"
        >
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-electric/20 border-t-electric" />
            <span className="font-display text-lg font-bold tracking-widest text-white">M</span>
          </div>
          <p className="mt-4 font-mono text-xs tracking-[0.25em] text-electric/80">INITIALIZING UNIVERSE</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CustomCursor({ reducedMotion }: { reducedMotion: boolean }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    const onMove = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric/50 bg-electric/10 backdrop-blur-[1px] transition-transform duration-75 lg:block"
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)` }}
    />
  );
}
