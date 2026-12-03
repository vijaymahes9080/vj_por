(function () {
const CREDENTIALS = window.CREDENTIALS || [];

const AGENT_FALLBACK = [
  { id: 'rag', label: 'FoundryIQ RAG', summary: 'Enterprise RAG & knowledge retrieval agent pipelines with Azure AI Foundry & vector indexing.' },
  { id: 'orchestrator', label: 'Multi-Agent Swarm', summary: 'Multi-Agent Orchestrator coordinating specialized tool-calling agents and state routing.' },
  { id: 'mern', label: 'MERN Full-Stack', summary: 'Production MongoDB, Express, React & Node.js applications: SolarConnect, WREN, RED STREAM.' },
  { id: 'cloud', label: 'Azure AI & Cloud', summary: '140+ Microsoft Azure AI, Security, IBM Data Science & ML credentials + Cognia 2026.' },
];

const SYSTEMS = {
  foundryiq: {
    tag: 'AZURE AI · RAG',
    title: 'FoundryIQ Knowledge Agent',
    desc: 'Retrieval-Augmented Generation assistant grounding answers in indexed technical documents with low-latency query routing.',
    points: [
      'Hybrid semantic + keyword retrieval pipeline for accurate technical grounding',
      'Low-latency query routing across indexed enterprise documentation',
      'Built on Microsoft Azure AI Foundry agent workflows',
    ],
    stack: ['Azure AI Foundry', 'RAG', 'Vector Search', 'Python'],
  },
  orchestrator: {
    tag: 'AGENTIC AI · ROUTING',
    title: 'Multi-Agent Orchestrator',
    desc: 'Coordinated multi-agent workflow decomposing user objectives into specialized tool-calling subtasks.',
    points: [
      'Supervisor-worker task decomposition and deterministic state routing',
      'Structured tool-calling contracts with error recovery',
      'Designed for scalable multi-step reasoning pipelines',
    ],
    stack: ['Multi-Agent AI', 'Tool Calling', 'Python', 'State Routing'],
  },
  solarconnect: {
    tag: 'MERN · CLEAN ENERGY',
    title: 'SolarConnect',
    desc: 'Full-stack solar platform connecting consumers, installers, and sizing calculators in a responsive MERN interface.',
    points: [
      'Interactive solar sizing & ROI estimation workflow',
      'MongoDB + Express REST APIs with React state management',
      'Role-aware consumer and installer views',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  wren: {
    tag: 'MERN · WEB PLATFORM',
    title: 'WREN',
    desc: 'Modern full-stack web application engineered with modular REST APIs and clean state management.',
    points: [
      'Modular RESTful backend with structured validation',
      'Responsive component-driven frontend architecture',
      'Optimized API payload design for snappy UX',
    ],
    stack: ['MERN Stack', 'REST API', 'React', 'Node.js'],
  },
  callcenter: {
    tag: 'AI SUPPORT · WORKFLOW',
    title: 'Call Center Assistance',
    desc: 'Intelligent call-triage and response assistance tool reducing resolution time for support operators.',
    points: [
      'Real-time intent classification and suggested response drafting',
      'Grounded knowledge-base lookup for operator accuracy',
      'Streamlined triage dashboard UX',
    ],
    stack: ['Applied AI', 'RAG', 'NLP', 'Web UI'],
  },
  redstream: {
    tag: 'FULL-STACK · HEALTHCARE',
    title: 'RED STREAM',
    desc: 'Blood-donor discovery and emergency coordination web platform built for rapid real-world access.',
    points: [
      'Fast blood-group & location filtering for emergency requests',
      'Donor registration and availability tracking',
      'Mobile-ready interface built for urgent field usability',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
};

const readoutBadge = document.getElementById('readout-badge');
const readoutText = document.getElementById('readout-text');
const anglePill = document.getElementById('angle-pill');
const liveRegion = document.getElementById('aria-live-region');
const agentBtns = document.querySelectorAll('.agent-btn');
const nodePins = document.querySelectorAll('.node-pin');
const pinMap = new Map(Array.from(nodePins).map((el) => [el.dataset.agent, el]));
const projectCards = document.querySelectorAll('.matrix-card[data-agent]');

let agentSpecs = AGENT_FALLBACK;

function selectAgent(id) {
  const spec = agentSpecs.find((a) => a.id === id);
  if (!spec) return;
  agentBtns.forEach((btn) => {
    const active = btn.dataset.agent === id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  nodePins.forEach((pin) => {
    pin.classList.toggle('active', pin.dataset.agent === id);
  });
  projectCards.forEach((card) => {
    card.classList.toggle('highlighted', card.dataset.agent === id);
  });
  if (readoutBadge) {
    readoutBadge.textContent = spec.label;
    if (spec.hex) readoutBadge.style.setProperty('--readout-color', spec.hex);
  }
  if (readoutText) readoutText.textContent = spec.summary;
  if (liveRegion) liveRegion.textContent = `Focused agent node ${spec.label}.`;
}

let sceneCtrl = null;
try {
  if (window.AGENT_NODES) agentSpecs = window.AGENT_NODES;
  if (typeof window.initSwarmScene === 'function') {
    sceneCtrl = window.initSwarmScene({
      canvas: document.getElementById('swarm-canvas'),
      onSelectAgent: (id) => selectAgent(id),
      onAngleChange: (deg) => {
        if (!anglePill) return;
        const aligned = deg <= 4;
        anglePill.classList.toggle('aligned', aligned);
        anglePill.innerHTML = `<i class="hud-dot"></i> ${aligned ? `ALIGNED · ${deg}°` : `3D DEPTH · ${deg}°`}`;
      },
      onProjectNodes: (nodes) => {
        for (let i = 0; i < nodes.length; i++) {
          const item = nodes[i];
          const el = pinMap.get(item.id);
          if (!el) continue;
          if (!item.visible) {
            el.style.opacity = '0';
            continue;
          }
          el.style.opacity = '1';
          el.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
        }
      },
      onContextFailure: () => {
        document.getElementById('webgl-fallback')?.classList.add('visible');
      },
    });
  } else {
    document.getElementById('webgl-fallback')?.classList.add('visible');
  }
} catch {
  document.getElementById('webgl-fallback')?.classList.add('visible');
}

function handleAgentPick(id) {
  selectAgent(id);
  sceneCtrl?.focusAgent(id);
}

agentBtns.forEach((btn) => {
  btn.addEventListener('click', () => handleAgentPick(btn.dataset.agent));
});

nodePins.forEach((pin) => {
  pin.addEventListener('click', () => handleAgentPick(pin.dataset.agent));
});

document.getElementById('btn-align')?.addEventListener('click', () => sceneCtrl?.alignSweetSpot());
document.getElementById('btn-depth')?.addEventListener('click', () => sceneCtrl?.revealDepth());

const orbitBtn = document.getElementById('btn-orbit');
let autoOrbitOn = false;
orbitBtn?.addEventListener('click', () => {
  autoOrbitOn = !autoOrbitOn;
  orbitBtn.setAttribute('aria-pressed', String(autoOrbitOn));
  orbitBtn.textContent = autoOrbitOn ? 'Auto-Orbit: On' : 'Auto-Orbit';
  sceneCtrl?.setAutoOrbit(autoOrbitOn);
});

// Holographic portrait pointer tilt
const holo = document.getElementById('holo-portrait');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (holo && !reducedMotion) {
  holo.addEventListener('pointermove', (e) => {
    const r = holo.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
    holo.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  holo.addEventListener('pointerleave', () => { holo.style.transform = ''; });
}

// Systems Domain Filter Tabs
const domainTabs = document.querySelectorAll('.tab-btn[data-filter]');
const systemCards = document.querySelectorAll('#systems-grid .matrix-card');
domainTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const f = tab.dataset.filter;
    domainTabs.forEach((t) => t.classList.toggle('active', t === tab));
    systemCards.forEach((card) => {
      card.hidden = f !== 'all' && card.dataset.agent !== f;
    });
  });
});

// System Architecture Modal
const sysModal = document.getElementById('sys-modal');
const sysClose = document.getElementById('sys-close');
const sysTag = document.getElementById('sys-tag');
const sysTitle = document.getElementById('sys-title');
const sysDesc = document.getElementById('sys-desc');
const sysPoints = document.getElementById('sys-points');
const sysStack = document.getElementById('sys-stack');
let lastFocused = null;

function openSysModal(key) {
  const data = SYSTEMS[key];
  if (!data || !sysModal) return;
  lastFocused = document.activeElement;
  sysTag.textContent = data.tag;
  sysTitle.textContent = data.title;
  sysDesc.textContent = data.desc;
  sysPoints.innerHTML = data.points.map((p) => `<li>${p}</li>`).join('');
  sysStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join('');
  sysModal.hidden = false;
  sysClose?.focus();
}
function closeSysModal() {
  if (sysModal) sysModal.hidden = true;
  lastFocused?.focus?.();
}

systemCards.forEach((card) => {
  card.addEventListener('click', () => openSysModal(card.dataset.sys));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSysModal(card.dataset.sys);
    }
  });
});
sysClose?.addEventListener('click', closeSysModal);
sysModal?.addEventListener('click', (e) => { if (e.target === sysModal) closeSysModal(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sysModal && !sysModal.hidden) closeSysModal(); });

// Command Dock Scroll Spy
const dockLinks = document.querySelectorAll('.command-dock a[data-dock]');
const sections = document.querySelectorAll('#hero, main section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    dockLinks.forEach((a) => a.classList.toggle('active', a.dataset.dock === entry.target.id));
  });
}, { threshold: 0.35 });
sections.forEach((s) => observer.observe(s));

// Credential Console with Pagination (12 per page)
const credGrid = document.getElementById('cred-grid');
const credCount = document.getElementById('cred-count');
const searchInput = document.getElementById('cred-search');
const chips = document.querySelectorAll('.chip[data-cat]');
const loadMoreBtn = document.getElementById('cred-load-more');

let activeCat = 'all';
let query = '';
let visibleLimit = 12;
const PAGE_SIZE = 12;

function renderCredentials() {
  if (!credGrid) return;
  const q = query.trim().toLowerCase();
  const list = CREDENTIALS.filter((c) => {
    const okCat = activeCat === 'all' || c.folder === activeCat;
    const okQ = !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.path.toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (credCount) credCount.textContent = `${list.length} / ${CREDENTIALS.length} CREDENTIALS`;

  if (!list.length) {
    credGrid.innerHTML = '<p style="color:var(--ink-muted);">No matching credentials found.</p>';
    if (loadMoreBtn) loadMoreBtn.hidden = true;
    return;
  }

  const slice = q ? list : list.slice(0, visibleLimit);
  credGrid.innerHTML = slice
    .map(
      (c) => `
      <a class="cred-card" href="${encodeURI(c.path)}" target="_blank" rel="noopener">
        <small>${c.ext} · ${c.folder}</small>
        <strong>${c.title}</strong>
      </a>`
    )
    .join('');

  if (loadMoreBtn) {
    const remaining = list.length - slice.length;
    loadMoreBtn.hidden = Boolean(q) || remaining <= 0;
    loadMoreBtn.textContent = `Load More (${remaining} remaining)`;
  }
}

loadMoreBtn?.addEventListener('click', () => {
  visibleLimit += PAGE_SIZE;
  renderCredentials();
});

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    activeCat = chip.dataset.cat;
    visibleLimit = PAGE_SIZE;
    chips.forEach((c) => c.classList.toggle('active', c === chip));
    renderCredentials();
  });
});

searchInput?.addEventListener('input', (e) => {
  query = e.target.value;
  renderCredentials();
});

renderCredentials();
selectAgent('rag');

window.addEventListener('beforeunload', () => sceneCtrl?.dispose());
})();
