'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface DataRingsProps {
  labels: readonly string[];
  segments?: number;
  reducedMotion?: boolean;
  showLabels?: boolean;
}

const RING_CONFIGS = [
  { radius: 2.35, tiltX: 1.25, tiltZ: 0.22, speed: 0.14, color: '#0284c7', tube: 0.012 },
  { radius: 2.95, tiltX: 1.35, tiltZ: -0.28, speed: -0.1, color: '#0369a1', tube: 0.01 },
  { radius: 3.55, tiltX: 1.18, tiltZ: 0.35, speed: 0.08, color: '#059669', tube: 0.009 },
  { radius: 4.15, tiltX: 1.42, tiltZ: -0.16, speed: -0.06, color: '#4f46e5', tube: 0.008 },
];

export function DataRings({
  labels,
  segments = 80,
  reducedMotion = false,
  showLabels = true,
}: DataRingsProps) {
  const ringRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    const dt = Math.max(0, Math.min(rawDelta, 0.1));
    RING_CONFIGS.forEach((cfg, idx) => {
      const grp = ringRefs.current[idx];
      if (grp) {
        grp.rotation.y += dt * cfg.speed;
      }
    });
  });

  return (
    <group position={[0.1, 0.25, -0.2]}>
      {RING_CONFIGS.map((cfg, idx) => (
        <group
          key={cfg.radius}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          rotation={[cfg.tiltX - Math.PI / 2, 0, cfg.tiltZ]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[cfg.radius, cfg.tube, 8, segments]} />
            <meshBasicMaterial color={cfg.color} transparent opacity={0.42} />
          </mesh>

          {/* Small glowing node marker on ring */}
          <mesh position={[cfg.radius, 0, 0]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color={cfg.color} />
          </mesh>

          {showLabels && labels[idx] ? (
            <Html
              position={[cfg.radius + 0.12, 0, 0]}
              center
              distanceFactor={10}
              style={{ pointerEvents: 'none' }}
            >
              <span className="whitespace-nowrap rounded-full border border-slate-300 bg-white/92 px-2.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.12em] text-slate-900 shadow-sm backdrop-blur-sm">
                {labels[idx]}
              </span>
            </Html>
          ) : null}
        </group>
      ))}
    </group>
  );
}
