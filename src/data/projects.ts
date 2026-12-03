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
    subtitle: 'IoT-Based Smart Agriculture & Telemetry Intelligence',
    category: 'AI & IoT',
    problem:
      'Agricultural and remote edge environments generate noisy multi-sensor telemetry where delayed anomaly detection leads to crop stress or hardware downtime.',
    solution:
      'Built a hybrid edge-to-cloud telemetry platform bridging ESP32 sensor firmware with a Node.js command server, Python AI anomaly service, and ThingsBoard IoT Cloud.',
    architecture:
      'ESP32 Firmware (firmware_agri_link.ino) → Node.js Server & Health Check → Python ai_service (LSTM + Autoencoders) → ThingsBoard IoT Cloud & Web Command Console.',
    stack: ['JavaScript', 'Node.js', 'Python', 'ESP32', 'LSTM / Autoencoders', 'ThingsBoard'],
    features: [
      'Real-time acquisition of 15+ agricultural and environmental sensor parameters',
      'Hybrid LSTM + Autoencoder neural anomaly detection microservice',
      'Local edge processing paired with ThingsBoard cloud synchronization',
      'Interactive web command hub hosted via GitHub Pages',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/IOT_application',
    liveUrl: 'https://vijaymahes9080.github.io/IOT_application/',
    imageUrl: 'https://raw.githubusercontent.com/vijaymahes9080/IOT_application/main/assets/hero_banner.png',
    verifiedNote: 'Verified from public repository vijaymahes9080/IOT_application.',
  },
  {
    id: 'repovision-ai',
    title: 'RepoVision AI',
    subtitle: 'Evidence-First GitHub Intelligence & LinkedIn Publisher',
    category: 'AI & Automation',
    problem:
      'AI-generated developer posts frequently hallucinate metrics, invent unsupported technologies, or make unverified claims about codebases.',
    solution:
      'Engineered an evidence-first repository analyzer that indexes deterministic codebase signals and verifies every generated LinkedIn draft against stored evidence IDs before publishing.',
    architecture:
      'React + TypeScript + Vite UI → FastAPI Backend → GitHub Snapshot & Static Analyzer → Multi-LLM Engine + Fact Verifier → LinkedIn OAuth PKCE & PNG/PDF Exporter.',
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'Tailwind CSS', 'Playwright'],
    features: [
      'Deterministic detection of tech stack, API routes, CI/test signals, and static security patterns',
      'Multi-LLM support (Gemini, Grok, Groq, OpenRouter, DeepSeek, OpenAI, Ollama)',
      'Automated fact verifier blocking unsupported numbers, URLs, or superlatives',
      'Browser-side PNG banner (html-to-image) & multi-page PDF carousel (jsPDF) export + LinkedIn OAuth PKCE',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
    verifiedNote: 'Verified from public repository vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher.',
  },
  {
    id: 'ai-job-hunter',
    title: 'AI Job Hunter',
    subtitle: 'Transparent Job Matching & Human-Approved Career Workspace',
    category: 'AI & Automation',
    problem:
      'Black-box job boards and blind auto-apply bots obscure why a candidate matches a role and risk submitting inaccurate applications without user consent.',
    solution:
      'Developed an evidence-first career workspace combining public ATS discovery, transparent weighted match scoring, skill-gap tracking, and a strict human-approved application workflow.',
    architecture:
      'React 19 + TypeScript + Vite → Express 5 API (Zod, JWT, CSRF, Rate Limits) → PostgreSQL / pg-mem → Public ATS Connectors (Remotive, Greenhouse, Lever).',
    stack: ['React 19', 'TypeScript', 'Express 5', 'PostgreSQL', 'Tailwind CSS', 'Vitest', 'Docker'],
    features: [
      'Public job discovery across Remotive, Greenhouse, and Lever APIs',
      'Transparent match scoring with explicit matching/missing skills and published formula',
      'Job authenticity screening, duplicate guard, and evidence-labelled interview practice',
      'Human-approved pipeline (Prepared → Approved → Manual Submission with recorded evidence)',
    ],
    githubUrl: 'https://github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
    verifiedNote: 'Verified from public repository vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply.',
  },
  {
    id: 'finshield-360',
    title: 'FINSHIELD 360',
    subtitle: 'Financial Awareness & Cybersecurity Innovation Concept',
    category: 'Cybersecurity',
    problem:
      'Individuals and students increasingly face digital payment fraud, phishing links, and financial literacy gaps across everyday online transactions.',
    solution:
      'Designed as a financial awareness and cybersecurity innovation initiative focused on practical threat education and safer digital finance habits.',
    architecture:
      'Conceptual & verified scope only — no public GitHub repository is linked or fabricated.',
    stack: ['Cybersecurity Awareness', 'Financial Literacy', 'Threat Modeling'],
    features: [
      'Focuses on digital financial safety and cyber hygiene education',
      'Scoped strictly to verified project identity without unverified claims or fake telemetry',
    ],
    verifiedNote: 'Verified scope only (no public repository published under vijaymahes9080).',
  },
  {
    id: 'foundryiq-rag',
    title: 'FoundryIQ Knowledge Agent',
    subtitle: 'Azure AI Foundry RAG & Query Routing System',
    category: 'RAG & Full-Stack',
    problem:
      'Enterprise engineering teams struggle to retrieve accurate answers across scattered technical documentation without hallucinations.',
    solution:
      'Built a Retrieval-Augmented Generation assistant combining hybrid semantic + keyword retrieval with low-latency query routing on Azure AI Foundry.',
    architecture:
      'User Query → Query Router → Hybrid Vector + Keyword Index → Grounded Azure AI Foundry Response.',
    stack: ['Azure AI Foundry', 'RAG', 'Vector Search', 'Python'],
    features: [
      'Hybrid semantic + keyword retrieval pipeline for grounded technical answers',
      'Low-latency query routing across indexed technical documentation',
      'Built with Microsoft Azure AI Foundry agent workflows',
    ],
    verifiedNote: 'Verified from existing portfolio architecture records.',
  },
  {
    id: 'solarconnect',
    title: 'SolarConnect',
    subtitle: 'Clean-Energy Sizing & Installer MERN Platform',
    category: 'RAG & Full-Stack',
    problem:
      'Homeowners and installers lack a unified, transparent workflow to estimate solar system sizing and ROI before installation.',
    solution:
      'Created a full-stack MERN platform connecting consumers and installers with an interactive solar sizing and ROI estimation workflow.',
    architecture:
      'React Client → Express + Node.js REST API → MongoDB Persistence (Consumer & Installer Views).',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    features: [
      'Interactive solar sizing & ROI estimation workflow',
      'Role-aware consumer and installer views',
      'MongoDB + Express REST APIs with structured state management',
    ],
    verifiedNote: 'Verified from existing portfolio architecture records.',
  },
];
