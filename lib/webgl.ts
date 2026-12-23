import type { Object3D, Material, BufferGeometry } from 'three';
import type { AccentTone } from '@/lib/types';

export type ShadingMode = 'final' | 'clay' | 'wireframe';

export const TONE_HEX: Record<AccentTone, number> = {
  blue: 0x2563eb,
  violet: 0x7c3aed,
  emerald: 0x059669,
  slate: 0x64748b,
};

export const TONE_HEX_DARK: Record<AccentTone, number> = {
  blue: 0x60a5fa,
  violet: 0xa78bfa,
  emerald: 0x34d399,
  slate: 0x94a3b8,
};

export function supportsWebGL(): boolean {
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

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function disposeMaterial(material: Material | Material[]): void {
  const list = Array.isArray(material) ? material : [material];
  for (const mat of list) {
    mat.dispose();
  }
}

export function disposeObjectTree(root: Object3D): void {
  root.traverse((child) => {
    const withGeo = child as { geometry?: BufferGeometry };
    if (withGeo.geometry) {
      withGeo.geometry.dispose();
    }
    const withMat = child as { material?: Material | Material[] };
    if (withMat.material) {
      disposeMaterial(withMat.material);
    }
  });
}

export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number,
): {
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
} {
  const r = Math.min(radius, width / 2, height / 2);
  return { x: -width / 2, y: -height / 2, w: width, h: height, r };
}
