import type { BufferGeometry, Material, Object3D } from 'three';

export type DeviceTier = 'desktop-high' | 'tablet' | 'mobile-lite';

export interface PerformanceBudget {
  tier: DeviceTier;
  dpr: [number, number];
  particleCount: number;
  allowPostProcessing: boolean;
  ringSegments: number;
}

export function detectDeviceTier(): DeviceTier {
  if (typeof window === 'undefined') return 'desktop-high';
  const width = window.innerWidth;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 8;

  if (width < 768 || cores <= 2 || mem <= 2) {
    return 'mobile-lite';
  }
  if (width < 1120 || cores <= 4 || mem <= 4) {
    return 'tablet';
  }
  return 'desktop-high';
}

export function getPerformanceBudget(liteMode: boolean, tier?: DeviceTier): PerformanceBudget {
  if (liteMode) {
    return {
      tier: 'mobile-lite',
      dpr: [1, 1.2],
      particleCount: 60,
      allowPostProcessing: false,
      ringSegments: 48,
    };
  }
  const activeTier = tier ?? detectDeviceTier();
  if (activeTier === 'mobile-lite') {
    return {
      tier: 'mobile-lite',
      dpr: [1, 1.25],
      particleCount: 72,
      allowPostProcessing: false,
      ringSegments: 56,
    };
  }
  if (activeTier === 'tablet') {
    return {
      tier: 'tablet',
      dpr: [1, 1.5],
      particleCount: 180,
      allowPostProcessing: false,
      ringSegments: 72,
    };
  }
  return {
    tier: 'desktop-high',
    dpr: [1, 1.75],
    particleCount: 380,
    allowPostProcessing: false,
    ringSegments: 96,
  };
}

export function supportsWebGL2(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGL2RenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export function prefersReducedMotionMedia(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function disposeTree(root: Object3D): void {
  root.traverse((obj) => {
    const geo = (obj as { geometry?: BufferGeometry }).geometry;
    if (geo) geo.dispose();
    const mat = (obj as { material?: Material | Material[] }).material;
    if (mat) {
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else {
        mat.dispose();
      }
    }
  });
}

/** Deterministic PRNG (Mulberry32) so procedural 3D scenes stay SSR/test reproducible. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
