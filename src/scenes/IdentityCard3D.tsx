import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingPrism({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.35;
      outerRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.5;
      innerRef.current.rotation.z = t * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.4;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.35, 0]} />
        <meshStandardMaterial color="#38bdf8" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.82, 0]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#38bdf8" emissiveIntensity={0.45} metalness={0.8} roughness={0.18} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI * 0.35, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.018, 12, 72]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function IdentityCard3D({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.4], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 4]} intensity={1.7} color="#38bdf8" />
      <directionalLight position={[-3, -3, -2]} intensity={1.2} color="#8b5cf6" />
      <FloatingPrism reducedMotion={reducedMotion} />
    </Canvas>
  );
}
