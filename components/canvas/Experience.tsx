'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useLabStore } from '@/lib/store';
import {
  getPerformanceBudget,
  prefersReducedMotionMedia,
  supportsWebGL2,
} from '@/lib/performance';
import { HeroScene } from '@/components/canvas/HeroScene';
import { CanvasErrorBoundary } from '@/components/canvas/CanvasErrorBoundary';
import { SceneFallback } from '@/components/ui/SceneFallback';

export default function Experience() {
  const scene3DEnabled = useLabStore((s) => s.scene3DEnabled);
  const liteMode = useLabStore((s) => s.liteMode);
  const reducedMotionOverride = useLabStore((s) => s.reducedMotion);

  const [mounted, setMounted] = useState(false);
  const [canRender, setCanRender] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const [mediaReduced, setMediaReduced] = useState(false);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const lostHandlerRef = useRef<((e: Event) => void) | null>(null);
  const restoredHandlerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setCanRender(supportsWebGL2());
      setMediaReduced(prefersReducedMotionMedia());
      setMounted(true);
    });

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    const heroEl = document.getElementById('identity');
    let io: IntersectionObserver | null = null;
    if (heroEl && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setInView(entry.isIntersecting);
        },
        { threshold: 0.05 },
      );
      io.observe(heroEl);
    }

    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener('visibilitychange', onVisibility);
      io?.disconnect();
      if (canvasElRef.current) {
        if (lostHandlerRef.current) {
          canvasElRef.current.removeEventListener('webglcontextlost', lostHandlerRef.current);
        }
        if (restoredHandlerRef.current) {
          canvasElRef.current.removeEventListener('webglcontextrestored', restoredHandlerRef.current);
        }
      }
    };
  }, []);

  if (!scene3DEnabled || !mounted || !canRender) {
    return (
      <SceneFallback
        reason={
          !scene3DEnabled
            ? '3D visualization paused by user control'
            : !mounted
              ? 'Initializing laboratory…'
              : 'WebGL unavailable — accessible 2D laboratory active'
        }
      />
    );
  }

  const budget = getPerformanceBudget(liteMode);
  const reduced = reducedMotionOverride || mediaReduced;

  return (
    <CanvasErrorBoundary fallback={<SceneFallback reason="WebGL initialization fallback active" />}>
      <div
        className="relative h-full w-full"
        role="img"
        aria-label="Interactive 3D laboratory showing a faceless digital engineer hologram, glowing neural core, rotating labeled rings, and horizon floor grid"
      >
        <Canvas
          dpr={budget.dpr}
          camera={{ position: [0, 0.75, 8.4], fov: 42, near: 0.1, far: 45 }}
          frameloop={tabVisible && inView && !contextLost ? 'always' : 'demand'}
          gl={{
            antialias: budget.tier !== 'mobile-lite',
            powerPreference: 'high-performance',
            alpha: false,
          }}
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            if (canvasElRef.current) {
              if (lostHandlerRef.current) {
                canvasElRef.current.removeEventListener('webglcontextlost', lostHandlerRef.current);
              }
              if (restoredHandlerRef.current) {
                canvasElRef.current.removeEventListener('webglcontextrestored', restoredHandlerRef.current);
              }
            }
            const onLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const onRestored = () => setContextLost(false);
            canvasElRef.current = dom;
            lostHandlerRef.current = onLost;
            restoredHandlerRef.current = onRestored;
            dom.addEventListener('webglcontextlost', onLost);
            dom.addEventListener('webglcontextrestored', onRestored);
          }}
        >
          <HeroScene
            particleCount={budget.particleCount}
            ringSegments={budget.ringSegments}
            reducedMotion={reduced}
            liteMode={liteMode}
          />
        </Canvas>
        {contextLost ? (
          <div className="absolute inset-0">
            <SceneFallback reason="WebGL context interrupted — awaiting restore" />
          </div>
        ) : null}
      </div>
    </CanvasErrorBoundary>
  );
}
