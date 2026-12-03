import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

const CORE_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    float wave = sin(position.x * 2.8 + uTime * 1.1) * cos(position.y * 2.8 - uTime * 0.9) * 0.085
               + sin(position.z * 3.6 - uTime * 1.3) * 0.045;
    vWave = wave;
    vec3 displaced = position + normal * wave;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.4);

    vec3 deepVoid = vec3(0.03, 0.06, 0.14);
    vec3 electricBlue = vec3(0.22, 0.74, 0.97);
    vec3 violet = vec3(0.55, 0.36, 0.96);

    float mixVal = clamp(vWave * 5.0 + 0.5, 0.0, 1.0);
    vec3 col = mix(deepVoid, electricBlue, 0.35 + mixVal * 0.45);
    col = mix(col, violet, fresnel * 0.75);
    col += fresnel * electricBlue * 0.95;

    gl_FragColor = vec4(col, 0.94);
  }
`;

const STAR_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aRandomness;
  varying float vAlpha;
  varying float vHue;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * (0.2 + aRandomness.x * 0.25) + aRandomness.y * 6.283) * 0.18;
    pos.x += cos(uTime * (0.15 + aRandomness.z * 0.25) + aRandomness.x * 6.283) * 0.14;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((14.0 + aRandomness.z * 16.0) * uPixelRatio / max(-mvPos.z, 1.0), 1.5, 8.0);
    vAlpha = smoothstep(26.0, 3.0, -mvPos.z) * (0.35 + aRandomness.y * 0.55);
    vHue = aRandomness.x;
  }
`;

const STAR_FRAG = /* glsl */ `
  varying float vAlpha;
  varying float vHue;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, d);
    vec3 c1 = vec3(0.22, 0.74, 0.97);
    vec3 c2 = vec3(0.55, 0.36, 0.96);
    gl_FragColor = vec4(mix(c1, c2, vHue), glow * vAlpha);
  }
`;

function UniverseCore({ reducedMotion }: { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const { pointer, camera } = useThree();

  const coreUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const starUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1 },
    }),
    []
  );

  const starGeo = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    const rand = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = 4.2 + ((i * 79) % 100) * 0.12;
      const theta = i * 2.3999632;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = r * Math.cos(phi) * 0.72;
      pos[i3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 2.0;

      rand[i3] = (i % 19) / 19;
      rand[i3 + 1] = ((i * 31) % 23) / 23;
      rand[i3 + 2] = ((i * 13) % 17) / 17;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aRandomness', new THREE.BufferAttribute(rand, 3));
    return geo;
  }, []);

  const monolithData = useMemo(() => {
    const items: { radius: number; speed: number; yOffset: number; phase: number; scale: number }[] = [];
    for (let i = 0; i < 24; i++) {
      items.push({
        radius: 3.1 + (i % 5) * 0.65,
        speed: (0.12 + (i % 4) * 0.04) * (i % 2 === 0 ? 1 : -1),
        yOffset: ((i % 7) - 3) * 0.55,
        phase: (i / 24) * Math.PI * 2,
        scale: 0.09 + (i % 3) * 0.05,
      });
    }
    return items;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const camTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    coreUniforms.uTime.value = t;
    starUniforms.uTime.value = t;

    if (!reducedMotion) {
      if (coreRef.current) coreRef.current.rotation.y = t * 0.12;
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z = t * 0.22;
        ring1Ref.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.3) * 0.08;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.y = t * -0.18;
        ring2Ref.current.rotation.z = t * 0.14;
      }
    }

    if (instancedRef.current) {
      for (let i = 0; i < monolithData.length; i++) {
        const m = monolithData[i];
        const a = m.phase + t * m.speed;
        dummy.position.set(
          Math.cos(a) * m.radius + 1.4,
          m.yOffset + Math.sin(t * 0.6 + m.phase) * 0.18,
          Math.sin(a) * m.radius - 1.2
        );
        dummy.rotation.set(t * 0.3 + m.phase, t * 0.4 + m.phase, 0);
        dummy.scale.setScalar(m.scale);
        dummy.updateMatrix();
        instancedRef.current.setMatrixAt(i, dummy.matrix);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }

    // Subtle mouse-responsive camera parallax
    if (!reducedMotion) {
      camTarget.set(pointer.x * 0.65, pointer.y * 0.4, 7.2);
      camera.position.lerp(camTarget, 0.04);
      camera.lookAt(0.75, 0, 0);
    }
  });

  return (
    <group position={[1.4, 0, -0.5]}>
      <points geometry={starGeo}>
        <shaderMaterial
          vertexShader={STAR_VERT}
          fragmentShader={STAR_FRAG}
          uniforms={starUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh ref={coreRef}>
        <sphereGeometry args={[1.15, 48, 48]} />
        <shaderMaterial vertexShader={CORE_VERT} fragmentShader={CORE_FRAG} uniforms={coreUniforms} transparent />
      </mesh>

      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.75, 0.015, 12, 96]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.48} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI * 0.25, Math.PI * 0.3, 0]}>
        <torusGeometry args={[2.18, 0.012, 12, 96]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <instancedMesh ref={instancedRef} args={[undefined, undefined, monolithData.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#38bdf8" emissive="#8b5cf6" emissiveIntensity={0.45} metalness={0.75} roughness={0.2} />
      </instancedMesh>
    </group>
  );
}

export default function HeroUniverseCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 -z-0 pointer-events-none">
      <Canvas
        dpr={[1, isDesktop ? 2 : 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 46 }}
        frameloop={inView ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fogExp2 attach="fog" args={['#04060d', 0.05]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 6, 5]} intensity={1.6} color="#38bdf8" />
        <directionalLight position={[-5, -4, -3]} intensity={1.1} color="#8b5cf6" />
        <UniverseCore reducedMotion={reducedMotion} />
        {isDesktop && !reducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom luminanceThreshold={0.45} mipmapBlur intensity={0.55} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
