'use client';

import { Box, Contrast, EyeOff, Volume2, VolumeX, Zap } from 'lucide-react';
import { useLabStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function MotionToggle({ compact = false }: { compact?: boolean }) {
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
      compact
        ? 'flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors'
        : 'inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium transition-colors',
      active
        ? 'border-ink bg-ink text-on-ink'
        : 'border-line bg-bg text-ink-soft hover:border-ink hover:text-ink',
    );

  return (
    <div
      role="group"
      aria-label="Laboratory display and accessibility controls"
      className={compact ? 'grid gap-1.5' : 'flex flex-wrap items-center gap-1.5'}
    >
      <button
        type="button"
        aria-pressed={scene3DEnabled}
        aria-label={scene3DEnabled ? 'Disable 3D scene' : 'Enable 3D scene'}
        onClick={toggle3D}
        className={btn(scene3DEnabled)}
      >
        <span className="inline-flex items-center gap-2">
          <Box className="h-3.5 w-3.5" aria-hidden="true" />
          3D Scene
        </span>
        <span className="font-mono text-[10px] opacity-80">{scene3DEnabled ? 'ON' : 'OFF'}</span>
      </button>

      <button
        type="button"
        aria-pressed={liteMode}
        aria-label={liteMode ? 'Disable Lite Mode' : 'Enable Lite Mode'}
        onClick={toggleLiteMode}
        className={btn(liteMode)}
      >
        <span className="inline-flex items-center gap-2">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Lite Mode
        </span>
        <span className="font-mono text-[10px] opacity-80">{liteMode ? 'ON' : 'OFF'}</span>
      </button>

      <button
        type="button"
        aria-pressed={reducedMotion}
        aria-label={reducedMotion ? 'Disable reduced motion override' : 'Enable reduced motion'}
        onClick={toggleReducedMotion}
        className={btn(reducedMotion)}
      >
        <span className="inline-flex items-center gap-2">
          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
          Reduced Motion
        </span>
        <span className="font-mono text-[10px] opacity-80">{reducedMotion ? 'ON' : 'OFF'}</span>
      </button>

      <button
        type="button"
        aria-pressed={highContrast}
        aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
        onClick={toggleHighContrast}
        className={btn(highContrast)}
      >
        <span className="inline-flex items-center gap-2">
          <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
          High Contrast
        </span>
        <span className="font-mono text-[10px] opacity-80">{highContrast ? 'ON' : 'OFF'}</span>
      </button>

      <button
        type="button"
        aria-pressed={soundEnabled}
        aria-label={
          soundEnabled ? 'Mute sound cues (currently enabled)' : 'Sound disabled by default'
        }
        onClick={toggleSound}
        className={btn(soundEnabled)}
        title="No audio autoplays"
      >
        <span className="inline-flex items-center gap-2">
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          Sound Cues
        </span>
        <span className="font-mono text-[10px] opacity-80">{soundEnabled ? 'ON' : 'OFF'}</span>
      </button>
    </div>
  );
}
