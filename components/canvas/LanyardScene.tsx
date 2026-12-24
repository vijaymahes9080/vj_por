'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { BADGE_H, BADGE_W, paintBadgeBack, paintBadgeFront, paintStrapTexture } from './paintBadge';

const CARD_W = 1.65;
const CARD_H = (CARD_W * BADGE_H) / BADGE_W;
const HINGE = 0.14;
const HB = CARD_H + HINGE;
const SEG = 1.05;
const ANCHOR = new THREE.Vector3(0, 3.8, 0);
const GRAVITY = -30;
const DAMPING = 0.978;
const ITER = 10;
const STEP = 1 / 120;
const YAW_K = 24;
const YAW_D = 4.2;
const STRAP_SAMPLES = 28;
const STRAP_HALF_W = 0.11;

interface Particle {
  p: THREE.Vector3;
  prev: THREE.Vector3;
  invMass: number;
}

interface SimState {
  pts: Particle[];
  yaw: number;
  yawVel: number;
  target: number;
  acc: number;
  drag: { offset: THREE.Vector3; pointer: THREE.Vector3 } | null;
}

function makeParticle(x: number, y: number, invMass: number): Particle {
  const p = new THREE.Vector3(x, y, 0);
  return { p, prev: p.clone(), invMass };
}

function createSim(): SimState {
  const hx = ANCHOR.x + 0.28;
  const hy = ANCHOR.y - 0.18;
  const tilt = 0.16;
  return {
    pts: [
      makeParticle(ANCHOR.x, ANCHOR.y, 0),
      makeParticle(ANCHOR.x + 0.09, ANCHOR.y - 0.06, 1),
      makeParticle(ANCHOR.x + 0.18, ANCHOR.y - 0.12, 1),
      makeParticle(hx, hy, 1),
      makeParticle(hx + Math.sin(tilt) * HB, hy - Math.cos(tilt) * HB, 0.55),
    ],
    yaw: 0.45,
    yawVel: 0,
    target: 0,
    acc: 0,
    drag: null,
  };
}

function satisfy(a: Particle, b: Particle, rest: number, tmp: THREE.Vector3, rope = false) {
  const w = a.invMass + b.invMass;
  if (w === 0) return;
  tmp.subVectors(b.p, a.p);
  const d = tmp.length() || 1e-6;
  if (rope && d <= rest) return;
  const diff = (d - rest) / d;
  if (a.invMass) a.p.addScaledVector(tmp, (a.invMass / w) * diff);
  if (b.invMass) b.p.addScaledVector(tmp, -(b.invMass / w) * diff);
}

function useCanvasTexture(
  paint: () => Promise<HTMLCanvasElement> | HTMLCanvasElement,
  repeat = false,
) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    let alive = true;
    let created: THREE.CanvasTexture | null = null;
    Promise.resolve(paint()).then((canvas) => {
      if (!alive) return;
      created = new THREE.CanvasTexture(canvas);
      created.colorSpace = THREE.SRGBColorSpace;
      created.anisotropy = 4;
      if (repeat) {
        created.wrapS = THREE.RepeatWrapping;
        created.wrapT = THREE.RepeatWrapping;
      }
      setTex(created);
    });
    return () => {
      alive = false;
      created?.dispose();
    };
  }, [paint, repeat]);
  return tex;
}

function buildRibbonGeometry(segments: number): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const vertCount = (segments + 1) * 2;
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const v = i / segments;
    uvs[i * 4] = 0;
    uvs[i * 4 + 1] = v * 2.4;
    uvs[i * 4 + 2] = 1;
    uvs[i * 4 + 3] = v * 2.4;
    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function LanyardBody({ flipSignal }: { flipSignal: number }) {
  const { size, camera, gl } = useThree();
  const front = useCanvasTexture(paintBadgeFront);
  const back = useCanvasTexture(paintBadgeBack);
  const strap = useCanvasTexture(paintStrapTexture, true);

  const cardRef = useRef<THREE.Group | null>(null);
  const simRef = useRef<SimState>(createSim());
  const pressRef = useRef<{ t: number; x: number; y: number } | null>(null);
  const detachRef = useRef<(() => void) | null>(null);

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const ribbonGeo = useMemo(() => buildRibbonGeometry(STRAP_SAMPLES), []);
  useEffect(() => () => ribbonGeo.dispose(), [ribbonGeo]);

  useEffect(() => {
    if (flipSignal === 0) return;
    const sim = simRef.current;
    sim.target = sim.target === 0 ? Math.PI : 0;
    sim.yawVel += sim.target ? 5.5 : -5.5;
  }, [flipSignal]);

  const tmp = useMemo(
    () => ({
      v: new THREE.Vector3(),
      up: new THREE.Vector3(),
      tan: new THREE.Vector3(),
      side: new THREE.Vector3(),
      camDir: new THREE.Vector3(0, 0, 1),
      center: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      qYaw: new THREE.Quaternion(),
      yAxis: new THREE.Vector3(0, 1, 0),
      ray: new THREE.Raycaster(),
      plane: new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
      ndc: new THREE.Vector2(),
    }),
    [],
  );

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = 'centripetal';
    return c;
  }, []);

  useEffect(() => {
    document.body.style.cursor = dragging ? 'grabbing' : hovered ? 'grab' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered, dragging]);

  useEffect(() => () => detachRef.current?.(), []);

  const toWorld = (clientX: number, clientY: number, out: THREE.Vector3) => {
    const rect = gl.domElement.getBoundingClientRect();
    tmp.ndc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    tmp.ray.setFromCamera(tmp.ndc, camera);
    return tmp.ray.ray.intersectPlane(tmp.plane, out);
  };

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const sim = simRef.current;
    const b = sim.pts[4]!;
    const pointer = new THREE.Vector3();
    if (!toWorld(e.clientX, e.clientY, pointer)) return;

    sim.drag = { offset: b.p.clone().sub(pointer), pointer };
    b.invMass = 0;
    pressRef.current = { t: performance.now(), x: e.clientX, y: e.clientY };
    setDragging(true);

    const cam = camera as THREE.PerspectiveCamera;
    const halfW =
      Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) *
      cam.position.z *
      (size.width / Math.max(1, size.height));
    const limit = Math.max(0.25, halfW - CARD_W * 0.55);

    const move = (ev: PointerEvent) => {
      if (!sim.drag) return;
      toWorld(ev.clientX, ev.clientY, sim.drag.pointer);
      const x = sim.drag.pointer.x + sim.drag.offset.x;
      if (x > limit) sim.drag.pointer.x = limit - sim.drag.offset.x;
      if (x < -limit) sim.drag.pointer.x = -limit - sim.drag.offset.x;
    };

    const up = (ev: PointerEvent) => {
      detachRef.current?.();
      sim.pts[4]!.invMass = 0.55;
      sim.drag = null;
      setDragging(false);
      const pr = pressRef.current;
      pressRef.current = null;
      if (
        pr &&
        performance.now() - pr.t < 240 &&
        Math.hypot(ev.clientX - pr.x, ev.clientY - pr.y) < 7
      ) {
        sim.target = sim.target === 0 ? Math.PI : 0;
        sim.yawVel += sim.target ? 5.5 : -5.5;
      }
    };

    detachRef.current?.();
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    detachRef.current = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      detachRef.current = null;
    };
  };

  useFrame((_, delta) => {
    const sim = simRef.current;
    const { pts } = sim;
    sim.acc += Math.min(delta, 1 / 20);

    while (sim.acc >= STEP) {
      sim.acc -= STEP;
      for (const pt of pts) {
        if (!pt.invMass) continue;
        tmp.v.subVectors(pt.p, pt.prev).multiplyScalar(DAMPING);
        pt.prev.copy(pt.p);
        pt.p.add(tmp.v);
        pt.p.setY(pt.p.y + GRAVITY * STEP * STEP);
        pt.p.setZ(pt.p.z * 0.98);
      }
      if (sim.drag) {
        const b = pts[4]!;
        b.prev.copy(b.p);
        b.p.copy(sim.drag.pointer).add(sim.drag.offset);
      }
      for (let k = 0; k < ITER; k++) {
        satisfy(pts[0]!, pts[1]!, SEG, tmp.v, true);
        satisfy(pts[1]!, pts[2]!, SEG, tmp.v, true);
        satisfy(pts[2]!, pts[3]!, SEG, tmp.v, true);
        satisfy(pts[3]!, pts[4]!, HB, tmp.v);
      }
      const vx = (pts[4]!.p.x - pts[4]!.prev.x) / STEP;
      const diff = Math.atan2(Math.sin(sim.target - sim.yaw), Math.cos(sim.target - sim.yaw));
      sim.yawVel += (diff * YAW_K - sim.yawVel * YAW_D + vx * 0.32) * STEP;
      sim.yaw += sim.yawVel * STEP;
    }

    const h = pts[3]!.p;
    const b = pts[4]!.p;
    tmp.up.subVectors(h, b).normalize();
    tmp.q.setFromUnitVectors(tmp.yAxis, tmp.up);
    tmp.qYaw.setFromAxisAngle(tmp.yAxis, sim.yaw);
    tmp.q.multiply(tmp.qYaw);
    tmp.center.copy(h).addScaledVector(tmp.up, -(HINGE + CARD_H / 2));

    if (cardRef.current) {
      cardRef.current.position.copy(tmp.center);
      cardRef.current.quaternion.copy(tmp.q);
    }

    curve.points[0]!.copy(h);
    curve.points[1]!.copy(pts[2]!.p);
    curve.points[2]!.copy(pts[1]!.p);
    curve.points[3]!.copy(pts[0]!.p);

    const posAttr = ribbonGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i <= STRAP_SAMPLES; i++) {
      const t = i / STRAP_SAMPLES;
      const p = curve.getPoint(t);
      curve.getTangent(t, tmp.tan);
      tmp.side.crossVectors(tmp.tan, tmp.camDir).normalize();
      if (tmp.side.lengthSq() < 0.001) tmp.side.set(1, 0, 0);

      posAttr.setXYZ(
        i * 2,
        p.x - tmp.side.x * STRAP_HALF_W,
        p.y - tmp.side.y * STRAP_HALF_W,
        p.z - 0.02,
      );
      posAttr.setXYZ(
        i * 2 + 1,
        p.x + tmp.side.x * STRAP_HALF_W,
        p.y + tmp.side.y * STRAP_HALF_W,
        p.z - 0.02,
      );
    }
    posAttr.needsUpdate = true;
  });

  return (
    <>
      <group ref={cardRef}>
        <group
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onPointerDown={onDown}
        >
          {/* Physical card thickness slab */}
          <mesh>
            <boxGeometry args={[CARD_W - 0.02, CARD_H - 0.02, 0.028]} />
            <meshStandardMaterial color="#121a2e" metalness={0.2} roughness={0.6} />
          </mesh>
          {front ? (
            <mesh position={[0, 0, 0.017]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshBasicMaterial map={front} transparent toneMapped={false} />
            </mesh>
          ) : null}
          {back ? (
            <mesh position={[0, 0, -0.017]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W, CARD_H]} />
              <meshBasicMaterial map={back} transparent toneMapped={false} />
            </mesh>
          ) : null}
        </group>

        {/* Metallic lanyard clip + torus ring */}
        <mesh position={[0, CARD_H / 2 + 0.04, 0]}>
          <boxGeometry args={[0.38, 0.14, 0.07]} />
          <meshStandardMaterial color="#9aa0a8" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh position={[0, CARD_H / 2 + HINGE - 0.01, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.075, 0.024, 12, 28]} />
          <meshStandardMaterial color="#b4b9c0" metalness={0.88} roughness={0.24} />
        </mesh>
      </group>

      {/* Dynamic woven strap ribbon */}
      <mesh geometry={ribbonGeo} frustumCulled={false}>
        <meshBasicMaterial
          map={strap ?? undefined}
          color={strap ? '#ffffff' : '#121a2e'}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

export default function LanyardScene({
  active,
  flipSignal,
}: {
  active: boolean;
  flipSignal: number;
}) {
  return (
    <Canvas
      camera={{ position: [0, -0.1, 11.4], fov: 27 }}
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[2, 4, 6]} intensity={1.9} color="#fffaf0" />
      <LanyardBody flipSignal={flipSignal} />
    </Canvas>
  );
}
