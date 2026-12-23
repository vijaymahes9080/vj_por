'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { HeroWorkflowNode } from '@/lib/types';
import {
  TONE_HEX,
  TONE_HEX_DARK,
  disposeObjectTree,
  prefersReducedMotion,
  supportsWebGL,
  type ShadingMode,
} from '@/lib/webgl';
import { useTheme } from '@/components/layout/ThemeProvider';

interface HeroIntelligence3DProps {
  nodes: HeroWorkflowNode[];
  selectedIndex: number;
  shadingMode: ShadingMode;
  onSelectNode: (index: number) => void;
  onFallback?: () => void;
}

function buildRoundedBoxGeometry(width: number, height: number, depth: number, radius: number) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = depth / 2;
  const r = Math.min(radius, hw, hh);
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.045,
    bevelSegments: 3,
    curveSegments: 8,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);
  geo.computeVertexNormals();
  return geo;
}

export default function HeroIntelligence3D({
  nodes,
  selectedIndex,
  shadingMode,
  onSelectNode,
  onFallback,
}: HeroIntelligence3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedIndex);
  const shadingRef = useRef(shadingMode);
  const onSelectRef = useRef(onSelectNode);
  const onFallbackRef = useRef(onFallback);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    selectedRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    shadingRef.current = shadingMode;
  }, [shadingMode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    onSelectRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    onFallbackRef.current = onFallback;
  }, [onFallback]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!supportsWebGL()) {
      onFallbackRef.current?.();
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallbackRef.current?.();
      return;
    }

    const reduced = prefersReducedMotion();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.cursor = 'pointer';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 4.1, 8.2);
    camera.lookAt(0, 0.1, 0);

    // Studio three-point lighting rig (clean industrial hardware aesthetic, no neon haze)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xc4b5fd, 0.5);
    fillLight.position.set(4, 2, -6);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle precision base grid plate
    const basePlateGeo = new THREE.BoxGeometry(7.9, 0.08, 3.1);
    const basePlateMat = new THREE.MeshStandardMaterial({
      color: 0xeff2f7,
      roughness: 0.78,
      metalness: 0.05,
    });
    const basePlate = new THREE.Mesh(basePlateGeo, basePlateMat);
    basePlate.position.y = -0.92;
    rootGroup.add(basePlate);

    const baseGrid = new THREE.GridHelper(7.4, 16, 0x94a3b8, 0xcbd5e1);
    baseGrid.position.y = -0.875;
    baseGrid.scale.set(1, 1, 0.38);
    (baseGrid.material as THREE.Material).transparent = true;
    (baseGrid.material as THREE.Material).opacity = 0.38;
    rootGroup.add(baseGrid);

    // Five spatial node positions forming a gentle arc
    const nodePositions = nodes.map((_, index) => {
      const t = nodes.length > 1 ? index / (nodes.length - 1) : 0.5;
      const x = (t - 0.5) * 6.0;
      const z = Math.sin(t * Math.PI) * 0.65 - 0.2;
      const y = Math.sin(t * Math.PI) * 0.22;
      return new THREE.Vector3(x, y, z);
    });

    // Forward conduit spline + overhead feedback loop spline
    const forwardCurve = new THREE.CatmullRomCurve3(nodePositions);
    const forwardTubeGeo = new THREE.TubeGeometry(forwardCurve, 64, 0.042, 10, false);
    const forwardTubeMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.35,
      metalness: 0.45,
      transparent: true,
      opacity: 0.85,
    });
    const forwardTube = new THREE.Mesh(forwardTubeGeo, forwardTubeMat);
    rootGroup.add(forwardTube);

    const firstPos = nodePositions[0] ?? new THREE.Vector3(-3, 0, 0);
    const lastPos = nodePositions[nodePositions.length - 1] ?? new THREE.Vector3(3, 0, 0);
    const feedbackCurve = new THREE.CatmullRomCurve3([
      lastPos.clone().add(new THREE.Vector3(0, 0.38, -0.05)),
      new THREE.Vector3(1.5, 1.55, -0.9),
      new THREE.Vector3(0, 1.85, -1.05),
      new THREE.Vector3(-1.5, 1.55, -0.9),
      firstPos.clone().add(new THREE.Vector3(0, 0.38, -0.05)),
    ]);
    const feedbackTubeGeo = new THREE.TubeGeometry(feedbackCurve, 64, 0.022, 8, false);
    const feedbackTubeMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.5,
      metalness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const feedbackTube = new THREE.Mesh(feedbackTubeGeo, feedbackTubeMat);
    rootGroup.add(feedbackTube);

    // Instanced signal pulses travelling along forward & feedback splines (zero alloc in RAF!)
    const PULSE_COUNT = 10;
    const pulseGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const pulseMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x2563eb,
      emissiveIntensity: 0.75,
      roughness: 0.2,
      metalness: 0.1,
    });
    const pulseMesh = new THREE.InstancedMesh(pulseGeo, pulseMat, PULSE_COUNT);
    rootGroup.add(pulseMesh);

    // Build 5 machined architectural node assemblies
    const nodeGeo = buildRoundedBoxGeometry(0.86, 0.32, 0.86, 0.14);
    const edgeGeo = new THREE.EdgesGeometry(nodeGeo, 24);
    const coreGeo = new THREE.OctahedronGeometry(0.22, 0);
    const ringGeo = new THREE.TorusGeometry(0.56, 0.016, 10, 48);
    ringGeo.rotateX(Math.PI / 2);

    interface NodeVisual {
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      bodyMat: THREE.MeshStandardMaterial;
      edgeMat: THREE.LineBasicMaterial;
      coreMesh: THREE.Mesh;
      coreMat: THREE.MeshStandardMaterial;
      ringMesh: THREE.Mesh;
      ringMat: THREE.MeshStandardMaterial;
      basePos: THREE.Vector3;
      tone: HeroWorkflowNode['tone'];
    }

    const visuals: NodeVisual[] = nodes.map((node, index) => {
      const basePos = nodePositions[index]!;
      const group = new THREE.Group();
      group.position.copy(basePos);

      const accent = TONE_HEX[node.tone];
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.16,
      });
      const bodyMesh = new THREE.Mesh(nodeGeo, bodyMat);
      bodyMesh.userData.nodeIndex = index;
      group.add(bodyMesh);

      const edgeMat = new THREE.LineBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.5,
      });
      const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
      group.add(edgeLines);

      const coreMat = new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.22,
        roughness: 0.2,
        metalness: 0.3,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.y = 0.56;
      coreMesh.userData.nodeIndex = index;
      group.add(coreMesh);

      const ringMat = new THREE.MeshStandardMaterial({
        color: accent,
        roughness: 0.35,
        metalness: 0.5,
        transparent: true,
        opacity: 0.35,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.y = 0.04;
      group.add(ringMesh);

      // Subtle vertical standoff connecting node to base plate
      const stemH = Math.max(0.1, basePos.y - -0.88 - 0.16);
      const stemGeo = new THREE.CylinderGeometry(0.03, 0.03, stemH, 10);
      const stemMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.5,
        metalness: 0.3,
      });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = -0.16 - stemH / 2;
      group.add(stem);

      rootGroup.add(group);
      return {
        group,
        hitMesh: bodyMesh,
        bodyMat,
        edgeMat,
        coreMesh,
        coreMat,
        ringMesh,
        ringMat,
        basePos,
        tone: node.tone,
      };
    });

    // Reusable temp objects to avoid GC pressure in animation loop
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerSmooth = new THREE.Vector2(0, 0);
    const tmpPoint = new THREE.Vector3();
    const tmpMatrix = new THREE.Matrix4();
    const tmpScale = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    const tmpColor = new THREE.Color();

    const hitTargets = visuals.map((v) => v.hitMesh);

    const onPointerMove = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      pointerTarget.set(nx, ny);
      pointerNdc.set(nx, ny);
    };

    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
      pointerNdc.set(99, 99);
    };

    const onClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const hitIndex = hits[0]?.object.userData.nodeIndex;
      if (typeof hitIndex === 'number') {
        onSelectRef.current(hitIndex);
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const updateSize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 220;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const applySceneState = (dt: number) => {
      const isDark = themeRef.current === 'dark';
      const mode = shadingRef.current;
      const activeIdx = selectedRef.current;
      const palette = isDark ? TONE_HEX_DARK : TONE_HEX;

      hemiLight.intensity = isDark ? 0.9 : 1.4;
      keyLight.intensity = isDark ? 1.4 : 1.55;
      basePlateMat.color.setHex(
        mode === 'clay' ? 0xd6d3d1 : isDark ? 0x162033 : 0xeef2f6,
      );
      basePlateMat.wireframe = mode === 'wireframe';

      forwardTubeMat.color.setHex(
        mode === 'clay' ? 0xa8a29e : isDark ? 0x60a5fa : 0x2563eb,
      );
      forwardTubeMat.wireframe = mode === 'wireframe';
      feedbackTubeMat.wireframe = mode === 'wireframe';
      pulseMat.wireframe = mode === 'wireframe';

      visuals.forEach((v, idx) => {
        const isActive = idx === activeIdx;
        const accent = mode === 'clay' ? 0x78716c : palette[v.tone];
        const targetY = v.basePos.y + (isActive ? 0.24 : 0) + (reduced ? 0 : Math.sin(elapsed * 1.4 + idx * 0.9) * 0.045);
        v.group.position.y += (targetY - v.group.position.y) * Math.min(1, dt * 7);

        v.bodyMat.wireframe = mode === 'wireframe';
        v.coreMat.wireframe = mode === 'wireframe';
        v.ringMat.wireframe = mode === 'wireframe';

        if (mode === 'clay') {
          v.bodyMat.color.setHex(isActive ? 0xf5f5f4 : 0xd6d3d1);
          v.bodyMat.roughness = 0.88;
          v.bodyMat.metalness = 0.02;
          v.coreMat.color.setHex(isActive ? 0x57534e : 0xa8a29e);
          v.coreMat.emissiveIntensity = 0;
        } else {
          v.bodyMat.color.setHex(
            isActive
              ? isDark
                ? 0x1e293b
                : 0xffffff
              : isDark
                ? 0x111827
                : 0xf8fafc,
          );
          v.bodyMat.roughness = 0.26;
          v.bodyMat.metalness = isDark ? 0.35 : 0.14;
          v.coreMat.color.setHex(accent);
          v.coreMat.emissive.setHex(accent);
          v.coreMat.emissiveIntensity = isActive ? 0.65 : 0.2;
        }

        v.edgeMat.color.setHex(accent);
        v.edgeMat.opacity = isActive ? 0.95 : mode === 'wireframe' ? 0.7 : 0.36;
        v.ringMat.color.setHex(accent);
        v.ringMat.opacity = isActive ? 0.9 : 0.22;

        const targetScale = isActive ? 1.12 : 0.98;
        const s = v.ringMesh.scale.x + (targetScale - v.ringMesh.scale.x) * Math.min(1, dt * 7);
        v.ringMesh.scale.set(s, s, s);

        if (!reduced) {
          v.coreMesh.rotation.y += dt * (isActive ? 1.2 : 0.45);
          v.coreMesh.rotation.x = Math.sin(elapsed * 0.9 + idx) * 0.22;
        }
      });

      // Animate instanced signal pulses along forward + feedback loop
      for (let i = 0; i < PULSE_COUNT; i++) {
        const isFeedback = i >= 6;
        const speed = reduced ? 0 : isFeedback ? 0.16 : 0.24;
        const raw = ((isFeedback ? i - 6 : i) / (isFeedback ? 4 : 6) + elapsed * speed) % 1;
        const phase = Math.min(0.999, Math.max(0.001, raw < 0 ? raw + 1 : raw));
        const curve = isFeedback ? feedbackCurve : forwardCurve;
        curve.getPointAt(phase, tmpPoint);
        const pulseScale = isFeedback ? 0.68 : 0.95;
        tmpScale.set(pulseScale, pulseScale, pulseScale);
        tmpMatrix.compose(tmpPoint, tmpQuat, tmpScale);
        pulseMesh.setMatrixAt(i, tmpMatrix);

        if (mode === 'clay') {
          tmpColor.setHex(0x78716c);
        } else if (isFeedback) {
          tmpColor.setHex(isDark ? 0x94a3b8 : 0x64748b);
        } else if (phase < 0.35) {
          tmpColor.setHex(palette.blue);
        } else if (phase < 0.72) {
          tmpColor.setHex(palette.violet);
        } else {
          tmpColor.setHex(palette.emerald);
        }
        pulseMesh.setColorAt(i, tmpColor);
      }
      pulseMesh.instanceMatrix.needsUpdate = true;
      if (pulseMesh.instanceColor) pulseMesh.instanceColor.needsUpdate = true;

      // Damped subtle camera orbit responding to pointer & active node
      pointerSmooth.lerp(pointerTarget, Math.min(1, dt * 4));
      const activePos = nodePositions[activeIdx] ?? nodePositions[0]!;
      const camX = (reduced ? 0 : pointerSmooth.x * 0.55) + activePos.x * 0.18;
      const camY = 3.9 + (reduced ? 0 : pointerSmooth.y * 0.35);
      camera.position.x += (camX - camera.position.x) * Math.min(1, dt * 3.5);
      camera.position.y += (camY - camera.position.y) * Math.min(1, dt * 3.5);
      camera.lookAt(activePos.x * 0.16, 0.15, 0);
    };

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.1));
      lastTime = now;
      if (!reduced) elapsed += dt;
      applySceneState(dt);
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    applySceneState(0.016);
    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeObjectTree(scene);
      renderer.dispose();
    };
  }, [nodes]);

  if (contextLost) {
    return (
      <div className="flex h-[220px] items-center justify-center rounded-xl border border-dashed border-line-strong bg-canvas p-4 text-center text-xs text-ink-muted">
        WebGL context paused. Use the interactive stage controls below to inspect each step.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D architectural loop connecting Input, Intelligence, Decision, Action, and Feedback stages"
      className="h-[210px] w-full overflow-hidden rounded-xl border border-line bg-canvas sm:h-[235px]"
    />
  );
}
