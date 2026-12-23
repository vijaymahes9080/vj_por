export type SkillGroup =
  | 'AI & Intelligence'
  | 'Languages'
  | 'Frameworks'
  | 'Data & Infra'
  | 'Quality & Ops';

export interface EngineeringElement {
  /** Atomic number order inside the Periodic Table of Engineering */
  number: number;
  /** Unique 2–3 character symbol (TS = TypeScript, TE = Testing) */
  symbol: string;
  name: string;
  group: SkillGroup;
  enabled: boolean;
  summary: string;
  /** Related element symbols highlighted on hover/focus */
  relations: string[];
  /** Slugs from data/projects.ts providing evidence */
  projectSlugs: string[];
  /** Related credential categories/issuers from data/credentials.ts */
  evidenceNote: string;
}

/**
 * PERIODIC TABLE OF ENGINEERING — SINGLE SOURCE OF TRUTH
 * Insert verified repo URLs inside `projectSlugs` or toggle `enabled: false`
 * to hide any skill cleanly without touching UI components.
 */
export const SKILL_ELEMENTS: EngineeringElement[] = [
  // Row 1 — AI & Intelligence
  { number: 1, symbol: 'AI', name: 'Artificial Intelligence', group: 'AI & Intelligence', enabled: true, summary: 'Designing practical intelligent workflows grounded in deterministic validation.', relations: ['ML', 'LLM', 'AG', 'RG'], projectSlugs: ['repovision-ai', 'agrilink-iot', 'job-hunter'], evidenceNote: 'Applied across flagship prototypes and Azure/IBM AI training tracks.' },
  { number: 2, symbol: 'ML', name: 'Machine Learning', group: 'AI & Intelligence', enabled: true, summary: 'Supervised/unsupervised modeling, feature prep, and anomaly detection workflows.', relations: ['DL', 'PY', 'AI', 'PG'], projectSlugs: ['agrilink-iot', 'data-detective-r'], evidenceNote: 'Backed by ML internship tracks and IBM Machine Learning coursework.' },
  { number: 3, symbol: 'DL', name: 'Deep Learning', group: 'AI & Intelligence', enabled: true, summary: 'Sequence modeling using LSTM and reconstruction-based Autoencoders.', relations: ['ML', 'PY', 'AI'], projectSlugs: ['agrilink-iot'], evidenceNote: 'Time-series anomaly service inside the IoT telemetry pipeline.' },
  { number: 4, symbol: 'CV', name: 'Computer Vision', group: 'AI & Intelligence', enabled: true, summary: 'Foundational image analysis, object detection, and OCR lab coursework.', relations: ['AI', 'DL', 'PY'], projectSlugs: [], evidenceNote: 'Coursework labs (image classification, detection, text-in-images). Production project pending.' },
  { number: 5, symbol: 'NL', name: 'Natural Language Processing', group: 'AI & Intelligence', enabled: true, summary: 'Text extraction, semantic chunking, and structured prompt processing.', relations: ['LLM', 'RG', 'PY'], projectSlugs: ['repovision-ai', 'foundryiq-rag'], evidenceNote: 'Used in static-to-draft pipelines and Azure Language MCP labs.' },
  { number: 6, symbol: 'LLM', name: 'Large Language Models', group: 'AI & Intelligence', enabled: true, summary: 'Multi-provider LLM orchestration (cloud APIs + local Ollama) with fallback routing.', relations: ['RG', 'AG', 'PE', 'NL'], projectSlugs: ['repovision-ai', 'genai-langchain-pipeline', 'foundryiq-rag'], evidenceNote: 'Multi-provider routing and claim verification in RepoVision AI.' },
  { number: 7, symbol: 'RG', name: 'Retrieval-Augmented Generation', group: 'AI & Intelligence', enabled: true, summary: 'Hybrid vector + lexical search keeping responses grounded in source citations.', relations: ['LLM', 'VD', 'PG', 'AG'], projectSlugs: ['foundryiq-rag', 'repovision-ai'], evidenceNote: 'FoundryIQ lab build and Azure AI Foundry RAG modules.' },
  { number: 8, symbol: 'AG', name: 'AI Agents', group: 'AI & Intelligence', enabled: true, summary: 'Tool-calling orchestration, MCP integrations, and human-approval gates.', relations: ['LLM', 'RG', 'PE', 'FA'], projectSlugs: ['whatsapp-crm-agent', 'job-hunter'], evidenceNote: 'Agentic internship tracks, Azure Agent Framework & MCP labs.' },
  { number: 9, symbol: 'PE', name: 'Prompt Engineering', group: 'AI & Intelligence', enabled: true, summary: 'Structured prompt contracts, schema constraints, and abstention rules.', relations: ['LLM', 'RG', 'TE'], projectSlugs: ['repovision-ai', 'foundryiq-rag'], evidenceNote: 'Prompt Flow and grounded citation-enforcement patterns.' },
  { number: 10, symbol: 'XE', name: 'Explainable AI', group: 'AI & Intelligence', enabled: true, summary: 'Transparent scoring weights and traceable evidence IDs instead of black-box guesses.', relations: ['AI', 'ML', 'OB'], projectSlugs: ['job-hunter', 'repovision-ai'], evidenceNote: 'Visible formula ranking in Job Hunter & evidence IDs in RepoVision.' },

  // Row 2 — Languages
  { number: 11, symbol: 'PY', name: 'Python', group: 'Languages', enabled: true, summary: 'Primary language for FastAPI services, ML pipelines, RAG, and automation.', relations: ['FA', 'ML', 'DL', 'LLM'], projectSlugs: ['repovision-ai', 'agrilink-iot', 'genai-langchain-pipeline', 'data-eng-automation'], evidenceNote: 'Core language across AI internships and backend services.' },
  { number: 12, symbol: 'JS', name: 'JavaScript', group: 'Languages', enabled: true, summary: 'ES2022+ runtime logic across browser apps, Node services, and IoT ingestion.', relations: ['TS', 'RC', 'ND'], projectSlugs: ['agrilink-iot', 'solarconnect', 'careersphere-ai'], evidenceNote: 'Applied across web internship builds and full-stack apps.' },
  { number: 13, symbol: 'TS', name: 'TypeScript', group: 'Languages', enabled: true, summary: 'Strict end-to-end typing across Next.js UIs, REST contracts, and Zod schemas.', relations: ['JS', 'NX', 'RC', 'ND'], projectSlugs: ['job-hunter', 'repovision-ai', 'saas-launch-lab'], evidenceNote: 'Powers this lab, RepoVision UI, and Job Hunter full-stack API.' },
  { number: 14, symbol: 'JV', name: 'Java', group: 'Languages', enabled: true, summary: 'Object-oriented programming fundamentals, data structures, and coursework.', relations: ['SQ', 'CI'], projectSlugs: [], evidenceNote: 'Completed OOP and Java programming certification tracks.' },
  { number: 15, symbol: 'SQ', name: 'SQL', group: 'Languages', enabled: true, summary: 'Relational schema design, constraints, indexing, and analytical queries.', relations: ['PG', 'MY', 'VD'], projectSlugs: ['job-hunter', 'data-eng-automation'], evidenceNote: 'IBM SQL & MySQL certifications plus Postgres modeling.' },

  // Row 3 — Frameworks
  { number: 16, symbol: 'FA', name: 'FastAPI', group: 'Frameworks', enabled: true, summary: 'Typed async Python APIs with Pydantic validation and OpenAPI contracts.', relations: ['PY', 'LLM', 'DK', 'PG'], projectSlugs: ['repovision-ai', 'genai-langchain-pipeline'], evidenceNote: 'Backend orchestration layer for RepoVision AI.' },
  { number: 17, symbol: 'DJ', name: 'Django', group: 'Frameworks', enabled: true, summary: 'Structured Python web framework explored in full-stack training curricula.', relations: ['PY', 'PG', 'SQ'], projectSlugs: [], evidenceNote: 'Training scope; production flagship builds currently favor FastAPI.' },
  { number: 18, symbol: 'NX', name: 'Next.js', group: 'Frameworks', enabled: true, summary: 'App Router static/hybrid architecture, SEO metadata, and React 19 UI.', relations: ['RC', 'TS', 'OB'], projectSlugs: ['saas-launch-lab'], evidenceNote: 'Powers The Intelligence Lab portfolio architecture.' },
  { number: 19, symbol: 'RC', name: 'React', group: 'Frameworks', enabled: true, summary: 'Component architecture, interactive 3D R3F canvases, and accessible state.', relations: ['NX', 'TS', 'JS'], projectSlugs: ['repovision-ai', 'job-hunter', 'solarconnect', 'careersphere-ai'], evidenceNote: 'React certification and primary frontend library across projects.' },
  { number: 20, symbol: 'ND', name: 'Node.js', group: 'Frameworks', enabled: true, summary: 'REST APIs, Express 5 middleware, IoT ingestion, and build automation.', relations: ['JS', 'TS', 'PG', 'MY'], projectSlugs: ['agrilink-iot', 'job-hunter', 'solarconnect'], evidenceNote: 'Telemetry command server and Job Hunter API backend.' },

  // Row 4 — Data, Infra, Quality & Ops
  { number: 21, symbol: 'PG', name: 'PostgreSQL', group: 'Data & Infra', enabled: true, summary: 'Authoritative relational storage, constraints, and audit-log modeling.', relations: ['SQ', 'ND', 'FA', 'VD'], projectSlugs: ['job-hunter'], evidenceNote: 'Primary database for approval-gated application workflows.' },
  { number: 22, symbol: 'MY', name: 'MySQL', group: 'Data & Infra', enabled: true, summary: 'Relational database design, joins, normalization, and CRUD optimization.', relations: ['SQ', 'ND', 'DJ'], projectSlugs: [], evidenceNote: 'Completed MySQL certification track.' },
  { number: 23, symbol: 'VD', name: 'Vector Database', group: 'Data & Infra', enabled: true, summary: 'Semantic embedding storage paired with lexical filters for hybrid RAG.', relations: ['RG', 'LLM', 'PG'], projectSlugs: ['foundryiq-rag'], evidenceNote: 'Hybrid vector + keyword routing in FoundryIQ.' },
  { number: 24, symbol: 'DK', name: 'Docker', group: 'Data & Infra', enabled: true, summary: 'Reproducible multi-service container packaging for local and CI parity.', relations: ['CI', 'FA', 'ND', 'PG'], projectSlugs: ['job-hunter'], evidenceNote: 'Containerized development workflow in Job Hunter.' },
  { number: 25, symbol: 'GT', name: 'Git', group: 'Quality & Ops', enabled: true, summary: 'Branch strategies, pull-request discipline, hooks, and clean commit history.', relations: ['CI', 'TE', 'OB'], projectSlugs: ['repovision-ai', 'job-hunter'], evidenceNote: 'Branch workflow, Git hooks, and repo-hygiene training.' },
  { number: 26, symbol: 'CI', name: 'CI/CD', group: 'Quality & Ops', enabled: true, summary: 'Automated build, lint, unit, privacy-gate, and static deployment pipelines.', relations: ['GT', 'DK', 'TE', 'OB'], projectSlugs: ['repovision-ai', 'job-hunter'], evidenceNote: 'GitHub Actions deployment & automated privacy gating in this repo.' },
  { number: 27, symbol: 'TE', name: 'Testing', group: 'Quality & Ops', enabled: true, summary: 'Unit assertions, negative claim tests, E2E Playwright, and axe-core checks.', relations: ['CI', 'GT', 'PE'], projectSlugs: ['repovision-ai', 'job-hunter', 'agrilink-iot'], evidenceNote: 'Vitest + Playwright verification across shipped builds.' },
  { number: 28, symbol: 'OB', name: 'Observability', group: 'Quality & Ops', enabled: true, summary: 'Structured PII-scrubbed logging, health checks, and eval drift tracking.', relations: ['CI', 'XE', 'AG'], projectSlugs: ['agrilink-iot', 'repovision-ai'], evidenceNote: 'Azure monitoring modules and telemetry health-check pipelines.' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  'AI & Intelligence',
  'Languages',
  'Frameworks',
  'Data & Infra',
  'Quality & Ops',
];
