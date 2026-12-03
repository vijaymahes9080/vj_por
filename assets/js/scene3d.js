(function () {
const THREE = window.THREE;

const AGENT_NODES = [
  {
    id: 'rag',
    shortLabel: '01 · RAG',
    label: 'FoundryIQ RAG',
    sweetXY: [0, 1.48],
    depthFactor: 0.78,
    color: 0x00f0c8,
    hex: '#00f0c8',
    shape: 'icosahedron',
    summary: 'Enterprise RAG & knowledge retrieval agent pipelines with Azure AI Foundry & vector indexing.',
  },
  {
    id: 'orchestrator',
    shortLabel: '02 · SWARM',
    label: 'Multi-Agent Swarm',
    sweetXY: [1.62, 0.0],
    depthFactor: 1.24,
    color: 0xff9f1c,
    hex: '#ff9f1c',
    shape: 'octahedron',
    summary: 'Multi-Agent Orchestrator coordinating specialized tool-calling agents and state routing.',
  },
  {
    id: 'mern',
    shortLabel: '03 · MERN',
    label: 'MERN Full-Stack',
    sweetXY: [0, -1.48],
    depthFactor: 0.86,
    color: 0x38bdf8,
    hex: '#38bdf8',
    shape: 'dodecahedron',
    summary: 'Production MongoDB, Express, React & Node.js applications: SolarConnect, WREN, RED STREAM.',
  },
  {
    id: 'cloud',
    shortLabel: '04 · CLOUD',
    label: 'Azure AI & Cloud',
    sweetXY: [-1.62, 0.0],
    depthFactor: 1.18,
    color: 0x8b5cf6,
    hex: '#8b5cf6',
    shape: 'torusKnot',
    summary: '140+ Microsoft Azure AI, Security, IBM Data Science & ML credentials + Cognia 2026.',
  },
];

const PLASMA_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    float w1 = sin(position.x * 3.8 + uTime * 1.5) * cos(position.y * 3.8 - uTime * 1.2);
    float w2 = sin(position.z * 5.2 - uTime * 1.8) * 0.45;
    float wave = (w1 + w2) * (0.065 + uPulse * 0.045);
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
  uniform float uPulse;
  uniform vec3 uFocusColor;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;
  varying vec3 vLocalPos;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float ndotv = max(dot(n, viewDir), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.3);

    vec3 baseTeal = vec3(0.0, 0.94, 0.78);
    vec3 deepCore = vec3(0.04, 0.09, 0.16);
    float energy = clamp(vWave * 6.0 + 0.5, 0.0, 1.0);
    float bands = 0.5 + 0.5 * sin(vLocalPos.y * 9.0 - uTime * 2.2 + vLocalPos.x * 4.0);

    vec3 col = mix(deepCore, baseTeal, 0.45 + energy * 0.55);
    col = mix(col, uFocusColor, 0.35 + bands * 0.35 + uPulse * 0.25);
    col += fresnel * (uFocusColor * 1.15 + vec3(0.25, 0.45, 0.65));

    float alpha = clamp(0.86 + fresnel * 0.14, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`;

const STAR_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;
  attribute vec3 aRandomness;
  varying float vAlpha;
  varying float vHue;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * (0.25 + aRandomness.x * 0.35) + aRandomness.y * 6.2831) * 0.14;
    pos.x += cos(uTime * (0.2 + aRandomness.z * 0.3) + aRandomness.x * 6.2831) * 0.12;
    pos.xy += uMouse * (0.18 * (0.4 + aRandomness.z));

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float size = (10.0 + aRandomness.z * 14.0) * uPixelRatio;
    gl_PointSize = clamp(size / max(-mvPos.z, 1.0), 1.5, 9.0);
    vAlpha = smoothstep(18.0, 3.0, -mvPos.z) * (0.38 + aRandomness.y * 0.5);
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
    vec3 c1 = vec3(0.0, 0.94, 0.78);
    vec3 c2 = vec3(0.55, 0.36, 0.96);
    vec3 col = mix(c1, c2, vHue);
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

function createGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  g.addColorStop(0.28, 'rgba(255, 255, 255, 0.45)');
  g.addColorStop(0.65, 'rgba(255, 255, 255, 0.08)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createNodeGeometry(shape) {
  switch (shape) {
    case 'octahedron':
      return new THREE.OctahedronGeometry(0.25, 0);
    case 'dodecahedron':
      return new THREE.DodecahedronGeometry(0.23, 0);
    case 'torusKnot':
      return new THREE.TorusKnotGeometry(0.16, 0.052, 48, 8, 2, 3);
    case 'icosahedron':
    default:
      return new THREE.IcosahedronGeometry(0.24, 0);
  }
}

function initSwarmScene({ canvas, onSelectAgent, onAngleChange, onProjectNodes, onContextFailure }) {
  if (!canvas || !THREE || !THREE.OrbitControls) {
    onContextFailure?.();
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    onContextFailure?.();
    return null;
  }

  if (!renderer.getContext()) {
    onContextFailure?.();
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompact = window.innerWidth < 768;
  const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07080d, 0.045);

  const stageEl = canvas.parentElement || canvas;
  const initW = Math.max(stageEl.clientWidth, 1);
  const initH = Math.max(stageEl.clientHeight, 1);
  const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 100);
  const sweetSpot = new THREE.Vector3(0, 0.25, 5.45);
  camera.position.copy(sweetSpot);

  renderer.setPixelRatio(dpr);
  renderer.setSize(initW, initH, false);

  const controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.target.set(0, 0, 0);
  controls.minDistance = 3.2;
  controls.maxDistance = 8.8;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.75;

  // Track disposables cleanly
  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  const glowTexture = track(createGlowTexture());

  // 1. GPU-driven atmospheric starfield (1 draw call)
  const starCount = isCompact ? 120 : 240;
  const starGeo = track(new THREE.BufferGeometry());
  const starPos = new Float32Array(starCount * 3);
  const starRand = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    const radius = 3.6 + ((i * 73) % 100) * 0.065;
    const theta = i * 2.3999632; // golden angle
    const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
    starPos[i3] = radius * Math.sin(phi) * Math.cos(theta);
    starPos[i3 + 1] = radius * Math.cos(phi) * 0.75;
    starPos[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1.5;

    starRand[i3] = (i % 17) / 17;
    starRand[i3 + 1] = ((i * 31) % 23) / 23;
    starRand[i3 + 2] = ((i * 13) % 19) / 19;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('aRandomness', new THREE.BufferAttribute(starRand, 3));
  const starUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uPixelRatio: { value: dpr },
  };
  const starMat = track(
    new THREE.ShaderMaterial({
      vertexShader: STAR_VERT,
      fragmentShader: STAR_FRAG,
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(new THREE.Points(starGeo, starMat));

  // 2. Neural Router Core + Gyroscopic Rings + Optical Halo
  const targetFocusColor = new THREE.Color(AGENT_NODES[0].color);
  const plasmaUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uFocusColor: { value: new THREE.Color(AGENT_NODES[0].color) },
  };
  const coreGeo = track(new THREE.SphereGeometry(0.58, 48, 48));
  const coreMat = track(
    new THREE.ShaderMaterial({
      vertexShader: PLASMA_VERT,
      fragmentShader: PLASMA_FRAG,
      uniforms: plasmaUniforms,
      transparent: true,
    })
  );
  const routerCore = new THREE.Mesh(coreGeo, coreMat);
  scene.add(routerCore);

  const coreHaloMat = track(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: AGENT_NODES[0].color,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const coreHalo = new THREE.Sprite(coreHaloMat);
  coreHalo.scale.set(2.5, 2.5, 1);
  scene.add(coreHalo);

  const cageGeo = track(new THREE.IcosahedronGeometry(0.92, 1));
  const cageMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00f0c8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
  );
  const cage = new THREE.Mesh(cageGeo, cageMat);
  scene.add(cage);

  const gyroMat1 = track(
    new THREE.MeshBasicMaterial({
      color: 0x00f0c8,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const gyroRing1 = new THREE.Mesh(track(new THREE.TorusGeometry(1.06, 0.008, 8, 64)), gyroMat1);
  gyroRing1.rotation.x = Math.PI * 0.36;
  scene.add(gyroRing1);

  const gyroMat2 = track(
    new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const gyroRing2 = new THREE.Mesh(track(new THREE.TorusGeometry(1.18, 0.006, 8, 64)), gyroMat2);
  gyroRing2.rotation.y = Math.PI * 0.32;
  scene.add(gyroRing2);

  // Subtle polar base ring for spatial grounding
  const floorRingGeo = track(new THREE.RingGeometry(2.15, 2.18, 72));
  const floorRingMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x00f0c8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    })
  );
  const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = -1.72;
  scene.add(floorRing);

  // 3. Anamorphic Agent Satellites & Curved Bezier Conduits
  const satMeshes = [];
  const satGroups = [];
  const conduitCurves = [];
  const conduitMeshes = [];
  const satRingGeo = track(new THREE.TorusGeometry(0.36, 0.01, 8, 40));
  const originVec = new THREE.Vector3(0, 0, 0);

  AGENT_NODES.forEach((node, idx) => {
    const pos = new THREE.Vector3(
      node.sweetXY[0] * node.depthFactor,
      node.sweetXY[1] * node.depthFactor + 0.25 * (1 - node.depthFactor),
      sweetSpot.z * (1 - node.depthFactor)
    );

    const group = new THREE.Group();
    group.position.copy(pos);
    scene.add(group);

    const satGeo = track(createNodeGeometry(node.shape));
    const satMat = track(
      new THREE.MeshStandardMaterial({
        color: node.color,
        emissive: node.color,
        emissiveIntensity: 0.36,
        metalness: 0.55,
        roughness: 0.22,
      })
    );
    const mesh = new THREE.Mesh(satGeo, satMat);
    mesh.userData = { id: node.id, index: idx, basePos: pos.clone() };
    group.add(mesh);

    // Orbital halo ring around satellite
    const ringMat = track(
      new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const ring = new THREE.Mesh(satRingGeo, ringMat);
    ring.rotation.x = Math.PI * (0.35 + idx * 0.12);
    ring.rotation.y = Math.PI * (idx * 0.25);
    group.add(ring);

    // Additive optical glow sprite behind satellite
    const spriteMat = track(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: node.color,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const halo = new THREE.Sprite(spriteMat);
    halo.scale.set(1.05, 1.05, 1);
    group.add(halo);

    satMeshes.push(mesh);
    satGroups.push({ group, mesh, ring, halo, node, targetScale: 1.0, currentScale: 1.0 });

    // Curved Bezier Conduit from Router Core to Agent Node
    const mid = new THREE.Vector3().addVectors(originVec, pos).multiplyScalar(0.5);
    mid.y += (idx % 2 === 0 ? 0.34 : -0.34);
    mid.x += (idx % 2 === 0 ? 0.18 : -0.18);
    const curve = new THREE.QuadraticBezierCurve3(originVec.clone(), mid, pos.clone());
    conduitCurves.push(curve);

    const tubeGeo = track(new THREE.TubeGeometry(curve, 24, 0.011, 6, false));
    const tubeMat = track(
      new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const tube = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(tube);
    conduitMeshes.push(tube);
  });

  // 4. Color-Coded Instanced Data Packets along Bezier Conduits (1 draw call)
  const packetCount = 48;
  const packetGeo = track(new THREE.SphereGeometry(0.032, 8, 8));
  const packetMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const packets = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
  packets.frustumCulled = false;

  const tempColor = new THREE.Color();
  for (let i = 0; i < packetCount; i++) {
    const node = AGENT_NODES[i % AGENT_NODES.length];
    tempColor.setHex(node.color);
    packets.setColorAt(i, tempColor);
  }
  if (packets.instanceColor) packets.instanceColor.needsUpdate = true;
  scene.add(packets);

  // 5. Studio 3-Point Lighting Rig
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.75));
  const keyLight = new THREE.DirectionalLight(0x00f0c8, 1.85);
  keyLight.position.set(3.5, 4.5, 5.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.25);
  rimLight.position.set(-4.0, -2.5, -3.5);
  scene.add(rimLight);

  const corePointLight = new THREE.PointLight(0x00f0c8, 1.4, 7.5);
  corePointLight.position.set(0, 0, 0);
  scene.add(corePointLight);

  // State & Pre-allocated Loop Objects (zero allocation in animate)
  let activeAgentId = AGENT_NODES[0].id;
  let hoveredAgentId = null;
  let targetCamPos = null;
  let pulseLevel = 0;
  let isVisible = true;
  let isContextLost = false;
  let rafId = 0;
  let lastDeg = -1;

  const dummy = new THREE.Object3D();
  const ptVec = new THREE.Vector3();
  const projVec = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const mouseTarget = new THREE.Vector2(0, 0);
  const mouseCurrent = new THREE.Vector2(0, 0);
  let downPos = { x: 0, y: 0 };

  const projectedPayload = AGENT_NODES.map((n) => ({
    id: n.id,
    x: 0,
    y: 0,
    visible: false,
  }));

  function updatePointerNDC(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    mouseTarget.set(pointer.x, pointer.y);
  }

  const onPointerDown = (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    targetCamPos = null;
  };

  let hoverThrottle = 0;
  const onPointerMove = (e) => {
    updatePointerNDC(e);
    const now = performance.now();
    if (now - hoverThrottle < 32) return;
    hoverThrottle = now;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(satMeshes, false);
    const nextHover = hits.length > 0 ? hits[0].object.userData.id : null;
    if (nextHover !== hoveredAgentId) {
      hoveredAgentId = nextHover;
      canvas.style.cursor = hoveredAgentId ? 'pointer' : '';
      refreshNodeStates();
    }
  };

  const onPointerLeave = () => {
    mouseTarget.set(0, 0);
    if (hoveredAgentId) {
      hoveredAgentId = null;
      canvas.style.cursor = '';
      refreshNodeStates();
    }
  };

  const onPointerUp = (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
    updatePointerNDC(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(satMeshes, false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.id;
      focusAgent(id);
      onSelectAgent?.(id);
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerup', onPointerUp);

  function refreshNodeStates() {
    satGroups.forEach((item, idx) => {
      const isFocused = item.node.id === activeAgentId;
      const isHovered = item.node.id === hoveredAgentId;
      item.targetScale = isFocused ? 1.38 : isHovered ? 1.22 : 1.0;
      item.mesh.material.emissiveIntensity = isFocused ? 0.95 : isHovered ? 0.65 : 0.32;
      item.ring.material.opacity = isFocused ? 0.85 : isHovered ? 0.65 : 0.3;
      item.halo.material.opacity = isFocused ? 0.72 : isHovered ? 0.58 : 0.34;
      conduitMeshes[idx].material.opacity = isFocused ? 0.68 : 0.2;
    });
  }

  function focusAgent(id) {
    const node = AGENT_NODES.find((n) => n.id === id);
    if (!node) return;
    activeAgentId = id;
    targetFocusColor.setHex(node.color);
    coreHaloMat.color.setHex(node.color);
    corePointLight.color.setHex(node.color);
    pulseLevel = 1.0;
    refreshNodeStates();
  }

  function alignSweetSpot() {
    targetCamPos = sweetSpot.clone();
  }

  function revealDepth() {
    targetCamPos = new THREE.Vector3(3.45, 1.3, 4.25);
  }

  function setAutoOrbit(enabled) {
    controls.autoRotate = Boolean(enabled) && !reducedMotion;
  }

  // Responsive ResizeObserver on stage container
  let viewW = initW;
  let viewH = initH;
  const handleResize = () => {
    const w = Math.max(stageEl.clientWidth, 1);
    const h = Math.max(stageEl.clientHeight, 1);
    if (w === viewW && h === viewH) return;
    viewW = w;
    viewH = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  let resizeObs = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(stageEl);
  } else {
    window.addEventListener('resize', handleResize);
  }

  // WebGL Context Loss / Restore
  const onContextLost = (e) => {
    e.preventDefault();
    isContextLost = true;
    cancelAnimationFrame(rafId);
    onContextFailure?.();
  };
  const onContextRestored = () => {
    isContextLost = false;
    startLoop();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  const clock = new THREE.Clock();

  // Pause render loop when scrolled off-screen
  let interObs = null;
  if (typeof IntersectionObserver !== 'undefined') {
    interObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVis = Boolean(entry && entry.isIntersecting);
        if (nextVis !== isVisible) {
          isVisible = nextVis;
          if (isVisible && !isContextLost) {
            clock.getDelta();
            startLoop();
          } else {
            cancelAnimationFrame(rafId);
          }
        }
      },
      { threshold: 0.01 }
    );
    interObs.observe(canvas);
  }

  const onVisibilityChange = () => {
    if (!document.hidden && isVisible && !isContextLost) {
      clock.getDelta();
      startLoop();
    } else if (document.hidden) {
      cancelAnimationFrame(rafId);
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const animate = () => {
    if (!isVisible || document.hidden || isContextLost) return;
    rafId = requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Smooth mouse parallax & core focus color
    mouseCurrent.lerp(mouseTarget, 0.06);
    starUniforms.uMouse.value.copy(mouseCurrent);
    plasmaUniforms.uFocusColor.value.lerp(targetFocusColor, 0.07);
    pulseLevel = Math.max(0, pulseLevel - delta * 1.6);
    plasmaUniforms.uPulse.value = pulseLevel;

    if (!reducedMotion) {
      plasmaUniforms.uTime.value = elapsed;
      starUniforms.uTime.value = elapsed;

      cage.rotation.y = elapsed * 0.2;
      cage.rotation.x = elapsed * 0.12;
      gyroRing1.rotation.z = elapsed * 0.35;
      gyroRing2.rotation.x = elapsed * -0.28;
      gyroRing2.rotation.z = elapsed * 0.16;

      satGroups.forEach((item, idx) => {
        item.mesh.rotation.y = elapsed * (0.45 + idx * 0.08);
        item.mesh.rotation.x = elapsed * 0.25;
        item.ring.rotation.z = elapsed * (idx % 2 === 0 ? 0.6 : -0.6);
        // Smooth scale interpolation
        item.currentScale += (item.targetScale - item.currentScale) * 0.12;
        item.group.scale.setScalar(item.currentScale);
      });

      // Stream InstancedMesh packets along curved Bezier conduits
      for (let i = 0; i < packetCount; i++) {
        const branchIdx = i % AGENT_NODES.length;
        const isFocusedStream = AGENT_NODES[branchIdx].id === activeAgentId;
        const speed = isFocusedStream ? 0.62 : 0.36;
        const t = (elapsed * speed + i / packetCount) % 1;
        conduitCurves[branchIdx].getPoint(t, ptVec);
        dummy.position.copy(ptVec);
        const s = (isFocusedStream ? 1.35 : 0.9) * Math.sin(t * Math.PI);
        dummy.scale.setScalar(Math.max(s, 0.2));
        dummy.updateMatrix();
        packets.setMatrixAt(i, dummy.matrix);
      }
      packets.instanceMatrix.needsUpdate = true;
    } else {
      satGroups.forEach((item) => {
        item.group.scale.setScalar(item.targetScale);
      });
    }

    if (targetCamPos) {
      camera.position.lerp(targetCamPos, 0.085);
      if (camera.position.distanceTo(targetCamPos) < 0.025) targetCamPos = null;
    }

    controls.update();

    const angleDeg = Math.round(camera.position.angleTo(sweetSpot) * (180 / Math.PI));
    if (angleDeg !== lastDeg) {
      lastDeg = angleDeg;
      onAngleChange?.(angleDeg);
    }

    // Project 3D satellite positions to 2D stage coordinates for HUD pins
    if (onProjectNodes) {
      for (let i = 0; i < satGroups.length; i++) {
        satGroups[i].group.getWorldPosition(projVec);
        projVec.y += 0.36;
        projVec.project(camera);
        const inFront = projVec.z >= -1 && projVec.z <= 1;
        projectedPayload[i].x = (projVec.x * 0.5 + 0.5) * viewW;
        projectedPayload[i].y = (-projVec.y * 0.5 + 0.5) * viewH;
        projectedPayload[i].visible = inFront;
      }
      onProjectNodes(projectedPayload);
    }

    renderer.render(scene, camera);
  };

  function startLoop() {
    cancelAnimationFrame(rafId);
    animate();
  }

  refreshNodeStates();
  startLoop();

  return {
    focusAgent,
    alignSweetSpot,
    revealDepth,
    setAutoOrbit,
    dispose() {
      cancelAnimationFrame(rafId);
      resizeObs ? resizeObs.disconnect() : window.removeEventListener('resize', handleResize);
      interObs?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((d) => d.dispose?.());
      controls.dispose();
      renderer.dispose();
    },
  };
}

window.AGENT_NODES = AGENT_NODES;
window.initSwarmScene = initSwarmScene;
})();
