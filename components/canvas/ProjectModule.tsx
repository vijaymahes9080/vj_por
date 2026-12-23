'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ProjectRecord } from '@/data/projects';
import { supportsWebGL2 } from '@/lib/performance';
import { CanvasErrorBoundary } from '@/components/canvas/CanvasErrorBoundary';

const COLOR_MAP = {
  electric: '#1D9BFF',
  cyan: '#43E6FF',
  lime: '#C7FF2E',
  violet: '#7657FF',
} as const;

function MonolithMesh({
  accent,
  reducedMotion,
}: {
  accent: string;
  reducedMotion: boolean;
}) {
  const topRef = useRef<THREE.Mesh | null>(null);
  const botRef = useRef<THREE.Mesh | null>(null);
  const grpRef = useRef<THREE.Group | null>(null);

  useFrame((state, rawDelta) => {
    const dt = Math.max(0, Math.min(rawDelta, 0.1));
    if (topRef.current) topRef.current.position.y += (0.34 - topRef.current.position.y) * Math.min(1, dt * 8);
    if (botRef.current) botRef.current.position.y += (-0.34 - botRef.current.position.y) * Math.min(1, dt * 8);
    if (grpRef.current && !reducedMotion) {
      grpRef.current.rotation.y += dt * 0.85;
      grpRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.08 + 0.24;
    }
  });

  return (
    <group ref={grpRef}>
      <mesh ref={topRef} position={[0, 0.18, 0]}>
        <boxGeometry args={[2.1, 0.08, 1.35]} />
        <meshStandardMaterial color="#11151b" emissive={accent} emissiveIntensity={0.55} metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.95, 0.06, 1.2]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.85} />
      </mesh>
      <mesh ref={botRef} position={[0, -0.18, 0]}>
        <boxGeometry args={[2.1, 0.08, 1.35]} />
        <meshStandardMaterial color="#0b0d10" emissive="#43E6FF" emissiveIntensity={0.18} metalness={0.65} roughness={0.35} />
      </mesh>
    </group>
  );
}

function StaticMonolith({ accent }: { accent: string }) {
  return (
    <div className="relative flex items-center justify-center" aria-hidden="true">
      <svg width="164" height="96" viewBox="0 0 164 96" fill="none">
        <polygon points="82,42 140,62 82,82 24,62" fill="#0B0D10" stroke="#43E6FF" strokeOpacity="0.45" strokeWidth="1.2" />
        <polygon points="82,28 140,48 82,68 24,48" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 3" />
        <polygon points="82,14 140,34 82,54 24,34" fill="#11151B" stroke={accent} strokeWidth="1.5" />
        <circle cx="82" cy="34" r="4" fill={accent} />
      </svg>
    </div>
  );
}

interface ProjectModuleProps {
  project: ProjectRecord;
  reducedMotion?: boolean;
  onSelect: () => void;
}

export function ProjectModule({
  project,
  reducedMotion = false,
  onSelect,
}: ProjectModuleProps) {
  const [hovered, setHovered] = useState(false);
  const [canWebGL, setCanWebGL] = useState(true);
  const accent = COLOR_MAP[project.moduleColor];

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => {
        if (supportsWebGL2()) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Inspect ${project.title} architecture module`}
      className="relative flex h-36 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-line bg-void text-left transition-colors hover:border-cyan/60 focus-visible:outline-2 focus-visible:outline-lime"
    >
      {hovered && canWebGL ? (
        <CanvasErrorBoundary fallback={<StaticMonolith accent={accent} />}>
          <div className="h-full w-full" aria-hidden="true">
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.9, 3.3], fov: 36 }}
              gl={{ antialias: true, alpha: true }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener(
                  'webglcontextlost',
                  (e) => {
                    e.preventDefault();
                    setCanWebGL(false);
                  },
                  { once: true },
                );
              }}
            >
              <ambientLight intensity={0.5} />
              <pointLight position={[3, 3, 3]} intensity={18} color={accent} />
              <MonolithMesh accent={accent} reducedMotion={reducedMotion} />
            </Canvas>
          </div>
        </CanvasErrorBoundary>
      ) : (
        <StaticMonolith accent={accent} />
      )}

      <span className="pointer-events-none absolute left-2.5 top-2.5 font-mono text-[10px] tracking-[0.12em] text-muted">
        {project.code}
      </span>
      <span className="pointer-events-none absolute bottom-2 right-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-cyan">
        {hovered && canWebGL ? 'Layers expanded' : 'Hover 3D · Inspect'}
      </span>
    </button>
  );
}
