'use client';

import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EngineerAvatarProps {
  reducedMotion?: boolean;
  startTimeRef: React.RefObject<number>;
}

const PORTRAIT_WIDTH = 2.7;
const PORTRAIT_HEIGHT = 3.6; // Exact 3:4 (864x1152) full-body studio portrait ratio

/**
 * Creative 3D holographic portrait monolith featuring the engineer's real photo
 * framed with layered depth, neon rim edges, corner brackets, and floor projection rings.
 */
export function EngineerAvatar({ reducedMotion = false, startTimeRef }: EngineerAvatarProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const haloRef = useRef<THREE.Mesh | null>(null);
  const outerRingRef = useRef<THREE.Mesh | null>(null);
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
      `${basePath}/portrait-3d.jpg`,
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
      () => {
        // Keep sleek dark monolith backing gracefully if texture fails to load
      },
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
      groupRef.current.scale.setScalar(0.92 + easedEnter * 0.08);
      if (!reducedMotion) {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const targetY = 0.22 + Math.sin(state.clock.elapsedTime * 0.85) * 0.06 - (1 - easedEnter) * 0.25;
        const targetRotY = -0.14 + px * 0.12 + Math.sin(state.clock.elapsedTime * 0.4) * 0.03;
        const targetRotX = -py * 0.07;

        groupRef.current.position.y += (targetY - groupRef.current.position.y) * Math.min(1, dt * 6);
        groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, dt * 5);
        groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, dt * 5);
      }
    }
    if (haloRef.current && !reducedMotion) {
      haloRef.current.rotation.z += dt * 0.34;
    }
    if (outerRingRef.current && !reducedMotion) {
      outerRingRef.current.rotation.z -= dt * 0.2;
    }
  });

  const frameW = PORTRAIT_WIDTH + 0.18;
  const frameH = PORTRAIT_HEIGHT + 0.18;
  const hw = frameW / 2;
  const hh = frameH / 2;

  return (
    <group ref={groupRef} position={[1.55, 0.22, 0.12]} rotation={[0, -0.14, 0]}>
      {/* Soft architectural studio halo behind portrait */}
      <mesh position={[0, 0, -0.26]}>
        <planeGeometry args={[frameW + 0.52, frameH + 0.52]} />
        <meshBasicMaterial color="#0284c7" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>

      {/* Secondary offset indigo wireframe frame (layered motion-poster depth) */}
      <mesh position={[-0.18, -0.14, -0.18]}>
        <boxGeometry args={[frameW, frameH, 0.02]} />
        <meshBasicMaterial color="#4f46e5" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Frosted brushed aluminum studio monolith slab */}
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[frameW, frameH, 0.11]} />
        <meshStandardMaterial
          color="#e2e8f0"
          metalness={0.35}
          roughness={0.28}
          emissive="#0284c7"
          emissiveIntensity={0.04}
        />
      </mesh>

      {/* Crisp portrait photo layer */}
      <mesh position={[0, 0, 0.006]}>
        <planeGeometry args={[PORTRAIT_WIDTH, PORTRAIT_HEIGHT]} />
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#cbd5e1" emissive="#0284c7" emissiveIntensity={0.08} />
        )}
      </mesh>

      {/* Crisp electric-blue hairline bezel */}
      <mesh position={[0, 0, 0.022]}>
        <boxGeometry args={[PORTRAIT_WIDTH + 0.04, PORTRAIT_HEIGHT + 0.04, 0.015]} />
        <meshBasicMaterial color="#0284c7" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Precision corner brackets (emerald & electric blue) */}
      {([
        [-hw, hh],
        [hw, hh],
        [-hw, -hh],
        [hw, -hh],
      ] as [number, number][]).map(([cx, cy], idx) => (
        <mesh key={idx} position={[cx, cy, 0.06]}>
          <boxGeometry args={[0.18, 0.18, 0.045]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#059669' : '#0284c7'} />
        </mesh>
      ))}

      {/* Minimal vertical studio accent rail */}
      <mesh position={[hw + 0.14, 0, 0.02]}>
        <boxGeometry args={[0.045, 1.4, 0.045]} />
        <meshBasicMaterial color="#059669" />
      </mesh>

      {/* Architectural projection rings beneath full-size portrait */}
      <mesh ref={haloRef} position={[0, -1.96, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.42, 1.52, 48]} />
        <meshBasicMaterial color="#0284c7" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={outerRingRef} position={[0, -1.98, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.88, 1.94, 64]} />
        <meshBasicMaterial color="#059669" transparent opacity={0.32} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
