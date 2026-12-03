export type SkillCategory =
  | 'AI & Machine Learning'
  | 'Development'
  | 'Database'
  | 'Cloud & Engineering'
  | 'Cybersecurity';

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategory;
  color: string;
  description: string;
  relations: string[];
  position: [number, number, number];
}

export const SKILL_CATEGORIES: { name: SkillCategory; color: string; ringRadius: number }[] = [
  { name: 'AI & Machine Learning', color: '#e29d48', ringRadius: 2.3 },
  { name: 'Development', color: '#7c98b3', ringRadius: 3.1 },
  { name: 'Database', color: '#5eead4', ringRadius: 2.7 },
  { name: 'Cloud & Engineering', color: '#94a3b8', ringRadius: 3.5 },
  { name: 'Cybersecurity', color: '#e07a5f', ringRadius: 2.0 },
];

export const SKILLS: SkillNode[] = [
  // AI & Machine Learning
  {
    id: 'python',
    name: 'Python',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Primary language for ML pipelines, FastAPI services, IoT AI microservices, and automation scripts.',
    relations: ['FastAPI', 'Machine Learning', 'RAG', 'Agentic AI'],
    position: [0.0, 1.85, 0.9],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Predictive modeling, anomaly detection, and classical data science workflows.',
    relations: ['Python', 'Deep Learning', 'PostgreSQL'],
    position: [-1.4, 1.5, 1.4],
  },
  {
    id: 'dl',
    name: 'Deep Learning',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Neural architectures including LSTM and Autoencoders for time-series sensor anomaly detection.',
    relations: ['Machine Learning', 'Python', 'Generative AI'],
    position: [1.3, 1.6, 1.2],
  },
  {
    id: 'genai',
    name: 'Generative AI',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Multi-LLM orchestration with Gemini, OpenAI, Groq, DeepSeek, and Ollama with grounded output verification.',
    relations: ['RAG', 'Agentic AI', 'MCP', 'AI Security'],
    position: [0.6, 2.2, -0.8],
  },
  {
    id: 'agentic',
    name: 'Agentic AI',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Supervisor-worker task decomposition, tool-calling contracts, and human-approved automation flows.',
    relations: ['RAG', 'MCP', 'Generative AI', 'FastAPI'],
    position: [-0.8, 2.1, -1.1],
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Hybrid semantic and keyword retrieval grounding LLM responses in indexed repositories and documents.',
    relations: ['Generative AI', 'Agentic AI', 'PostgreSQL', 'Python'],
    position: [1.9, 1.1, -0.4],
  },
  {
    id: 'mcp',
    name: 'MCP',
    category: 'AI & Machine Learning',
    color: '#e29d48',
    description: 'Model Context Protocol tool & resource integration connecting agents safely to external systems.',
    relations: ['Agentic AI', 'TypeScript', 'Application Security'],
    position: [-1.9, 1.1, -0.3],
  },

  // Development
  {
    id: 'react',
    name: 'React',
    category: 'Development',
    color: '#7c98b3',
    description: 'Component-driven interfaces, React Three Fiber 3D scenes, and state-managed SPAs.',
    relations: ['TypeScript', 'JavaScript', 'Node.js'],
    position: [2.8, 0.2, 0.8],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Development',
    color: '#7c98b3',
    description: 'Modern ES2022+ web engineering, WebGL/Three.js, and Node.js backend services.',
    relations: ['React', 'TypeScript', 'Node.js'],
    position: [2.4, -0.6, 1.6],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Development',
    color: '#7c98b3',
    description: 'Strict end-to-end type safety across React frontends, Express APIs, and Zod schemas.',
    relations: ['React', 'Node.js', 'PostgreSQL'],
    position: [2.9, 0.4, -1.1],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Development',
    color: '#7c98b3',
    description: 'Cross-platform mobile engineering for Android and responsive client apps.',
    relations: ['Dart', 'Firebase', 'REST APIs'],
    position: [2.1, -1.2, -1.5],
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'Development',
    color: '#7c98b3',
    description: 'Strongly typed client language powering Flutter mobile UI and async state.',
    relations: ['Flutter', 'Firebase'],
    position: [1.3, -1.7, -1.9],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Development',
    color: '#7c98b3',
    description: 'High-performance async Python APIs powering RepoVision AI and ML inference backends.',
    relations: ['Python', 'RAG', 'Docker', 'PostgreSQL'],
    position: [0.3, -0.9, 2.5],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Development',
    color: '#7c98b3',
    description: 'Express 5 REST APIs, IoT telemetry ingestion, and MERN full-stack architectures.',
    relations: ['TypeScript', 'JavaScript', 'MongoDB', 'PostgreSQL'],
    position: [1.7, -0.3, 2.2],
  },

  // Database
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    color: '#5eead4',
    description: 'Relational data modeling, transactional integrity, and structured storage for AI & job platforms.',
    relations: ['TypeScript', 'FastAPI', 'Node.js', 'Supabase'],
    position: [-2.4, -0.4, 1.4],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database',
    color: '#5eead4',
    description: 'Managed Postgres, authentication, and real-time subscriptions for rapid full-stack shipping.',
    relations: ['PostgreSQL', 'React', 'TypeScript'],
    position: [-2.7, 0.3, 0.5],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    color: '#5eead4',
    description: 'Document-oriented persistence for MERN stack platforms including SolarConnect and RED STREAM.',
    relations: ['Node.js', 'React', 'JavaScript'],
    position: [-2.2, -1.1, -0.9],
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Database',
    color: '#5eead4',
    description: 'Cloud Firestore, authentication, and mobile backend services paired with Flutter & React.',
    relations: ['Flutter', 'Dart', 'React'],
    position: [-1.4, -1.6, 1.5],
  },

  // Cloud & Engineering
  {
    id: 'git',
    name: 'Git',
    category: 'Cloud & Engineering',
    color: '#94a3b8',
    description: 'Branching strategies, Git hooks, clean commit history, and collaborative workflows.',
    relations: ['GitHub', 'CI/CD', 'Linux'],
    position: [0.0, -2.2, 0.6],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Cloud & Engineering',
    color: '#94a3b8',
    description: 'Repository automation, Actions workflows, PR reviews, and REST API integrations.',
    relations: ['Git', 'CI/CD', 'Docker'],
    position: [0.9, -2.1, -0.5],
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Cloud & Engineering',
    color: '#94a3b8',
    description: 'Containerized multi-service deployments and reproducible development environments.',
    relations: ['Linux', 'CI/CD', 'FastAPI', 'Node.js'],
    position: [-0.9, -2.1, -0.4],
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Cloud & Engineering',
    color: '#94a3b8',
    description: 'Shell scripting, process management, server hardening, and container host administration.',
    relations: ['Docker', 'Git', 'Cloud Technologies'],
    position: [-2.9, -0.2, -1.3],
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    category: 'Cloud & Engineering',
    color: '#94a3b8',
    description: 'Automated build, lint, Vitest/Playwright verification, and deployment pipelines.',
    relations: ['GitHub', 'Docker', 'Cloud Technologies'],
    position: [2.6, -1.5, 0.2],
  },
  {
    id: 'cloud',
    name: 'Cloud Technologies',
    category: 'Cloud & Engineering',
    color: '#94a3b8',
    description: 'Microsoft Azure AI Foundry, cloud IoT hubs, Render, Vercel, and distributed web hosting.',
    relations: ['Docker', 'CI/CD', 'RAG', 'Security Fundamentals'],
    position: [0.1, 0.2, -2.9],
  },

  // Cybersecurity
  {
    id: 'appsec',
    name: 'Application Security',
    category: 'Cybersecurity',
    color: '#e07a5f',
    description: 'JWT auth, Zod input validation, CSRF/rate-limiting, OAuth PKCE, and OWASP defense.',
    relations: ['Security Fundamentals', 'AI Security', 'TypeScript'],
    position: [-1.1, 0.6, 2.2],
  },
  {
    id: 'secfund',
    name: 'Security Fundamentals',
    category: 'Cybersecurity',
    color: '#e07a5f',
    description: 'Least-privilege access, encrypted token storage, static pattern auditing, and threat awareness.',
    relations: ['Application Security', 'Cloud Technologies', 'Linux'],
    position: [1.1, -0.5, -2.3],
  },
  {
    id: 'aisec',
    name: 'AI Security',
    category: 'Cybersecurity',
    color: '#e07a5f',
    description: 'Prompt-injection resilience, grounded fact verification, and human-in-the-loop guardrails.',
    relations: ['Generative AI', 'Agentic AI', 'Application Security'],
    position: [-0.2, 1.3, -2.2],
  },
];
