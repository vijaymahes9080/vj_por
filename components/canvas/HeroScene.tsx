'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO } from '@/data/portfolio';
import { NeuralCore } from '@/components/canvas/NeuralCore';
import { EngineerAvatar } from '@/components/canvas/EngineerAvatar';
import { DataRings } from '@/components/canvas/DataRings';
import { lerp } from '@/lib/animations';
import { useLabStore } from '@/lib/store';

interface HeroSceneProps {
  particleCount: number;
  ringSegments: number;
  reducedMotion: boolean;
  liteMode: boolean;
}

export function HeroScene({
  particleCount,
  ringSegments,
  reducedMotion,
  liteMode,
}: HeroSceneProps) {
  const startTimeRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const keyLightRef = useRef<THREE.PointLight | null>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, rawDelta) => {
    const dt = Math.max(0, Math.min(rawDelta, 0.1));
    if (startTimeRef.current === 0) {
      startTimeRef.current = state.clock.elapsedTime;
    }

    const px = reducedMotion ? 0 : pointerRef.current.x;
    const py = reducedMotion ? 0 : pointerRef.current.y;
    const scrollProgress = useLabStore.getState().scrollProgress;
    const depthOffset = reducedMotion ? 0 : Math.min(scrollProgress, 0.45) * 4.2;

    const targetX = px * 0.85;
    const targetY = 0.75 + py * 0.45 + depthOffset * 0.18;
    const targetZ = 8.4 - depthOffset;

    const cam = state.camera;
    cam.position.x = lerp(cam.position.x, targetX, Math.min(1, dt * 3));
    cam.position.y = lerp(cam.position.y, targetY, Math.min(1, dt * 3));
    cam.position.z = lerp(cam.position.z, targetZ, Math.min(1, dt * 3));
    cam.lookAt(0, 0.15, 0);

    if (keyLightRef.current) {
      keyLightRef.current.position.x = lerp(keyLightRef.current.position.x, px * 4, Math.min(1, dt * 4));
      keyLightRef.current.position.y = lerp(keyLightRef.current.position.y, 2.5 + py * 2, Math.min(1, dt * 4));
    }
  });

  return (
    <>
      <color attach="background" args={['#f8fafc']} />
      <fog attach="fog" args={['#f8fafc', 10, 24]} />

      {/* Clean light-studio lighting rig */}
      <ambientLight intensity={0.95} />
      <directionalLight position={[6, 8, 5]} intensity={1.25} color="#ffffff" />
      <pointLight ref={keyLightRef} position={[2, 2.5, 4]} intensity={14} distance={14} color="#0284c7" />
      <pointLight position={[-4, 1.5, -2]} intensity={8} distance={12} color="#6366f1" />
      <pointLight position={[3, -1, 2]} intensity={6} distance={10} color="#10b981" />

      <Environment resolution={128} frames={1}>
        <Lightformer intensity={1.8} position={[0, 6, 2]} scale={[12, 4, 1]} color="#e0f2fe" />
        <Lightformer intensity={1.2} position={[-6, 3, -4]} scale={[6, 6, 1]} color="#ede9fe" />
        <Lightformer intensity={0.8} position={[6, 2, 4]} scale={[5, 5, 1]} color="#d1fae5" />
      </Environment>

      {/* Hero studio centerpieces */}
      <EngineerAvatar reducedMotion={reducedMotion} startTimeRef={startTimeRef} />
      <NeuralCore
        particleCount={particleCount}
        reducedMotion={reducedMotion}
        startTimeRef={startTimeRef}
      />
      <DataRings
        labels={PORTFOLIO.hero.rings}
        segments={ringSegments}
        reducedMotion={reducedMotion}
        showLabels={!liteMode}
      />

      {/* Subtle architectural light-studio floor grid */}
      <gridHelper
        args={[28, 28, '#93c5fd', '#e2e8f0']}
        position={[0, -1.62, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.64, 0]}>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} metalness={0.02} />
      </mesh>
    </>
  );
}
