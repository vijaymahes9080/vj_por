import { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function HeroCoreCard() {
  const mountRef = useRef<HTMLDivElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleHandle = 0;
    let timeoutHandle = 0;

    const init = async () => {
      const mount = mountRef.current;
      if (!mount || cancelled) return;

      try {
        const THREE = await import('three');
        if (cancelled) return;

        const width = mount.clientWidth || 380;
        const height = mount.clientHeight || 190;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(0, 0, 5.8);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(width, height, false);
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.cursor = 'grab';
        mount.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.22, 1),
          new THREE.MeshBasicMaterial({
            color: 0xe04a1d,
            wireframe: true,
            transparent: true,
            opacity: 0.62,
          })
        );
        group.add(core);

        const inner = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.82, 0),
          new THREE.MeshBasicMaterial({
            color: 0xf4f0e8,
            transparent: true,
            opacity: 0.1,
          })
        );
        group.add(inner);

        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0xf4f0e8 })
        );
        group.add(dot);

        const ringGeometry = new THREE.TorusGeometry(1.88, 0.004, 6, 160);
        const ringMaterial = new THREE.MeshBasicMaterial({
          color: 0xf4f0e8,
          transparent: true,
          opacity: 0.18,
        });
        const ringA = new THREE.Mesh(ringGeometry, ringMaterial);
        ringA.rotation.x = Math.PI * 0.42;
        group.add(ringA);
        const ringB = new THREE.Mesh(ringGeometry, ringMaterial.clone());
        ringB.rotation.y = Math.PI * 0.3;
        ringB.rotation.x = Math.PI * 0.12;
        group.add(ringB);

        const nodes = new THREE.Group();
        group.add(nodes);
        const nodeGeometry = new THREE.SphereGeometry(0.032, 8, 8);
        const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xe04a1d });
        for (let index = 0; index < 10; index += 1) {
          const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
          const angle = (index / 10) * Math.PI * 2;
          const radius = index % 2 === 0 ? 1.9 : 2.18;
          node.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 1.7) * 0.72,
            Math.sin(angle) * radius * 0.32
          );
          nodes.add(node);
        }

        let rotationX = 0.12;
        let rotationY = 0.42;
        let targetX = 0.12;
        let targetY = 0.42;
        let dragging = false;
        let lastX = 0;
        let lastY = 0;

        const onPointerDown = (event: PointerEvent) => {
          dragging = true;
          lastX = event.clientX;
          lastY = event.clientY;
          renderer.domElement.style.cursor = 'grabbing';
          renderer.domElement.setPointerCapture(event.pointerId);
        };

        const onPointerMove = (event: PointerEvent) => {
          if (!dragging) return;
          targetY += (event.clientX - lastX) * 0.008;
          targetX += (event.clientY - lastY) * 0.006;
          lastX = event.clientX;
          lastY = event.clientY;
        };

        const onPointerUp = (event: PointerEvent) => {
          dragging = false;
          renderer.domElement.style.cursor = 'grab';
          if (renderer.domElement.hasPointerCapture(event.pointerId)) {
            renderer.domElement.releasePointerCapture(event.pointerId);
          }
        };

        renderer.domElement.addEventListener('pointerdown', onPointerDown);
        renderer.domElement.addEventListener('pointermove', onPointerMove);
        renderer.domElement.addEventListener('pointerup', onPointerUp);
        renderer.domElement.addEventListener('pointercancel', onPointerUp);

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const clock = new THREE.Clock();
        let frame = 0;
        let visible = true;

        const renderFrame = () => {
          renderer.render(scene, camera);
        };

        const loop = () => {
          frame = 0;
          if (!visible) return;

          const time = clock.getElapsedTime();
          if (!dragging) targetY += 0.0018;
          rotationX += (targetX - rotationX) * 0.06;
          rotationY += (targetY - rotationY) * 0.06;

          group.rotation.x = rotationX + Math.sin(time * 0.6) * 0.035;
          group.rotation.y = rotationY + Math.sin(time * 0.45) * 0.045;
          ringA.rotation.z = time * 0.16;
          ringB.rotation.z = -time * 0.11;
          nodes.rotation.y = time * 0.17;
          core.scale.setScalar(1 + Math.sin(time * 1.1) * 0.025);

          renderFrame();
          frame = window.requestAnimationFrame(loop);
        };

        const observer = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !reduceMotion && !frame) {
              clock.start();
              loop();
            } else if (!visible && frame) {
              window.cancelAnimationFrame(frame);
              frame = 0;
            }
          },
          { threshold: 0.05 }
        );
        observer.observe(mount);

        const resizeObserver = new ResizeObserver(() => {
          const nextWidth = mount.clientWidth || width;
          const nextHeight = mount.clientHeight || height;
          camera.aspect = nextWidth / nextHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(nextWidth, nextHeight, false);
          if (reduceMotion) renderFrame();
        });
        resizeObserver.observe(mount);

        setReady(true);
        if (reduceMotion) {
          targetX = 0.28;
          targetY = 0.7;
          rotationX = targetX;
          rotationY = targetY;
          group.rotation.x = rotationX;
          group.rotation.y = rotationY;
          renderFrame();
        } else {
          loop();
        }

        cleanupRef.current = () => {
          observer.disconnect();
          resizeObserver.disconnect();
          window.cancelAnimationFrame(frame);
          renderer.domElement.removeEventListener('pointerdown', onPointerDown);
          renderer.domElement.removeEventListener('pointermove', onPointerMove);
          renderer.domElement.removeEventListener('pointerup', onPointerUp);
          renderer.domElement.removeEventListener('pointercancel', onPointerUp);

          scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose();
              const material = object.material;
              if (Array.isArray(material)) {
                material.forEach((item) => item.dispose());
              } else {
                material.dispose();
              }
            }
          });

          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    const idleWindow = window as IdleWindow;
    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(() => void init(), { timeout: 1400 });
    } else {
      timeoutHandle = window.setTimeout(() => void init(), 600);
    }

    return () => {
      cancelled = true;
      if (idleHandle) idleWindow.cancelIdleCallback?.(idleHandle);
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  return (
    <div className="relative mt-4 overflow-hidden border border-ink bg-ink text-paper">
      <div aria-hidden="true" className="case-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-20 flex items-center justify-between px-4 pt-3.5 font-mono text-[8px] uppercase tracking-[0.16em]">
        <span className="text-paper/40">Live model / 001</span>
        <span className="inline-flex items-center gap-1.5 text-paper/45">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-flare" />
          {failed ? 'Static' : 'WebGL'}
        </span>
      </div>

      <div className="relative h-[200px] w-full sm:h-[220px]">
        <div ref={mountRef} aria-hidden="true" className="absolute inset-0 z-10" />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 grid place-items-center transition-opacity duration-700 ${
            ready ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="relative h-28 w-28 motion-safe:animate-[spin_18s_linear_infinite]">
            <span className="absolute inset-0 rounded-full border border-paper/15" />
            <span className="absolute inset-4 rounded-full border border-flare/50" />
            <span className="absolute inset-9 rounded-full border border-paper/25" />
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-flare" />
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-paper/60" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-ink via-ink/80 to-transparent px-4 pb-3.5 pt-14">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-paper/35">Current focus</p>
            <p className="mt-1 font-display text-[1.15rem] leading-tight">Evidence-first AI agents.</p>
          </div>
          <span className="hidden items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35 sm:inline-flex">
            <Compass className="h-3 w-3 text-flare" />
            Drag to orbit
          </span>
        </div>
      </div>
    </div>
  );
}
