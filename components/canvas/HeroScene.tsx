'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { EngineerAvatar } from '@/components/canvas/EngineerAvatar';
import { lerp } from '@/lib/animations';
import { useLabStore } from '@/lib/store';

interface HeroSceneProps {
  particleCount: number;
  ringSegments: number;
  reducedMotion: boolean;
  liteMode: boolean;
}

export function HeroScene({ ringSegments, reducedMotion, liteMode }: HeroSceneProps) {
  const startTimeRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);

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
    const depthOffset = reducedMotion ? 0 : Math.min(scrollProgress, 0.4) * 2.4;

    const targetX = px * 0.55;
    const targetY = 0.28 + py * 0.28 + depthOffset * 0.1;
    const targetZ = 7.6 - depthOffset * 0.6;

    const cam = state.camera;
    cam.position.x = lerp(cam.position.x, targetX, Math.min(1, dt * 3));
    cam.position.y = lerp(cam.position.y, targetY, Math.min(1, dt * 3));
    cam.position.z = lerp(cam.position.z, targetZ, Math.min(1, dt * 3));
    cam.lookAt(0, 0.08, 0);

    if (keyLightRef.current) {
      keyLightRef.current.position.x = lerp(
        keyLightRef.current.position.x,
        4 + px * 2,
        Math.min(1, dt * 4),
      );
    }
  });

  return (
    <>
      <color attach="background" args={['#f4efe6']} />
      <fog attach="fog" args={['#f4efe6', 11, 24]} />

      <ambientLight intensity={1.05} color="#fbf8f2" />
      <directionalLight ref={keyLightRef} position={[4, 7, 6]} intensity={1.35} color="#fffaf0" />
      <directionalLight position={[-5, 3, -3]} intensity={0.6} color="#dfe6f0" />

      <Environment resolution={128} frames={1}>
        <Lightformer intensity={1.6} position={[0, 6, 4]} scale={[12, 4, 1]} color="#fbf8f2" />
        <Lightformer intensity={1.0} position={[-6, 3, -4]} scale={[6, 6, 1]} color="#efe8db" />
        <Lightformer intensity={0.7} position={[6, 2, 2]} scale={[5, 5, 1]} color="#e8e1d4" />
      </Environment>

      <EngineerAvatar reducedMotion={reducedMotion} startTimeRef={startTimeRef} />

      {/* Delicate architectural orbital arcs strictly behind the portrait */}
      {!liteMode ? (
        <group position={[0, 0.1, -1.25]} rotation={[0.25, -0.22, -0.32]}>
          <mesh>
            <torusGeometry args={[2.55, 0.012, 10, Math.max(72, ringSegments)]} />
            <meshStandardMaterial color="#121a2e" metalness={0.45} roughness={0.35} />
          </mesh>
          <mesh>
            <torusGeometry args={[2.86, 0.008, 10, Math.max(72, ringSegments)]} />
            <meshStandardMaterial color="#957852" metalness={0.55} roughness={0.35} />
          </mesh>
          <mesh position={[2.55 * Math.cos(0.75), 2.55 * Math.sin(0.75), 0]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#121a2e" metalness={0.55} roughness={0.25} />
          </mesh>
          <mesh position={[2.86 * Math.cos(3.7), 2.86 * Math.sin(3.7), 0]}>
            <sphereGeometry args={[0.065, 24, 24]} />
            <meshStandardMaterial color="#957852" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      ) : null}
    </>
  );
}
