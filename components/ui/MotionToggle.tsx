'use client';

import { Box, Contrast, Volume2, VolumeX, Zap } from 'lucide-react';
import { useLabStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function MotionToggle() {
  const scene3DEnabled = useLabStore((s) => s.scene3DEnabled);
  const liteMode = useLabStore((s) => s.liteMode);
  const reducedMotion = useLabStore((s) => s.reducedMotion);
  const highContrast = useLabStore((s) => s.highContrast);
  const soundEnabled = useLabStore((s) => s.soundEnabled);

  const toggle3D = useLabStore((s) => s.toggle3D);
  const toggleLiteMode = useLabStore((s) => s.toggleLiteMode);
  const toggleReducedMotion = useLabStore((s) => s.toggleReducedMotion);
  const toggleHighContrast = useLabStore((s) => s.toggleHighContrast);
  const toggleSound = useLabStore((s) => s.toggleSound);

  const btn = (active: boolean) =>
    cn(
      'inline-flex min-h-[32px] items-center gap-1 rounded border px-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] transition-colors',
      active
        ? 'border-lime/60 bg-lime/15 text-lime'
        : 'border-line bg-carbon text-muted hover:border-line-strong hover:text-alabaster',
    );

  return (
    <div
      role="group"
      aria-label="Laboratory display and accessibility controls"
      className="flex flex-wrap items-center gap-1.5"
    >
      <button
        type="button"
        aria-pressed={scene3DEnabled}
        aria-label={scene3DEnabled ? 'Disable 3D scene' : 'Enable 3D scene'}
        onClick={toggle3D}
        className={btn(scene3DEnabled)}
      >
        <Box className="h-3 w-3" aria-hidden="true" />
        <span>3D {scene3DEnabled ? 'ON' : 'OFF'}</span>
      </button>

      <button
        type="button"
        aria-pressed={liteMode}
        aria-label={liteMode ? 'Disable Lite Mode' : 'Enable Lite Mode'}
        onClick={toggleLiteMode}
        className={btn(liteMode)}
      >
        <Zap className="h-3 w-3" aria-hidden="true" />
        <span>Lite</span>
      </button>

      <button
        type="button"
        aria-pressed={reducedMotion}
        aria-label={reducedMotion ? 'Disable reduced motion override' : 'Enable reduced motion'}
        onClick={toggleReducedMotion}
        className={btn(reducedMotion)}
      >
        <span>RM</span>
      </button>

      <button
        type="button"
        aria-pressed={highContrast}
        aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
        onClick={toggleHighContrast}
        className={btn(highContrast)}
      >
        <Contrast className="h-3 w-3" aria-hidden="true" />
        <span className="sr-only">Contrast</span>
      </button>

      <button
        type="button"
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Mute sound cues (currently enabled)' : 'Sound disabled by default'}
        onClick={toggleSound}
        className={btn(soundEnabled)}
        title="No audio autoplays"
      >
        {soundEnabled ? (
          <Volume2 className="h-3 w-3" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3 w-3" aria-hidden="true" />
        )}
        <span className="sr-only">Sound</span>
      </button>
    </div>
  );
}
