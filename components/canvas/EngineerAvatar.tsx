'use client';

import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EngineerAvatarProps {
  reducedMotion?: boolean;
  startTimeRef: React.RefObject<number>;
}

const PORTRAIT_HEIGHT = 3.55;
const PORTRAIT_WIDTH = PORTRAIT_HEIGHT * (800 / 904);

/**
 * Clean, sculptural 3D portrait monolith featuring Vijay's approved portrait
 * completely unobstructed (zero wireframes or diagonal lines across the face).
 */
export function EngineerAvatar({ reducedMotion = false, startTimeRef }: EngineerAvatarProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    const loader = new THREE.TextureLoader();
    let active = true;
    let loadedTex: THREE.Texture | null = null;

    loader.load(
      `${basePath}/portrait.jpg`,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        loadedTex = tex;
        setTexture(tex);
      },
      undefined,
      () => {},
    );

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, []);

  useFrame((state, rawDelta) => {
    const dt = Math.max(0, Math.min(rawDelta, 0.1));
    const elapsed = state.clock.elapsedTime - (startTimeRef.current ?? 0);
    const enter = reducedMotion ? 1 : Math.min(1, Math.max(0, elapsed / 0.95));
    const easedEnter = 1 - Math.pow(1 - enter, 3);

    if (groupRef.current) {
      groupRef.current.scale.setScalar(0.94 + easedEnter * 0.06);
      if (!reducedMotion) {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const targetY =
          0.12 + Math.sin(state.clock.elapsedTime * 0.85) * 0.06 - (1 - easedEnter) * 0.22;
        const targetRotY = -0.1 + px * 0.16 + Math.sin(state.clock.elapsedTime * 0.4) * 0.025;
        const targetRotX = -py * 0.09;

        groupRef.current.position.y +=
          (targetY - groupRef.current.position.y) * Math.min(1, dt * 6);
        groupRef.current.rotation.y +=
          (targetRotY - groupRef.current.rotation.y) * Math.min(1, dt * 5);
        groupRef.current.rotation.x +=
          (targetRotX - groupRef.current.rotation.x) * Math.min(1, dt * 5);
      }
    }
  });

  const frameW = PORTRAIT_WIDTH + 0.22;
  const frameH = PORTRAIT_HEIGHT + 0.22;

  return (
    <group ref={groupRef} position={[0, 0.12, 0.1]} rotation={[0, -0.1, 0]}>
      {/* Deep offset navy architectural shadow slab behind portrait */}
      <mesh position={[0.16, -0.16, -0.34]}>
        <boxGeometry args={[frameW, frameH, 0.08]} />
        <meshStandardMaterial color="#121a2e" metalness={0.25} roughness={0.65} />
      </mesh>

      {/* Warm cream matte monolith body */}
      <mesh position={[0, 0, -0.09]}>
        <boxGeometry args={[frameW, frameH, 0.16]} />
        <meshStandardMaterial color="#fbf8f2" metalness={0.08} roughness={0.42} />
      </mesh>

      {/* Fine recessed brass/gold trim border behind photo plane */}
      <mesh position={[0, 0, -0.005]}>
        <planeGeometry args={[PORTRAIT_WIDTH + 0.06, PORTRAIT_HEIGHT + 0.06]} />
        <meshStandardMaterial color="#957852" metalness={0.55} roughness={0.35} />
      </mesh>

      {/* Completely unobstructed approved portrait plane */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[PORTRAIT_WIDTH, PORTRAIT_HEIGHT]} />
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#efe8db" roughness={0.8} />
        )}
      </mesh>

      {/* Subtle architectural plinth shadow ring below monolith */}
      <mesh position={[0, -2.05, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.25, 1.32, 64]} />
        <meshBasicMaterial color="#121a2e" transparent opacity={0.14} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
