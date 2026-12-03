export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  kind: 'Live capture' | 'Repository asset' | 'Project photo';
}

export interface ProjectCover {
  src: string;
  alt: string;
  kind: 'Live capture' | 'Repository asset' | 'Project photo';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  year: string;
  category: 'AI & IoT' | 'AI & Automation' | 'Cybersecurity' | 'RAG & Full-Stack';
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  cover?: ProjectCover;
  media?: ProjectMedia[];
  verifiedNote: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agrilink-ai',
    title: 'Agri Link AI',
    subtitle: 'ORBIT-X smart agriculture & IoT telemetry',
    tagline: 'Real-time field telemetry, anomaly detection, and a cloud command console.',
    year: '2026',
    category: 'AI & IoT',
    problem:
      'Field sensors produce noisy readings, and if an anomaly goes unnoticed for hours, crops take damage or hardware fails.',
    solution:
      'I wired ESP32 sensor nodes to a Node.js command server, a Python LSTM + Autoencoder service for anomaly detection, and ThingsBoard for cloud sync.',
    architecture:
      'ESP32 firmware → Node.js server & health checks → Python AI service (LSTM + Autoencoders) → ThingsBoard IoT cloud & web command console.',
    stack: ['JavaScript', 'Node.js', 'Python', 'ESP32', 'LSTM', 'Autoencoders', 'ThingsBoard'],
    features: [
      'Reads 15+ agricultural and environmental sensor parameters in real time',
      'Runs an LSTM + Autoencoder microservice to flag unusual sensor drift',
      'Keeps local edge processing running while syncing state to ThingsBoard',
      'Includes a web command hub hosted on GitHub Pages',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/IOT_application',
    liveUrl: 'https://vijaymahes9080.github.io/IOT_application/',
    imageUrl: 'https://raw.githubusercontent.com/vijaymahes9080/IOT_application/main/assets/hero_banner.png',
    cover: {
      src: './assets/projects/agrilink/live-console.png',
      alt: 'Agri Link AI / ORBIT-X mission console running with live telemetry panels',
      kind: 'Live capture',
    },
    media: [
      {
        src: './assets/projects/agrilink/live-console.png',
        alt: 'Agri Link AI live console showing satellite telemetry, decision engine, and sensor readings',
        caption: 'Live console — captured from the public deployment.',
        kind: 'Live capture',
      },
      {
        src: './assets/projects/agrilink/dashboard-preview.png',
        alt: 'ORBIT-X mission control dashboard concept from the project repository',
        caption: 'Mission control dashboard asset from the project repository.',
        kind: 'Repository asset',
      },
      {
        src: './assets/projects/agrilink/circuit-diagram.png',
        alt: 'ESP32 sensor and telemetry circuit schematic from the project repository',
        caption: 'ESP32 telemetry schematic from the project repository.',
        kind: 'Repository asset',
      },
      {
        src: './assets/projects/agrilink/hardware-setup.jpg',
        alt: 'ESP32, soil moisture, DHT11, and ultrasonic sensor wiring diagram',
        caption: 'Sensor wiring and hardware map from the project repository.',
        kind: 'Repository asset',
      },
      {
        src: './assets/projects/agrilink/hero-banner.png',
        alt: 'ORBIT-X hero artwork used in the Agri Link AI repository',
        caption: 'Repository hero artwork for the ORBIT-X mission framing.',
        kind: 'Repository asset',
      },
    ],
    verifiedNote: 'Source: github.com/vijaymahes9080/IOT_application',
  },
  {
    id: 'repovision-ai',
    title: 'RepoVision AI',
    subtitle: 'Evidence-first GitHub analyzer & LinkedIn publisher',
    tagline: 'Repository analysis that refuses to publish claims the code cannot support.',
    year: '2026',
    category: 'AI & Automation',
    problem:
      'When LLMs write developer posts about a repo, they routinely invent metrics, guess frameworks, or exaggerate what the code actually does.',
    solution:
      'Built a static analyzer that extracts real signals from a repository first, then checks every generated LinkedIn draft against stored evidence IDs before allowing export or publishing.',
    architecture:
      'React + TypeScript + Vite → FastAPI backend → GitHub snapshot & static analyzer → multi-LLM engine + fact verifier → LinkedIn OAuth PKCE & PNG/PDF exporter.',
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'Tailwind CSS', 'Playwright'],
    features: [
      'Detects tech stack, API routes, CI/test files, and static security patterns deterministically',
      'Supports Gemini, Grok, Groq, OpenRouter, DeepSeek, OpenAI, and local Ollama',
      'Blocks drafts that contain unverified numbers, invented URLs, or unsupported claims',
      'Exports PNG banners and multi-page PDF carousels in the browser, with LinkedIn OAuth PKCE',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
    liveUrl:
      'https://vijaymahes9080.github.io/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher/',
    cover: {
      src: './assets/projects/repovision/live-analyzer.png',
      alt: 'RepoVision AI repository analyzer interface captured from the public deployment',
      kind: 'Live capture',
    },
    media: [
      {
        src: './assets/projects/repovision/live-analyzer.png',
        alt: 'RepoVision AI analyzer with repository URL input and evidence-first workflow',
        caption: 'Analyzer workspace captured from the public deployment.',
        kind: 'Live capture',
      },
    ],
    verifiedNote: 'Source: github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
  },
  {
    id: 'ai-job-hunter',
    title: 'AI Job Hunter',
    subtitle: 'Transparent job matching & career workspace',
    tagline: 'Transparent job matching with a human approval gate before every application.',
    year: '2026',
    category: 'AI & Automation',
    problem:
      'Most job boards hide why a role matched your profile, and blind auto-apply scripts send out half-baked applications without asking.',
    solution:
      'Built a job workspace that pulls from public ATS feeds, scores matches with a visible formula, lists missing skills, and requires manual approval before any submission.',
    architecture:
      'React 19 + TypeScript + Vite → Express 5 API (Zod, JWT, CSRF, rate limits) → PostgreSQL / pg-mem → public ATS connectors (Remotive, Greenhouse, Lever).',
    stack: ['React 19', 'TypeScript', 'Express 5', 'PostgreSQL', 'Tailwind CSS', 'Vitest', 'Docker'],
    features: [
      'Pulls open roles from Remotive, Greenhouse, and Lever public APIs',
      'Shows exact matching and missing skills alongside the scoring weights',
      'Screens for duplicate listings and includes evidence-labelled interview prep',
      'Enforces a manual approval step (Prepared → Approved → Submitted)',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
    liveUrl:
      'https://vijaymahes9080.github.io/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply/',
    cover: {
      src: './assets/projects/jobhunter/live-signin.png',
      alt: 'AI Job Hunter sign-in screen captured from the public deployment',
      kind: 'Live capture',
    },
    media: [
      {
        src: './assets/projects/jobhunter/live-signin.png',
        alt: 'AI Job Hunter sign-in screen with demo workspace entry and evidence-first workflow notes',
        caption: 'Sign-in and demo entry captured from the public deployment.',
        kind: 'Live capture',
      },
    ],
    verifiedNote: 'Source: github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
  },
  {
    id: 'finshield-360',
    title: 'FinShield 360',
    subtitle: 'Financial awareness & cyber hygiene concept',
    tagline: 'A practical threat model for everyday payment and phishing scams.',
    year: 'Concept',
    category: 'Cybersecurity',
    problem:
      'Students and everyday users run into payment scams and phishing links long before anyone teaches them how to spot them.',
    solution:
      'Designed a financial safety and cyber-hygiene concept focused on practical scam awareness for daily digital transactions.',
    architecture:
      'Concept and threat-modeling scope only — no public repository is published for this project.',
    stack: ['Cybersecurity Awareness', 'Financial Literacy', 'Threat Modeling'],
    features: [
      'Practical checklists for UPI, card, and phishing safety',
      'Threat-model outline covering common payment and social-engineering scams',
    ],
    verifiedNote: 'Concept scope only (no public GitHub repository).',
  },
  {
    id: 'foundryiq-rag',
    title: 'FoundryIQ',
    subtitle: 'Azure AI Foundry RAG & query routing',
    tagline: 'Hybrid retrieval that keeps Azure AI answers pinned to source documents.',
    year: 'Lab',
    category: 'RAG & Full-Stack',
    problem:
      'Searching across scattered technical docs with plain keyword search misses context, while pure LLM answers tend to drift.',
    solution:
      'Built a RAG assistant on Azure AI Foundry that pairs semantic vector search with keyword lookup and routes queries to grounded answers.',
    architecture:
      'User query → query router → hybrid vector + keyword index → grounded Azure AI Foundry response.',
    stack: ['Azure AI Foundry', 'RAG', 'Vector Search', 'Python'],
    features: [
      'Hybrid semantic and keyword retrieval over technical docs',
      'Query routing tuned for low-latency document lookups',
      'Built using Microsoft Azure AI Foundry agent workflows',
    ],
    verifiedNote: 'Built during Azure AI Foundry coursework & lab tracks.',
  },
  {
    id: 'solarconnect',
    title: 'SolarConnect',
    subtitle: 'Solar sizing & installer MERN platform',
    tagline: 'A MERN platform for solar sizing, payback estimates, and installer workflows.',
    year: '2025',
    category: 'RAG & Full-Stack',
    problem:
      'Homeowners comparing rooftop solar quotes rarely have a clear way to estimate system size and payback before calling an installer.',
    solution:
      'Built a MERN application with separate views for homeowners and installers, centered around a solar sizing and ROI estimator.',
    architecture:
      'React client → Express + Node.js REST API → MongoDB persistence (consumer and installer views).',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    features: [
      'Interactive solar capacity and ROI estimator',
      'Separate workflows for consumers and solar installers',
      'MongoDB + Express REST APIs with role-based views',
    ],
    cover: {
      src: './assets/projects/solarconnect/solar-panel.jpg',
      alt: 'Rooftop solar panels at sunrise, project media from the SolarConnect repository',
      kind: 'Project photo',
    },
    media: [
      {
        src: './assets/projects/solarconnect/solar-panel.jpg',
        alt: 'Rooftop solar array at sunrise used in the SolarConnect project',
        caption: 'Solar array project media supplied with the repository.',
        kind: 'Project photo',
      },
      {
        src: './assets/projects/solarconnect/solar.jpg',
        alt: 'Hand releasing a house key above a rooftop solar installation',
        caption: 'Homeowner handoff imagery from the SolarConnect repository.',
        kind: 'Project photo',
      },
      {
        src: './assets/projects/solarconnect/growth.jpg',
        alt: 'Solar installer holding a connected network of panels and devices',
        caption: 'Installer network imagery from the SolarConnect repository.',
        kind: 'Project photo',
      },
      {
        src: './assets/projects/solarconnect/explain.jpg',
        alt: 'Two people reviewing a solar panel and plans together',
        caption: 'Consultation imagery from the SolarConnect repository.',
        kind: 'Project photo',
      },
    ],
    verifiedNote: 'Full-stack MERN project record.',
  },
];

export const PROJECT_CATEGORIES = [
  'All systems',
  'AI & IoT',
  'AI & Automation',
  'Cybersecurity',
  'RAG & Full-Stack',
] as const;

export type ProjectFilter = (typeof PROJECT_CATEGORIES)[number];
