(function () {
const THREE = window.THREE;

const AGENT_NODES = [
  {
    id: 'rag',
    label: 'FoundryIQ RAG',
    sweetXY: [0, 1.45],
    depthFactor: 0.78,
    color: 0x00f0c8,
    summary: 'Enterprise RAG & knowledge retrieval agent pipelines with Azure AI Foundry & vector indexing.',
  },
  {
    id: 'orchestrator',
    label: 'Multi-Agent Swarm',
    sweetXY: [1.55, 0.0],
    depthFactor: 1.24,
    color: 0xff9f1c,
    summary: 'Multi-Agent Orchestrator coordinating specialized tool-calling agents and state routing.',
  },
  {
    id: 'mern',
    label: 'MERN Full-Stack',
    sweetXY: [0, -1.45],
    depthFactor: 0.86,
    color: 0x38bdf8,
    summary: 'Production MongoDB, Express, React & Node.js applications: SolarConnect, WREN, RED STREAM.',
  },
  {
    id: 'cloud',
    label: 'Azure AI & Cloud',
    sweetXY: [-1.55, 0.0],
    depthFactor: 1.18,
    color: 0x8b5cf6,
    summary: '140+ Microsoft Azure AI, Security, IBM Data Science & ML credentials + Cognia 2026.',
  },
];

const PLASMA_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    float wave = sin(position.x * 3.4 + uTime * 1.6) * cos(position.y * 3.4 - uTime * 1.3) * 0.11;
    vWave = wave;
    vec3 displaced = position + normal * wave;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PLASMA_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.2);
    vec3 teal = vec3(0.0, 0.94, 0.78);
    vec3 amber = vec3(1.0, 0.62, 0.11);
    vec3 col = mix(teal, amber, clamp(vWave * 4.5 + 0.5, 0.0, 1.0));
    col += fresnel * vec3(0.55, 0.36, 0.96);
    gl_FragColor = vec4(col, 0.95);
  }
`;

function initSwarmScene({ canvas, onSelectAgent, onAngleChange, onContextFailure }) {
  if (!canvas || !THREE || !THREE.OrbitControls) {
    onContextFailure?.();
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    onContextFailure?.();
    return null;
  }

  if (!renderer.getContext()) {
    onContextFailure?.();
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.1, 100);
  const sweetSpot = new THREE.Vector3(0, 0.25, 5.4);
  camera.position.copy(sweetSpot);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.target.set(0, 0, 0);
  controls.minDistance = 3.2;
  controls.maxDistance = 8.5;

  const plasmaUniforms = { uTime: { value: 0 } };
  const routerCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 48, 48),
    new THREE.ShaderMaterial({ vertexShader: PLASMA_VERT, fragmentShader: PLASMA_FRAG, uniforms: plasmaUniforms, transparent: true })
  );
  scene.add(routerCore);

  const cage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.95, 1),
    new THREE.MeshBasicMaterial({ color: 0x00f0c8, wireframe: true, transparent: true, opacity: 0.24 })
  );
  scene.add(cage);

  // Anamorphic Satellites
  const satMeshes = [];
  const lineMat = new THREE.LineBasicMaterial({ color: 0x00f0c8, transparent: true, opacity: 0.35 });
  const satGeo = new THREE.OctahedronGeometry(0.24, 1);

  AGENT_NODES.forEach((node) => {
    const pos = new THREE.Vector3(
      node.sweetXY[0] * node.depthFactor,
      node.sweetXY[1] * node.depthFactor + 0.25 * (1 - node.depthFactor),
      sweetSpot.z * (1 - node.depthFactor)
    );
    const mat = new THREE.MeshStandardMaterial({
      color: node.color,
      emissive: node.color,
      emissiveIntensity: 0.35,
      metalness: 0.4,
      roughness: 0.25,
    });
    const mesh = new THREE.Mesh(satGeo, mat);
    mesh.position.copy(pos);
    mesh.userData = { id: node.id };
    scene.add(mesh);
    satMeshes.push(mesh);

    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), pos]);
    scene.add(new THREE.Line(lineGeo, lineMat));
  });

  // Instanced Data Packets streaming between core and satellites
  const packetCount = 32;
  const packetGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const packetMat = new THREE.MeshBasicMaterial({ color: 0x00f0c8 });
  const packets = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
  const dummy = new THREE.Object3D();
  scene.add(packets);

  scene.add(new THREE.AmbientLight(0xffffff, 1.0));
  const keyLight = new THREE.DirectionalLight(0x00f0c8, 1.6);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  let targetCamPos = null;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  const onPointerDown = (e) => { downPos = { x: e.clientX, y: e.clientY }; targetCamPos = null; };
  const onPointerUp = (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(satMeshes, false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.id;
      focusAgent(id);
      onSelectAgent?.(id);
    }
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  function focusAgent(id) {
    satMeshes.forEach((m) => {
      const active = m.userData.id === id;
      m.scale.setScalar(active ? 1.4 : 1.0);
      m.material.emissiveIntensity = active ? 0.85 : 0.3;
    });
  }

  function alignSweetSpot() { targetCamPos = sweetSpot.clone(); }
  function revealDepth() { targetCamPos = new THREE.Vector3(3.4, 1.25, 4.3); }

  const onResize = () => {
    const w = canvas.clientWidth;
    const h = Math.max(canvas.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize);

  let rafId = 0;
  let lastDeg = -1;
  const clock = new THREE.Clock();
  const originVec = new THREE.Vector3(0, 0, 0);

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const elapsed = clock.getElapsedTime();
    plasmaUniforms.uTime.value = reducedMotion ? 0 : elapsed;

    if (!reducedMotion) {
      cage.rotation.y = elapsed * 0.22;
      cage.rotation.x = elapsed * 0.14;
      for (let i = 0; i < packetCount; i++) {
        const sat = satMeshes[i % satMeshes.length];
        const t = (elapsed * 0.45 + i / packetCount) % 1;
        dummy.position.lerpVectors(originVec, sat.position, t);
        dummy.updateMatrix();
        packets.setMatrixAt(i, dummy.matrix);
      }
      packets.instanceMatrix.needsUpdate = true;
    }

    if (targetCamPos) {
      camera.position.lerp(targetCamPos, 0.08);
      if (camera.position.distanceTo(targetCamPos) < 0.03) targetCamPos = null;
    }

    const angleDeg = Math.round(camera.position.angleTo(sweetSpot) * (180 / Math.PI));
    if (angleDeg !== lastDeg) {
      lastDeg = angleDeg;
      onAngleChange?.(angleDeg);
    }

    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  return {
    focusAgent,
    alignSweetSpot,
    revealDepth,
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
    },
  };
}

window.AGENT_NODES = AGENT_NODES;
window.initSwarmScene = initSwarmScene;
})();
