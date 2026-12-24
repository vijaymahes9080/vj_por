export interface EvaluationModule {
  id: string;
  label: string;
  shortLabel: string;
  meaning: string;
  testMethod: string;
  /** Populate ONLY when backed by reproducible measured benchmarks. */
  verifiedValue?: string;
  tone: 'electric' | 'cyan' | 'lime' | 'violet';
}

export interface PipelineStage {
  number: string;
  title: string;
  principle: string;
  practices: string[];
}

export interface JourneyEntry {
  id: string;
  category: string;
  period: string;
  title: string;
  summary: string;
  highlights: string[];
}

/**
 * ============================================================================
 * THE INTELLIGENCE LAB — CENTRAL PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit ONLY files under `data/` (`portfolio.ts`, `projects.ts`, `skills.ts`,
 * `credentials.ts`) to customize copy, toggle sections, add verified metrics,
 * update links, or replace sample entries.
 *
 * PRIVACY INVARIANTS:
 * - Zero raw personal email, phone number, home address, or offer-letter IDs
 *   anywhere in source or public/. Use the stylized faceless 3D avatar.
 * - Contact endpoint stays disabled by default until NEXT_PUBLIC_CONTACT_ENDPOINT
 *   is configured during deployment.
 */
export const PORTFOLIO = {
  studio: {
    monogram: 'VP',
    about: 'About me',
    bio: 'I’m Vijay, an MCA student at Gandhigram Rural Institute in Tamil Nadu. I build software that connects language models to documents, tools and real workflows.',
    skills: 'My toolkit',
    projects: 'Selected work',
    intro: 'Explore a featured build or filter the collection below. Open a case study to see the architecture and evidence.',
    archive: 'Code archive',
    credentials: 'Learning & internships',
    previous: 'Previous credentials',
    next: 'Next credentials',
  },
  brand: {
    labName: 'THE INTELLIGENCE LAB',
    ownerName: 'Vijay Pradhap S',
    title: 'AI & Software Engineer',
    education: 'MCA (Ongoing) · B.Sc. Computer Science — Gandhigram Rural Institute',
    location: 'Tamil Nadu, India',
    eyebrow: 'AI & SOFTWARE ENGINEER',
    availability: 'Open to opportunities',
    seoTitle: 'Vijay Pradhap S — AI & Software Engineer | The Intelligence Lab',
    seoDescription:
      'Interactive 3D engineering portfolio of Vijay Pradhap S (AI & Software Engineer) showcasing intelligent systems, 206 public GitHub repositories, RAG and agentic builds, and 182 indexed internship and course credentials.',
    defaultSiteUrl: 'https://vijaymahes9080.github.io',
  },

  sections: {
    hero: true,
    identityCard: true,
    capabilities: true,
    projects: true,
    githubArchive: true,
    aiLab: true,
    pipeline: true,
    kinetic: true,
    credentials: true,
    journey: true,
    contact: true,
  },

  navigation: [
    { id: 'identity', label: 'Home', zone: '00' },
    { id: 'identity-card', label: 'About', zone: '01' },
    { id: 'capabilities', label: 'Skills', zone: '02' },
    { id: 'projects', label: 'Work', zone: '03' },
    { id: 'journey', label: 'Journey', zone: '04' },
    { id: 'contact', label: 'Contact', zone: '05' },
  ] as const,

  hero: {
    eyebrow: 'VIJAY PRADHAP S · AI & SOFTWARE ENGINEER',
    headlineLines: ['Vijay', 'Pradhap S'],
    supporting:
      'I build AI search tools, software platforms and automations that turn repetitive work into reusable workflows.',
    primaryCta: { label: 'About me', target: '#identity-card' },
    secondaryCta: { label: 'View projects', target: '#projects' },
    rings: [
      'AI SYSTEMS',
      'SOFTWARE ENGINEERING',
      'AGENTIC WORKFLOWS',
      'PRODUCTION ARCHITECTURE',
    ],
  },

  identityCard: {
    frontRole: 'AI & SOFTWARE ENGINEER',
    frontEyebrow: 'VIJAY PRADHAP S · INTELLIGENCE LAB',
    systemStatus: 'SYSTEM STATUS: ACTIVE',
    roleClass: 'MCA · B.Sc. CS — GANDHIGRAM RURAL INSTITUTE',
    accessLevel: 'LOCATION: TAMIL NADU, INDIA · BUILD / TEST / DEPLOY',
    backCapabilities: [
      'AI engineering',
      'Backend systems',
      'Full-stack development',
      'Machine learning',
      'Agentic workflows',
      'Production deployment',
    ],
  },

  aiLab: {
    title: 'AI evaluation',
    subtitle:
      'Evaluating intelligent systems beyond single-prompt demonstrations. Metrics orbit the illuminated model core; numbers appear only once verified in project data.',
    workflow: ['EXPERIMENT', 'EVALUATE', 'OBSERVE', 'IMPROVE', 'DEPLOY'],
    unmeasuredFallback: 'Evaluation in progress',
    modules: [
      { id: 'task-success', label: 'Task success rate', shortLabel: 'TSR', meaning: 'Share of end-to-end tasks passing deterministic acceptance assertions.', testMethod: 'Golden task regression harness run per prompt/model revision.', tone: 'electric' },
      { id: 'accuracy', label: 'Accuracy', shortLabel: 'ACC', meaning: 'Overall correctness on balanced labeled classification fixtures.', testMethod: 'Versioned holdout dataset evaluation.', tone: 'electric' },
      { id: 'precision', label: 'Precision', shortLabel: 'PRE', meaning: 'Fraction of flagged alerts or retrieved items that are genuinely relevant.', testMethod: 'Confusion matrix tracking against curated labels.', tone: 'cyan' },
      { id: 'recall', label: 'Recall', shortLabel: 'REC', meaning: 'Fraction of real issues or authoritative documents successfully surfaced.', testMethod: 'Top-k retrieval & anomaly-replay recall sweeps.', tone: 'cyan' },
      { id: 'f1', label: 'F1 score', shortLabel: 'F1', meaning: 'Harmonic balance between false alarms and missed detections.', testMethod: 'Threshold sensitivity sweep across validation splits.', tone: 'lime' },
      { id: 'retrieval', label: 'Retrieval relevance', shortLabel: 'RAG', meaning: 'Quality of hybrid vector + lexical ranking inside bounded context windows.', testMethod: 'Recall@k & MRR scored over question-source pairs.', tone: 'violet' },
      { id: 'hallucination', label: 'Hallucination rate', shortLabel: 'HAL', meaning: 'Claims, numbers, or URLs emitted without backing evidence IDs.', testMethod: 'Deterministic claim verifier + adversarial negative fixtures.', tone: 'violet' },
      { id: 'latency', label: 'Response latency', shortLabel: 'LAT', meaning: 'End-to-end p50/p95 timings splitting retrieval, inference, and verification.', testMethod: 'Structured span instrumentation per request.', tone: 'cyan' },
      { id: 'cost', label: 'Inference cost', shortLabel: 'CST', meaning: 'Token budget and model-tier routing efficiency per completed workflow.', testMethod: 'Per-run token accounting logged without PII.', tone: 'lime' },
      { id: 'safety', label: 'Safety checks', shortLabel: 'SAF', meaning: 'Prompt-injection resilience, secret scrubbing, and safe abstention behavior.', testMethod: 'Adversarial instruction suite verifying policy boundaries.', tone: 'electric' },
      { id: 'human-eval', label: 'Human evaluation', shortLabel: 'HUM', meaning: 'Structured rubric review for nuance, tone, and operator usability.', testMethod: 'Blind side-by-side reviews on major workflow changes.', tone: 'lime' },
      { id: 'drift', label: 'Model drift', shortLabel: 'DRF', meaning: 'Degradation caused by shifting input distributions or provider updates.', testMethod: 'Scheduled replay against frozen baseline fixtures.', tone: 'violet' },
      { id: 'failure', label: 'Failure analysis', shortLabel: 'ERR', meaning: 'Categorizing misses into retrieval gap, reasoning error, schema drift, or bad data.', testMethod: 'Taxonomy tagging feeding sprint regression tests.', tone: 'electric' },
    ] as EvaluationModule[],
  },

  pipeline: {
    title: 'How I build',
    subtitle: 'Nine disciplined stages turning experimental models into dependable software systems.',
    principles: [
      'Clean architecture',
      'API contracts',
      'Database modelling',
      'Authentication and authorization',
      'Input validation',
      'Automated testing',
      'Failure handling',
      'Rate limiting',
      'Caching',
      'Background jobs',
      'Logging',
      'Monitoring',
      'Performance optimization',
      'Deployment strategy',
    ],
    stages: [
      { number: '01', title: 'Understand', principle: 'Define the user bottleneck and non-goals before picking a model.', practices: ['Clean architecture', 'API contracts'] },
      { number: '02', title: 'Research', principle: 'Compare retrieval patterns, data contracts, and failure modes with evidence.', practices: ['Database modelling', 'Caching'] },
      { number: '03', title: 'Design', principle: 'Draw data ownership, trust boundaries, and failure fallbacks explicitly.', practices: ['Clean architecture', 'API contracts'] },
      { number: '04', title: 'Build', principle: 'Ship typed schemas, deterministic services, LLMs, and modular UI cleanly.', practices: ['Input validation', 'Background jobs'] },
      { number: '05', title: 'Test', principle: 'Assert happy paths, malformed payloads, timeouts, and claim rejection.', practices: ['Automated testing', 'Failure handling'] },
      { number: '06', title: 'Secure', principle: 'Enforce auth, least privilege, rate limits, CSRF, and PII scrubbing.', practices: ['Authentication and authorization', 'Rate limiting'] },
      { number: '07', title: 'Deploy', principle: 'Promote reproducible builds through automated privacy and quality gates.', practices: ['Deployment strategy', 'Performance optimization'] },
      { number: '08', title: 'Observe', principle: 'Track structured latencies, health checks, and sanitized error classes.', practices: ['Logging', 'Monitoring'] },
      { number: '09', title: 'Improve', principle: 'Convert real failure traces directly into regression test fixtures.', practices: ['Failure handling', 'Performance optimization'] },
    ] as PipelineStage[],
  },

  kinetic: {
    words: ['THINK.', 'DESIGN.', 'BUILD.', 'EVALUATE.', 'DEPLOY.'],
    caption: 'From hypothesis to dependable software.',
  },

  /**
   * My journey (Horizontal scroll-pinned on desktop, vertical on mobile).
   * Leave array empty to hide the section automatically.
   */
  journey: {
    title: 'ENGINEERING JOURNEY',
    subtitle: 'Projects, internships and coursework that shaped my engineering practice.',
    entries: [
      {
        id: 'j-01',
        category: 'Technical Projects',
        period: 'Flagship Systems',
        title: 'Evidence-First AI & Full-Stack Prototypes',
        summary: 'Shipped RepoVision AI, Approval-Gated Job Matching, and ORBIT-X / AgriLink IoT Telemetry with explicit architectures and testing.',
        highlights: ['Two-pass claim verification', 'Human approval state machines', 'Edge-buffered anomaly detection'],
      },
      {
        id: 'j-02',
        category: 'Internship Tracks',
        period: '32 Indexed Records',
        title: 'Applied AI, Agentic, Python & Security Internships',
        summary: 'Completed structured virtual cohorts covering AI & ML, Future AI Agents, Python Full-Stack, JS Web Dev, Datheon tracks, and Cybersecurity.',
        highlights: ['CRM agent workflows', 'GenAI + LangChain pipelines', 'Data engineering & automation'],
      },
      {
        id: 'j-03',
        category: 'Research & Labs',
        period: '49 Cloud AI Records',
        title: 'Azure AI Foundry, RAG, MCP & Multi-Agent Labs',
        summary: 'Hands-on labs exploring Foundry IQ RAG, Model Context Protocol tool servers, A2A agents, fine-tuning, and responsible GenAI evaluation.',
        highlights: ['Hybrid vector + keyword routing', 'Agent evaluation flows', 'Responsible AI guardrails'],
      },
      {
        id: 'j-04',
        category: 'Competitions',
        period: '10 Indexed Events',
        title: 'Datathons, Hackathons & Technical Exhibitions',
        summary: 'Participated in Cognia 2026 Innovation Exhibition, IBM Datathon 2026, Women’s Day Hackathon 2026, paper presentations, and model making.',
        highlights: ['IBM Datathon 2026', 'Innovation exhibition', 'Technical presentations'],
      },
      {
        id: 'j-05',
        category: 'Certifications',
        period: '140 Course Records',
        title: 'Cloud, Data, Security & Full-Stack Foundations',
        summary: 'Indexed coursework across IBM ML/Data/SQL, Microsoft Entra/Sentinel/DevOps, MERN/React, Java OOP, embedded IoT, and UI/UX.',
        highlights: ['ML & statistics foundations', 'Cloud identity & security', 'Full-stack web delivery'],
      },
      {
        id: 'j-06',
        category: 'Engineering Experiments',
        period: 'Ongoing Lab',
        title: 'Privacy Gates, Automated Testing & Spatial UI',
        summary: 'Built deterministic static PII scanners, Playwright/axe-core WCAG gates, and procedural 3D architecture visualizers.',
        highlights: ['Zero-PDF public privacy gate', 'WCAG AA verification', 'Procedural WebGL labs'],
      },
    ] as JourneyEntry[],
  },

  contact: {
    headline: 'Let’s work together.',
    supporting:
      'Open to AI engineering, software engineering and intelligent-product opportunities.',
    purposes: [
      'AI / ML Engineering Opportunity',
      'Software / Backend Engineering Role',
      'Full-Stack / Product Development',
      'Agentic AI / RAG Collaboration',
      'Architecture Discussion',
    ],
    privacyNote:
      'Contact endpoint is configurable and disabled by default (NEXT_PUBLIC_CONTACT_ENDPOINT). Zero personal email addresses are embedded in source code.',
    /**
     * Verified public engineering platforms + optional configurable slots.
     * Toggle `enabled: true` and supply `url` to activate any additional platform.
     */
    platformLinks: [
      { id: 'github', label: 'GitHub', handle: '206 public repositories & labs', url: 'https://github.com/vijaymahes9080', enabled: true },
      { id: 'linkedin', label: 'LinkedIn', handle: 'Professional profile', url: 'https://www.linkedin.com/in/vijaypradhaps', enabled: true },
      { id: 'huggingface', label: 'Hugging Face', handle: 'Models & spaces (optional)', url: '', enabled: false },
      { id: 'kaggle', label: 'Kaggle', handle: 'Notebooks & datasets (optional)', url: '', enabled: false },
      { id: 'leetcode', label: 'LeetCode', handle: 'Problem solving (optional)', url: '', enabled: false },
      { id: 'x', label: 'X / Technical Feed', handle: 'Build notes (optional)', url: '', enabled: false },
      { id: 'devto', label: 'Dev.to / Medium', handle: 'Engineering essays (optional)', url: '', enabled: false },
    ] as Array<{ id: string; label: string; handle: string; url: string; enabled: boolean }>,
  },
} as const;
