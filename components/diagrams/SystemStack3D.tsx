'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import type { SystemLayerNode } from '@/lib/types';
import {
  TONE_HEX,
  TONE_HEX_DARK,
  disposeObjectTree,
  prefersReducedMotion,
  supportsWebGL,
  type ShadingMode,
} from '@/lib/webgl';
import { useTheme } from '@/components/layout/ThemeProvider';
import { cn } from '@/lib/utils';

interface SystemStack3DProps {
  layers: SystemLayerNode[];
  selectedLayerId: string;
  onSelectLayer: (layerId: string) => void;
}

export default function SystemStack3D({
  layers,
  selectedLayerId,
  onSelectLayer,
}: SystemStack3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedLayerId);
  const onSelectRef = useRef(onSelectLayer);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  const [shadingMode, setShadingMode] = useState<ShadingMode>('final');
  const [exploded, setExploded] = useState(true);
  const shadingRef = useRef<ShadingMode>('final');
  const explodedRef = useRef(true);
  const orbitRef = useRef({ yaw: -0.62, pitch: 0.56, targetYaw: -0.62, targetPitch: 0.56 });
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    selectedRef.current = selectedLayerId;
  }, [selectedLayerId]);

  useEffect(() => {
    onSelectRef.current = onSelectLayer;
  }, [onSelectLayer]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    shadingRef.current = shadingMode;
  }, [shadingMode]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!supportsWebGL()) {
      const id = requestAnimationFrame(() => setWebglUnavailable(true));
      return () => cancelAnimationFrame(id);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      const id = requestAnimationFrame(() => setWebglUnavailable(true));
      return () => cancelAnimationFrame(id);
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
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'none';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(7, 11, 7);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x93c5fd, 0.8);
    rim.position.set(-7, 5, -7);
    scene.add(rim);

    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    const slabGeo = new THREE.BoxGeometry(3.8, 0.24, 2.5);
    const slabEdgeGeo = new THREE.EdgesGeometry(slabGeo);
    const pillarGeo = new THREE.CylinderGeometry(0.032, 0.032, 1, 8);
    const pillarOffsets = [
      [-1.55, -0.95],
      [1.55, -0.95],
      [-1.55, 0.95],
      [1.55, 0.95],
    ];
    const pillarsMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.42,
      roughness: 0.5,
      metalness: 0.3,
    });
    const pillarInstances = new THREE.InstancedMesh(pillarGeo, pillarsMat, 4);
    stackGroup.add(pillarInstances);

    const slabs = layers.map((layer, index) => {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.16,
        transparent: true,
        opacity: 0.94,
      });
      const mesh = new THREE.Mesh(slabGeo, mat);
      mesh.userData.layerId = layer.id;
      group.add(mesh);

      const accentBarGeo = new THREE.BoxGeometry(0.28, 0.26, 2.52);
      const accentBarMat = new THREE.MeshStandardMaterial({
        color: TONE_HEX[layer.tone],
        emissive: TONE_HEX[layer.tone],
        emissiveIntensity: 0.2,
        roughness: 0.25,
        metalness: 0.25,
      });
      const accentBar = new THREE.Mesh(accentBarGeo, accentBarMat);
      accentBar.position.x = -1.78;
      group.add(accentBar);

      const edgeMat = new THREE.LineBasicMaterial({
        color: TONE_HEX[layer.tone],
        transparent: true,
        opacity: 0.48,
      });
      const edges = new THREE.LineSegments(slabEdgeGeo, edgeMat);
      group.add(edges);

      stackGroup.add(group);
      return { id: layer.id, index, tone: layer.tone, group, mesh, mat, accentBarMat, edgeMat };
    });

    // Vertical signal pulses linking L1..L7
    const signalGeo = new THREE.SphereGeometry(0.085, 10, 10);
    const signalMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x2563eb,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    });
    const signalCount = 6;
    const signals = new THREE.InstancedMesh(signalGeo, signalMat, signalCount);
    stackGroup.add(signals);

    const hitMeshes = slabs.map((s) => s.mesh);
    const raycaster = new THREE.Raycaster();
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;

    const onDown = (event: PointerEvent) => {
      dragging = true;
      moved = false;
      startX = event.clientX;
      startY = event.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      startX = event.clientX;
      startY = event.clientY;
      orbitRef.current.targetYaw -= dx * 0.009;
      orbitRef.current.targetPitch = Math.max(
        0.18,
        Math.min(1.18, orbitRef.current.targetPitch + dy * 0.007),
      );
    };

    const onUp = (event: PointerEvent) => {
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
      if (!moved) {
        const rect = renderer.domElement.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        const layerId = hits[0]?.object.userData.layerId;
        if (typeof layerId === 'string') {
          onSelectRef.current(layerId);
        }
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const tmpMatrix = new THREE.Matrix4();
    const tmpPos = new THREE.Vector3();
    const tmpScale = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    const tmpColor = new THREE.Color();

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
      last = now;
      if (!reduced) elapsed += dt;

      const isDark = themeRef.current === 'dark';
      const mode = shadingRef.current;
      const isExploded = explodedRef.current;
      const palette = isDark ? TONE_HEX_DARK : TONE_HEX;
      const stepY = isExploded ? 0.72 : 0.44;
      const totalH = (layers.length - 1) * stepY;

      hemi.intensity = isDark ? 0.95 : 1.38;
      pillarsMat.wireframe = mode === 'wireframe';

      pillarOffsets.forEach(([px, pz], i) => {
        tmpPos.set(px!, 0, pz!);
        tmpScale.set(1, totalH + 0.18, 1);
        tmpMatrix.compose(tmpPos, tmpQuat, tmpScale);
        pillarInstances.setMatrixAt(i, tmpMatrix);
      });
      pillarInstances.instanceMatrix.needsUpdate = true;

      slabs.forEach((slab) => {
        const isSelected = slab.id === selectedRef.current;
        const baseOrder = layers.length - 1 - slab.index;
        const targetY = (baseOrder - (layers.length - 1) / 2) * stepY;
        const targetX = isSelected ? 0.45 : 0;

        slab.group.position.y += (targetY - slab.group.position.y) * Math.min(1, dt * 8);
        slab.group.position.x += (targetX - slab.group.position.x) * Math.min(1, dt * 8);

        const accent = mode === 'clay' ? 0x78716c : palette[slab.tone];
        slab.mat.wireframe = mode === 'wireframe';
        slab.accentBarMat.wireframe = mode === 'wireframe';

        if (mode === 'clay') {
          slab.mat.color.setHex(isSelected ? 0xf5f5f4 : 0xd6d3d1);
          slab.mat.roughness = 0.88;
          slab.mat.metalness = 0.02;
          slab.mat.opacity = 1;
          slab.accentBarMat.emissiveIntensity = 0;
        } else {
          slab.mat.color.setHex(
            isSelected
              ? isDark
                ? 0x1e3a8a
                : 0xeff6ff
              : isDark
                ? 0x162033
                : 0xffffff,
          );
          slab.mat.roughness = 0.25;
          slab.mat.metalness = isDark ? 0.35 : 0.12;
          slab.mat.opacity = isSelected ? 0.98 : 0.86;
          slab.accentBarMat.color.setHex(accent);
          slab.accentBarMat.emissive.setHex(accent);
          slab.accentBarMat.emissiveIntensity = isSelected ? 0.72 : 0.18;
        }

        slab.edgeMat.color.setHex(accent);
        slab.edgeMat.opacity = isSelected ? 0.98 : mode === 'wireframe' ? 0.7 : 0.35;
      });

      for (let i = 0; i < signalCount; i++) {
        const speed = reduced ? 0 : 0.26;
        const frac = (i / signalCount + elapsed * speed) % 1;
        const y = (totalH / 2) * (1 - 2 * frac);
        const angle = (i % 2 === 0 ? 1 : -1) * 0.55;
        tmpPos.set(angle, y, 0.75 * (i % 2 === 0 ? 1 : -1));
        tmpScale.set(1, 1, 1);
        tmpMatrix.compose(tmpPos, tmpQuat, tmpScale);
        signals.setMatrixAt(i, tmpMatrix);

        tmpColor.setHex(
          mode === 'clay'
            ? 0x78716c
            : frac < 0.33
              ? palette.blue
              : frac < 0.68
                ? palette.violet
                : palette.emerald,
        );
        signals.setColorAt(i, tmpColor);
      }
      signals.instanceMatrix.needsUpdate = true;
      if (signals.instanceColor) signals.instanceColor.needsUpdate = true;

      const orbit = orbitRef.current;
      orbit.yaw += (orbit.targetYaw - orbit.yaw) * Math.min(1, dt * 8);
      orbit.pitch += (orbit.targetPitch - orbit.pitch) * Math.min(1, dt * 8);

      const radius = isExploded ? 12.2 : 9.8;
      camera.position.set(
        Math.sin(orbit.yaw) * Math.cos(orbit.pitch) * radius,
        Math.sin(orbit.pitch) * radius,
        Math.cos(orbit.yaw) * Math.cos(orbit.pitch) * radius,
      );
      camera.lookAt(0.1, 0, 0);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeObjectTree(scene);
      renderer.dispose();
    };
  }, [layers]);

  if (webglUnavailable) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-2xl border border-dashed border-line-strong bg-canvas p-6 text-center text-sm text-ink-muted">
        WebGL is unavailable in this browser context. Switch back to the 2D Blueprint view to inspect all 7 layers.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2">
        <div role="group" aria-label="3D shading mode" className="flex flex-wrap items-center gap-1">
          {(['final', 'clay', 'wireframe'] as ShadingMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={shadingMode === mode}
              onClick={() => setShadingMode(mode)}
              className={cn(
                'min-h-[32px] rounded-md px-2.5 font-mono text-[11px] font-medium capitalize transition-colors',
                shadingMode === mode
                  ? 'bg-accent-blue text-white'
                  : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
              )}
            >
              {mode === 'final' ? 'Final PBR' : mode}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={exploded}
            onClick={() => setExploded((prev) => !prev)}
            className="min-h-[32px] rounded-md border border-line bg-canvas px-2.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            {exploded ? 'Compact stack' : 'Explode layers'}
          </button>
          <button
            type="button"
            aria-label="Reset 3D camera view"
            onClick={() => {
              orbitRef.current.targetYaw = -0.62;
              orbitRef.current.targetPitch = 0.56;
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-canvas text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        role="img"
        aria-label="Interactive 3D exploded system design stack spanning Client Applications down to Monitoring and Evaluation"
        className="h-[380px] w-full overflow-hidden rounded-2xl border border-line bg-canvas sm:h-[440px]"
      />
      <p className="text-xs text-ink-muted">
        Drag to orbit · Click any slab to inspect · All layer controls remain keyboard accessible on the right.
      </p>
    </div>
  );
}
