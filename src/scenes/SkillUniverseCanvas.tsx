import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_CATEGORIES, SKILLS, SkillCategory, SkillNode } from '../data/skills';

interface SkillSceneProps {
  activeCategory: SkillCategory | 'All';
  selectedSkill: SkillNode | null;
  onSelectSkill: (skill: SkillNode) => void;
  reducedMotion: boolean;
}

function ConstellationContent({ activeCategory, selectedSkill, onSelectSkill, reducedMotion }: SkillSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.06;
    }
  });

  const relationLines = useMemo(() => {
    if (!selectedSkill) return [];
    const lines: { start: [number, number, number]; end: [number, number, number]; color: string }[] = [];
    selectedSkill.relations.forEach((relName) => {
      const target = SKILLS.find((s) => s.name.toLowerCase() === relName.toLowerCase());
      if (target) {
        lines.push({ start: selectedSkill.position, end: target.position, color: selectedSkill.color });
      }
    });
    return lines;
  }, [selectedSkill]);

  return (
    <group ref={groupRef}>
      {SKILL_CATEGORIES.map((cat, idx) => (
        <mesh key={cat.name} rotation={[Math.PI * (0.35 + idx * 0.08), idx * 0.4, 0]}>
          <torusGeometry args={[cat.ringRadius, 0.008, 8, 96]} />
          <meshBasicMaterial
            color={cat.color}
            transparent
            opacity={activeCategory === 'All' || activeCategory === cat.name ? 0.22 : 0.05}
          />
        </mesh>
      ))}

      {relationLines.map((line, i) => (
        <Line key={i} points={[line.start, line.end]} color={line.color} lineWidth={1.6} transparent opacity={0.75} />
      ))}

      {SKILLS.map((skill) => {
        const inCat = activeCategory === 'All' || skill.category === activeCategory;
        const isSelected = selectedSkill?.id === skill.id;
        const isRelated = selectedSkill?.relations.some((r) => r.toLowerCase() === skill.name.toLowerCase()) ?? false;
        const highlighted = isSelected || isRelated;
        const scale = isSelected ? 1.55 : isRelated ? 1.25 : inCat ? 1 : 0.6;

        return (
          <group key={skill.id} position={skill.position}>
            <mesh
              scale={scale}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSkill(skill);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
                onSelectSkill(skill);
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <icosahedronGeometry args={[0.14, 1]} />
              <meshStandardMaterial
                color={skill.color}
                emissive={skill.color}
                emissiveIntensity={highlighted ? 1.2 : inCat ? 0.45 : 0.1}
                transparent
                opacity={inCat || highlighted ? 1 : 0.25}
                metalness={0.5}
                roughness={0.2}
              />
            </mesh>
            {(isSelected || isRelated) && (
              <Html distanceFactor={9} position={[0, 0.28, 0]} center>
                <span className="pointer-events-none whitespace-nowrap rounded-full border border-sky-400/40 bg-void/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white shadow-lg">
                  {skill.name}
                </span>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function SkillUniverseCanvas(props: SkillSceneProps) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, 7.6], fov: 45 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 5]} intensity={1.4} color="#38bdf8" />
      <directionalLight position={[-4, -3, -4]} intensity={1.0} color="#8b5cf6" />
      <ConstellationContent {...props} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!props.reducedMotion} autoRotateSpeed={0.45} />
    </Canvas>
  );
}
