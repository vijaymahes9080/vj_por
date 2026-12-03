export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & IoT' | 'AI & Automation' | 'Cybersecurity' | 'RAG & Full-Stack';
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  verifiedNote: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agrilink-ai',
    title: 'AGRI LINK AI (ORBIT-X)',
    subtitle: 'Smart Agriculture & IoT Telemetry',
    category: 'AI & IoT',
    problem:
      'Field sensors produce noisy readings, and if an anomaly goes unnoticed for hours, crops take damage or hardware fails.',
    solution:
      'I wired ESP32 sensor nodes to a Node.js command server, a Python LSTM + Autoencoder service for anomaly detection, and ThingsBoard for cloud sync.',
    architecture:
      'ESP32 Firmware (firmware_agri_link.ino) → Node.js Server & Health Check → Python ai_service (LSTM + Autoencoders) → ThingsBoard IoT Cloud & Web Command Console.',
    stack: ['JavaScript', 'Node.js', 'Python', 'ESP32', 'LSTM / Autoencoders', 'ThingsBoard'],
    features: [
      'Reads 15+ agricultural and environmental sensor parameters in real time',
      'Runs an LSTM + Autoencoder microservice to flag unusual sensor drift',
      'Keeps local edge processing running while syncing state to ThingsBoard',
      'Includes a web command hub hosted on GitHub Pages',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/IOT_application',
    liveUrl: 'https://vijaymahes9080.github.io/IOT_application/',
    imageUrl: 'https://raw.githubusercontent.com/vijaymahes9080/IOT_application/main/assets/hero_banner.png',
    verifiedNote: 'Source: github.com/vijaymahes9080/IOT_application',
  },
  {
    id: 'repovision-ai',
    title: 'RepoVision AI',
    subtitle: 'Evidence-First GitHub Analyzer & LinkedIn Publisher',
    category: 'AI & Automation',
    problem:
      'When LLMs write developer posts about a repo, they routinely invent metrics, guess frameworks, or exaggerate what the code actually does.',
    solution:
      'Built a static analyzer that extracts real signals from a repository first, then checks every generated LinkedIn draft against stored evidence IDs before allowing export or publishing.',
    architecture:
      'React + TypeScript + Vite UI → FastAPI Backend → GitHub Snapshot & Static Analyzer → Multi-LLM Engine + Fact Verifier → LinkedIn OAuth PKCE & PNG/PDF Exporter.',
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'Tailwind CSS', 'Playwright'],
    features: [
      'Detects tech stack, API routes, CI/test files, and static security patterns deterministically',
      'Supports Gemini, Grok, Groq, OpenRouter, DeepSeek, OpenAI, and local Ollama',
      'Blocks drafts that contain unverified numbers, invented URLs, or unsupported claims',
      'Exports PNG banners and multi-page PDF carousels in the browser, with LinkedIn OAuth PKCE',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
    verifiedNote: 'Source: github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
  },
  {
    id: 'ai-job-hunter',
    title: 'AI Job Hunter',
    subtitle: 'Transparent Job Matching & Career Workspace',
    category: 'AI & Automation',
    problem:
      'Most job boards hide why a role matched your profile, and blind auto-apply scripts send out half-baked applications without asking.',
    solution:
      'Built a job workspace that pulls from public ATS feeds, scores matches with a visible formula, lists missing skills, and requires manual approval before any submission.',
    architecture:
      'React 19 + TypeScript + Vite → Express 5 API (Zod, JWT, CSRF, Rate Limits) → PostgreSQL / pg-mem → Public ATS Connectors (Remotive, Greenhouse, Lever).',
    stack: ['React 19', 'TypeScript', 'Express 5', 'PostgreSQL', 'Tailwind CSS', 'Vitest', 'Docker'],
    features: [
      'Pulls open roles from Remotive, Greenhouse, and Lever public APIs',
      'Shows exact matching and missing skills alongside the scoring weights',
      'Screens for duplicate listings and includes evidence-labelled interview prep',
      'Enforces a manual approval step (Prepared → Approved → Submitted)',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
    verifiedNote: 'Source: github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
  },
  {
    id: 'finshield-360',
    title: 'FINSHIELD 360',
    subtitle: 'Financial Awareness & Cyber Hygiene Concept',
    category: 'Cybersecurity',
    problem:
      'Students and everyday users run into payment scams and phishing links long before anyone teaches them how to spot them.',
    solution:
      'Designed a financial safety and cyber-hygiene concept focused on practical scam awareness for daily digital transactions.',
    architecture:
      'Concept & threat-modeling scope only — no public repository is published for this project.',
    stack: ['Cybersecurity Awareness', 'Financial Literacy', 'Threat Modeling'],
    features: [
      'Practical checklists for UPI, card, and phishing safety',
      'Threat-model outline covering common payment and social-engineering scams',
    ],
    verifiedNote: 'Concept scope only (no public GitHub repository).',
  },
  {
    id: 'foundryiq-rag',
    title: 'FoundryIQ Knowledge Agent',
    subtitle: 'Azure AI Foundry RAG & Query Routing',
    category: 'RAG & Full-Stack',
    problem:
      'Searching across scattered technical docs with plain keyword search misses context, while pure LLM answers tend to drift.',
    solution:
      'Built a RAG assistant on Azure AI Foundry that pairs semantic vector search with keyword lookup and routes queries to grounded answers.',
    architecture:
      'User Query → Query Router → Hybrid Vector + Keyword Index → Grounded Azure AI Foundry Response.',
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
    subtitle: 'Solar Sizing & Installer MERN Platform',
    category: 'RAG & Full-Stack',
    problem:
      'Homeowners comparing rooftop solar quotes rarely have a clear way to estimate system size and payback before calling an installer.',
    solution:
      'Built a MERN application with separate views for homeowners and installers, centered around a solar sizing and ROI estimator.',
    architecture:
      'React Client → Express + Node.js REST API → MongoDB Persistence (Consumer & Installer Views).',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    features: [
      'Interactive solar capacity and ROI estimator',
      'Separate workflows for consumers and solar installers',
      'MongoDB + Express REST APIs with role-based views',
    ],
    verifiedNote: 'Full-stack MERN project record.',
  },
];
