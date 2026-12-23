'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EngineerAvatarProps {
  reducedMotion?: boolean;
  startTimeRef: React.RefObject<number>;
}

/**
 * Neutral, faceless, gender-free geometric digital engineer hologram.
 * Pure procedural Three.js geometry — zero photos, zero face features, 0 KB download.
 */
export function EngineerAvatar({ reducedMotion = false, startTimeRef }: EngineerAvatarProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const haloRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, rawDelta) => {
    const dt = Math.max(0, Math.min(rawDelta, 0.1));
    const elapsed = state.clock.elapsedTime - (startTimeRef.current ?? 0);
    // Visible smoothly between 2.0s–3.5s
    const opacityTarget = reducedMotion ? 1 : Math.min(1, Math.max(0, (elapsed - 0.6) / 1.4));

    if (groupRef.current) {
      groupRef.current.scale.setScalar(0.88 + opacityTarget * 0.12);
      if (!reducedMotion) {
        groupRef.current.position.y = -0.35 + Math.sin(state.clock.elapsedTime * 0.9) * 0.06;
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.14;
      }
    }
    if (haloRef.current && !reducedMotion) {
      haloRef.current.rotation.z += dt * 0.35;
    }
  });

  const holoMatProps = {
    color: '#0B0D10',
    emissive: '#1D9BFF',
    emissiveIntensity: 0.25,
    metalness: 0.8,
    roughness: 0.28,
    transparent: true,
    opacity: 0.88,
  };

  return (
    <group ref={groupRef} position={[0.25, -0.35, -0.55]}>
      {/* Faceless beveled head / visor monolith */}
      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.26, 0.22, 0.56, 6]} />
        <meshStandardMaterial {...holoMatProps} />
      </mesh>
      <mesh position={[0, 1.5, 0.2]}>
        <boxGeometry args={[0.38, 0.09, 0.08]} />
        <meshBasicMaterial color="#43E6FF" />
      </mesh>
      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.275, 0.235, 0.58, 6]} />
        <meshBasicMaterial color="#1D9BFF" wireframe transparent opacity={0.38} />
      </mesh>

      {/* Neck connector */}
      <mesh position={[0, 1.08, 0]}>
        <cylinderGeometry args={[0.09, 0.13, 0.26, 8]} />
        <meshStandardMaterial color="#1E293B" emissive="#43E6FF" emissiveIntensity={0.25} roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Geometric shoulder & upper torso chassis */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.58, 0.36, 1.08, 6]} />
        <meshStandardMaterial {...holoMatProps} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.6, 0.38, 1.1, 6]} />
        <meshBasicMaterial color="#43E6FF" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Chest signal node (Signal Lime focal heartbeat) */}
      <mesh position={[0, 0.56, 0.42]}>
        <octahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial color="#C7FF2E" emissive="#C7FF2E" emissiveIntensity={1.1} />
      </mesh>

      {/* Shoulder pylons */}
      <mesh position={[-0.72, 0.68, 0]} rotation={[0, 0, 0.18]}>
        <boxGeometry args={[0.22, 0.66, 0.28]} />
        <meshStandardMaterial {...holoMatProps} />
      </mesh>
      <mesh position={[0.72, 0.68, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.22, 0.66, 0.28]} />
        <meshStandardMaterial {...holoMatProps} />
      </mesh>

      {/* Lower core plinth fading into floor grid */}
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.34, 0.22, 0.72, 6]} />
        <meshStandardMaterial
          color="#0B0D10"
          emissive="#7657FF"
          emissiveIntensity={0.18}
          transparent
          opacity={0.7}
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>

      {/* Hologram projection ring on floor */}
      <mesh ref={haloRef} position={[0, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 1.0, 48]} />
        <meshBasicMaterial color="#43E6FF" transparent opacity={0.48} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.28, 1.31, 64]} />
        <meshBasicMaterial color="#C7FF2E" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
