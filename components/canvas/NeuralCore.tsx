'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seededRandom } from '@/lib/performance';

interface NeuralCoreProps {
  particleCount?: number;
  reducedMotion?: boolean;
  startTimeRef: React.RefObject<number>;
}

export function NeuralCore({
  particleCount = 120,
  reducedMotion = false,
  startTimeRef,
}: NeuralCoreProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const innerRef = useRef<THREE.Mesh | null>(null);
  const shellRef = useRef<THREE.Mesh | null>(null);
  const pulsesRef = useRef<THREE.InstancedMesh | null>(null);

  const { nodePositions, lineGeo } = useMemo(() => {
    const rng = seededRandom(4242);
    const nodes: THREE.Vector3[] = [];
    const nodeCount = 26;
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 0.62 + rng() * 0.42;
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta),
        ),
      );
    }

    const verts: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = nodes[i]!.distanceTo(nodes[j]!);
        if (d < 0.88) {
          verts.push(
            nodes[i]!.x,
            nodes[i]!.y,
            nodes[i]!.z,
            nodes[j]!.x,
            nodes[j]!.y,
            nodes[j]!.z,
          );
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));

    return { nodePositions: nodes, lineGeo: geo };
  }, []);

  const pulseSeeds = useMemo(() => {
    const rng = seededRandom(8484);
    return Array.from({ length: Math.min(particleCount, 120) }, () => ({
      radius: 1.4 + rng() * 1.4,
      speed: 0.25 + rng() * 0.5,
      offset: rng() * Math.PI * 2,
      tilt: (rng() - 0.5) * 1.8,
      colorType: rng(),
    }));
  }, [particleCount]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
    };
  }, [lineGeo]);

  const tmpMatrix = useMemo(() => new THREE.Matrix4(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpQuat = useMemo(() => new THREE.Quaternion(), []);
  const tmpScale = useMemo(() => new THREE.Vector3(), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, rawDelta) => {
    const dt = Math.max(0, Math.min(rawDelta, 0.1));
    const elapsed = state.clock.elapsedTime - (startTimeRef.current ?? 0);
    // 0 -> 1.2s connect, 1.2 -> 2.5s light up, 4s+ calm
    const bootScale = reducedMotion ? 1 : Math.min(1, Math.max(0.15, elapsed / 1.5));

    if (groupRef.current) {
      groupRef.current.scale.setScalar(bootScale);
      if (!reducedMotion) {
        groupRef.current.rotation.y += dt * 0.22;
      }
    }
    if (innerRef.current && !reducedMotion) {
      innerRef.current.rotation.x -= dt * 0.35;
      innerRef.current.rotation.z += dt * 0.18;
    }
    if (shellRef.current && !reducedMotion) {
      shellRef.current.rotation.y -= dt * 0.14;
    }

    if (pulsesRef.current) {
      const t = reducedMotion ? 0 : state.clock.elapsedTime;
      for (let i = 0; i < pulseSeeds.length; i++) {
        const s = pulseSeeds[i]!;
        const angle = s.offset + t * s.speed;
        tmpPos.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.3 + s.tilt) * 0.65,
          Math.sin(angle) * s.radius,
        );
        const sc = 0.75 + Math.sin(t * 2 + s.offset) * 0.25;
        tmpScale.set(sc, sc, sc);
        tmpMatrix.compose(tmpPos, tmpQuat, tmpScale);
        pulsesRef.current.setMatrixAt(i, tmpMatrix);

        if (s.colorType > 0.8) {
          tmpColor.setHex(0xc7ff2e); // Signal lime spark
        } else if (s.colorType > 0.45) {
          tmpColor.setHex(0x43e6ff); // Intelligence cyan
        } else {
          tmpColor.setHex(0x1d9bff); // Electric blue
        }
        pulsesRef.current.setColorAt(i, tmpColor);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
      if (pulsesRef.current.instanceColor) {
        pulsesRef.current.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={groupRef} position={[2.25, 0.35, 0.25]}>
      {/* Transparent faceted AI core shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.18, 1]} />
        <meshStandardMaterial
          color="#1D9BFF"
          emissive="#1D9BFF"
          emissiveIntensity={0.28}
          transparent
          opacity={0.14}
          roughness={0.15}
          metalness={0.6}
          wireframe={false}
          depthWrite={false}
        />
      </mesh>

      {/* Outer crisp technical wireframe cage */}
      <mesh>
        <icosahedronGeometry args={[1.22, 1]} />
        <meshBasicMaterial color="#43E6FF" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Illuminated inner octahedral intelligence nucleus */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#43E6FF"
          emissive="#1D9BFF"
          emissiveIntensity={1.2}
          roughness={0.18}
          metalness={0.4}
        />
      </mesh>

      {/* Neural lattice edges */}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#43E6FF" transparent opacity={0.45} />
      </lineSegments>

      {/* Neural node spheres */}
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.042, 8, 8]} />
          <meshBasicMaterial color={idx % 5 === 0 ? '#C7FF2E' : idx % 3 === 0 ? '#7657FF' : '#43E6FF'} />
        </mesh>
      ))}

      {/* Orbiting instanced neural signal particles */}
      <instancedMesh ref={pulsesRef} args={[undefined, undefined, pulseSeeds.length]}>
        <sphereGeometry args={[0.025, 6, 6]} />
        <meshBasicMaterial />
      </instancedMesh>
    </group>
  );
}
