import type { PortfolioConfig } from '@/lib/types';

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH — PRIVACY-SAFE PORTFOLIO CONFIGURATION
 * ============================================================================
 *
 * Edit ONLY this file to update copy, feature toggles, enabled technologies,
 * project case studies, evaluation metrics, experience milestones, optional
 * activity links, resume details, and contact settings.
 *
 * PRIVACY INVARIANTS (enforced automatically by `npm run check:privacy`):
 * - Do NOT add a real name, age, gender, photo path, phone number, address,
 *   college/university, location, registration ID, or personal email.
 * - Do NOT invent employers, metrics, testimonials, certifications, or logos.
 * - Leave `measuredResult` and `measuredValue` undefined whenever verified
 *   measurements are not available -> UI renders "Evaluation in progress".
 * - Toggle `enabled: false` to hide any technology or optional section cleanly.
 * - Items marked `isSample: true` are anonymized reference entries adapted from
 *   real engineering domains and marked clearly for replacement with live URLs.
 */
export const PORTFOLIO: PortfolioConfig = {
  identity: {
    roleTitle: 'Engineering Portfolio',
    eyebrow: 'AI ENGINEER × SOFTWARE ENGINEER',
    availabilityLabel: 'Open to engineering opportunities',
    footerStatement:
      'Building intelligent systems with production discipline.',
    seoTitle: 'Engineering Portfolio — Intelligent Systems & Production Software',
    seoDescription:
      'Privacy-safe technical portfolio showcasing production-minded AI engineering, RAG and agentic workflows, backend architecture, full-stack systems, and rigorous evaluation practices.',
    // Override during GitHub Pages build via NEXT_PUBLIC_SITE_URL repository variable.
    defaultSiteUrl: 'https://example.github.io',
  },

  flags: {
    showActivitySection: true,
    showSampleBanner: true,
    // Switch to 'professional' only after adding verified employer roles below.
    experienceMode: 'journey',
  },

  navigation: [
    { id: 'overview', label: 'Overview' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'projects', label: 'Projects' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  /**
   * Optional professional platform links.
   * Keep `enabled: false` until you insert privacy-safe public profile URLs.
   * Never place personal email links or addresses in source code.
   */
  platformLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: '',
      enabled: false,
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '',
      enabled: false,
      isPlaceholder: true,
    },
    {
      id: 'website',
      label: 'Technical Notes',
      url: '',
      enabled: false,
      isPlaceholder: true,
    },
  ],

  hero: {
    eyebrow: 'AI ENGINEER × SOFTWARE ENGINEER',
    headline: 'I build intelligent systems that work beyond the demo.',
    supporting:
      'Designing production-ready AI applications, scalable software platforms and reliable automation—from model integration to deployment.',
    primaryCta: { label: 'Explore Projects', href: '#projects' },
    secondaryCta: { label: 'View Technical Profile', href: '#resume' },
    workflowTitle: 'Production intelligence loop',
    workflowCaption:
      'Select any stage to inspect inputs, verification gates, and failure handling.',
    workflowNodes: [
      {
        id: 'input',
        label: 'Input',
        role: 'Ingestion & Validation',
        detail:
          'Normalizes user queries, documents, repository snapshots, or sensor streams through strict schema validation before entering model context.',
        inputHint: 'HTTP payload / stream / document',
        outputHint: 'Typed, sanitized request envelope',
        tone: 'blue',
      },
      {
        id: 'intelligence',
        label: 'Intelligence',
        role: 'Retrieval & Inference',
        detail:
          'Combines hybrid retrieval, prompt orchestration, structured tool calling, or sequence models with bounded context windows and fallback routing.',
        inputHint: 'Validated context + grounded sources',
        outputHint: 'Structured candidate response',
        tone: 'violet',
      },
      {
        id: 'decision',
        label: 'Decision',
        role: 'Verification & Policy',
        detail:
          'Checks claims against evidence IDs, validates JSON schemas, applies safety guardrails, and enforces confidence or human-approval thresholds.',
        inputHint: 'Candidate output + source traces',
        outputHint: 'Approved action or flagged fallback',
        tone: 'blue',
      },
      {
        id: 'action',
        label: 'Action',
        role: 'Execution & Persistence',
        detail:
          'Executes idempotent API mutations, publishes verified artifacts, persists relational records, or updates real-time operator dashboards.',
        inputHint: 'Policy-cleared command',
        outputHint: 'Auditable state transition',
        tone: 'emerald',
      },
      {
        id: 'feedback',
        label: 'Feedback',
        role: 'Evaluation & Iteration',
        detail:
          'Captures structured logs, error traces, latency budgets, and human review outcomes to refine prompts, retrieval indexes, and regression tests.',
        inputHint: 'Traces + human labels + failures',
        outputHint: 'Eval dataset & next iteration',
        tone: 'slate',
      },
    ],
  },

  valueSection: {
    title: 'Engineering intelligence into useful products',
    subtitle:
      'Connecting applied AI research directly to maintainable software architecture, verification gates, and operator trust.',
    pillars: [
      {
        id: 'ai-engineering',
        title: 'AI Engineering',
        description:
          'Building machine-learning, generative-AI, RAG and intelligent automation systems with measurable and explainable behaviour.',
        focusAreas: [
          'Hybrid retrieval & grounding',
          'Structured tool calling & guardrails',
          'Offline evaluation harnesses',
        ],
        tone: 'blue',
      },
      {
        id: 'software-engineering',
        title: 'Software Engineering',
        description:
          'Developing maintainable applications, secure APIs, backend services and data-driven platforms.',
        focusAreas: [
          'Typed REST APIs & validation',
          'Relational & document data models',
          'Automated tests & containerized deploys',
        ],
        tone: 'violet',
      },
      {
        id: 'product-thinking',
        title: 'Product Thinking',
        description:
          'Translating real user problems into practical technical architectures, testable features and scalable solutions.',
        focusAreas: [
          'Clear trade-off documentation',
          'Human-in-the-loop failure recovery',
          'Privacy-by-design system boundaries',
        ],
        tone: 'emerald',
      },
    ],
  },

  expertiseSection: {
    title: 'Technical capabilities by engineering layer',
    subtitle:
      'Grouped by what each capability enables in production. Only technologies enabled in the centralized configuration are rendered.',
    policyNote:
      'No percentage bars or vanity proficiency scores—depth is demonstrated through architecture decisions, trade-offs, and verification practices below.',
    categories: [
      {
        id: 'ai-ml',
        title: 'AI and Machine Learning',
        summary: 'Applied modeling, sequence anomaly detection, and evidence-backed evaluation.',
        tone: 'blue',
        items: [
          { name: 'Machine learning', enabled: true },
          { name: 'Deep learning', enabled: true, context: 'LSTM & autoencoders' },
          { name: 'Computer vision', enabled: false },
          { name: 'Natural language processing', enabled: true },
          { name: 'Model evaluation', enabled: true },
          { name: 'Explainable AI', enabled: false },
          { name: 'Feature engineering', enabled: true },
          { name: 'Predictive analytics', enabled: true },
        ],
      },
      {
        id: 'genai-agents',
        title: 'Generative AI and Agentic Systems',
        summary: 'Grounded language systems with explicit citations, guardrails, and review gates.',
        tone: 'violet',
        items: [
          { name: 'Large language models', enabled: true },
          { name: 'Retrieval-augmented generation', enabled: true },
          { name: 'AI agents', enabled: true },
          { name: 'Tool calling', enabled: true, context: 'Schema-validated & MCP' },
          { name: 'Prompt engineering', enabled: true },
          { name: 'Embeddings', enabled: true },
          { name: 'Vector search', enabled: true },
          { name: 'Context management', enabled: true },
          { name: 'Guardrails', enabled: true },
          { name: 'Model evaluation', enabled: true },
        ],
      },
      {
        id: 'software-dev',
        title: 'Software Development',
        summary: 'Core languages and delivery patterns across backends, services, and web interfaces.',
        tone: 'blue',
        items: [
          { name: 'Python', enabled: true },
          { name: 'JavaScript / TypeScript', enabled: true },
          { name: 'Java', enabled: true },
          { name: 'SQL', enabled: true },
          { name: 'REST APIs', enabled: true },
          { name: 'Backend development', enabled: true },
          { name: 'Full-stack development', enabled: true },
          { name: 'Object-oriented programming', enabled: true },
        ],
      },
      {
        id: 'frameworks-platforms',
        title: 'Frameworks and Platforms',
        summary: 'Service frameworks, relational stores, and reproducible runtime packaging.',
        tone: 'emerald',
        items: [
          { name: 'FastAPI', enabled: true },
          { name: 'Django', enabled: false },
          { name: 'React / Next.js', enabled: true },
          { name: 'Node.js', enabled: true },
          { name: 'PostgreSQL', enabled: true },
          { name: 'MySQL', enabled: true },
          { name: 'Docker', enabled: true },
          { name: 'Git and GitHub', enabled: true },
        ],
      },
      {
        id: 'engineering-practices',
        title: 'Engineering Practices',
        summary: 'Operational rigor separating resilient software from fragile prototypes.',
        tone: 'slate',
        items: [
          { name: 'System design', enabled: true },
          { name: 'API design', enabled: true },
          { name: 'Authentication and authorization', enabled: true },
          { name: 'Testing', enabled: true },
          { name: 'CI/CD', enabled: true },
          { name: 'Observability', enabled: true },
          { name: 'Performance optimization', enabled: true },
          { name: 'Security', enabled: true },
          { name: 'Documentation', enabled: true },
        ],
      },
    ],
  },

  projectsSection: {
    title: 'Case studies & system architectures',
    subtitle:
      'Every project is documented with its problem framing, constraints, architecture topology, security boundaries, and testing approach. Unverified metrics stay explicitly labeled.',
    filters: ['All', 'AI Systems', 'Machine Learning', 'Full Stack', 'Backend', 'Research'],
    evaluationFallback: 'Evaluation in progress',
    projects: [
      {
        slug: 'evidence-verified-repo-analyzer',
        title: 'Evidence-Verified Repository Analyzer',
        oneLineOutcome:
          'Extracts deterministic codebase signals before generating summaries and blocks any claim lacking source evidence.',
        problemStatement:
          'LLM-generated technical summaries frequently invent frameworks, performance numbers, or nonexistent files when prompted directly over sparse READMEs.',
        targetUsers:
          'Engineering teams, technical writers, and recruiters auditing repository capabilities without manual file-by-file skimming.',
        engineeringApproach:
          'Separates deterministic static analysis from probabilistic generation: every generated sentence must bind to stored evidence IDs created during repo inspection.',
        aiComponent:
          'Multi-provider LLM adapter (cloud APIs plus local runtime support) paired with a post-generation fact verifier checking numbers, routes, and references against extracted signals.',
        softwareArchitecture:
          'Decoupled TypeScript frontend communicating with a typed FastAPI backend that orchestrates snapshot ingestion, static extraction, LLM generation, verification, and artifact export.',
        technologyStack: [
          'Python',
          'FastAPI',
          'React',
          'TypeScript',
          'Tailwind CSS',
          'Playwright',
          'OAuth PKCE',
        ],
        majorTechnicalChallenge:
          'Preventing fluent hallucinations such as extrapolated metrics or unverified URLs while keeping drafts natural and readable.',
        solutionAndTradeoff:
          'Introduced a two-pass pipeline: deterministic AST/file scanning emits immutable evidence records, and a verifier rejects or rewrites unsupported claims. Trade-off: adds extra latency and token cost in exchange for verifiable grounding.',
        securityAndPrivacy:
          'Uses OAuth PKCE for external publishing actions, enforces URL allowlists on repository inputs, strips secrets patterns from extracted snapshots, and blocks auto-posting without explicit review.',
        testingApproach:
          'Contract tests for snapshot parsers, negative fixtures containing injected claims to verify rejection logic, and end-to-end browser checks covering export workflows.',
        measuredResult: undefined,
        status: 'Active Prototype',
        category: 'Generative AI and RAG',
        filterTags: ['AI Systems', 'Backend', 'Full Stack'],
        featured: true,
        isSample: true,
        githubUrl: undefined,
        liveDemoUrl: undefined,
        architectureDiagram: {
          viewBoxWidth: 760,
          viewBoxHeight: 270,
          caption:
            'Two-pass grounding pipeline: deterministic extraction feeds immutable evidence IDs into generation and post-checks before export.',
          nodes: [
            { id: 'ui', label: 'Web Workspace', sublabel: 'React + TypeScript', x: 18, y: 34, width: 150, height: 60, tone: 'blue' },
            { id: 'api', label: 'FastAPI Service', sublabel: 'Typed validation', x: 210, y: 34, width: 150, height: 60, tone: 'blue' },
            { id: 'scan', label: 'Static Analyzer', sublabel: 'Routes, tests & stack', x: 402, y: 34, width: 154, height: 60, tone: 'emerald' },
            { id: 'store', label: 'Evidence Store', sublabel: 'Immutable signal IDs', x: 598, y: 34, width: 144, height: 60, tone: 'slate' },
            { id: 'llm', label: 'Model Router', sublabel: 'Cloud & local LLMs', x: 402, y: 156, width: 154, height: 60, tone: 'violet' },
            { id: 'verify', label: 'Claim Verifier', sublabel: 'Blocks unsupported facts', x: 210, y: 156, width: 150, height: 60, tone: 'violet' },
            { id: 'export', label: 'Safe Export', sublabel: 'PKCE / PNG / PDF', x: 18, y: 156, width: 150, height: 60, tone: 'emerald' },
          ],
          edges: [
            { from: 'ui', to: 'api', label: 'request' },
            { from: 'api', to: 'scan', label: 'snapshot' },
            { from: 'scan', to: 'store', label: 'signal IDs' },
            { from: 'store', to: 'llm', label: 'context' },
            { from: 'llm', to: 'verify', label: 'draft' },
            { from: 'verify', to: 'export', label: 'approved' },
            { from: 'verify', to: 'llm', label: 'reject / rewrite', dashed: true },
          ],
        },
        caseStudy: {
          context:
            'Software repositories hold authoritative facts—dependencies, routes, test files, and CI configs—yet summarizing them with ungrounded LLMs quickly erodes technical trust.',
          problem:
            'Single-prompt summarizers blend real code signals with fabricated claims, forcing engineers to manually re-read repositories to audit every output.',
          constraints: [
            'No fabricated metrics, benchmarks, or URLs allowed in final outputs.',
            'Must support interchangeable LLM providers including local models for private codebases.',
            'Human approval required before any external sharing or export action.',
          ],
          architecture:
            'The client submits a target repository to a FastAPI service. A deterministic static scanner extracts verifiable metadata into structured evidence records. Only those records enter the LLM context. A separate verification gate cross-checks every generated number, dependency, and link against the evidence store before enabling export.',
          implementation: [
            'Built deterministic detectors for language manifests, API route declarations, test suites, CI configs, and common secret patterns.',
            'Implemented a normalized provider interface supporting cloud endpoints and local Ollama runtimes.',
            'Added structured claim verification rejecting outputs that cite unknown files, numbers, or external links.',
            'Designed client-side artifact export (formatted cards and multi-page summaries) with OAuth PKCE publishing hooks.',
          ],
          aiEvaluation:
            'Evaluation design tracks citation coverage, unsupported-claim rejection rate, and schema adherence across curated adversarial repository fixtures. Quantitative benchmarks are currently marked "Evaluation in progress".',
          softwareTesting:
            'Deterministic fixture tests for parser output consistency, negative tests injecting fake percentages/URLs to prove the verifier blocks them, and browser smoke tests on export paths.',
          result: 'Evaluation in progress',
          lessonsLearned: [
            'Separating extraction from phrasing eliminated most ambiguity before the model was ever invoked.',
            'Verification rules are far easier to maintain when evidence records carry stable IDs and source paths.',
            'Exposing why a draft was blocked builds more operator trust than silent rewrites.',
          ],
          nextIteration: [
            'Expand AST-level signal extraction beyond regex manifest scanning.',
            'Run reproducible benchmark sweeps comparing verification recall across smaller local models.',
            'Add diff-aware incremental analysis for active repositories.',
          ],
        },
      },
      {
        slug: 'telemetry-anomaly-detection-platform',
        title: 'IoT Telemetry & Anomaly Detection Platform',
        oneLineOutcome:
          'Streams multi-sensor environmental readings through edge buffering and sequence-model drift detection to a real-time operator console.',
        problemStatement:
          'Remote field sensors produce noisy time-series readings where silent drift, dropout, or threshold breaches can go undetected for hours without automated anomaly screening.',
        targetUsers:
          'Operations teams and systems engineers monitoring distributed edge devices in intermittent-connectivity environments.',
        engineeringApproach:
          'Decouples edge data collection from cloud inference so local devices remain resilient during network drops while backend sequence models continuously score incoming streams.',
        aiComponent:
          'Dedicated Python microservice pairing LSTM sequence modeling with autoencoder reconstruction error to flag abnormal multi-parameter drift.',
        softwareArchitecture:
          'Microcontroller edge nodes publish telemetry to a Node.js ingestion server with health checks, forwarding windows to a Python AI inference service and synchronizing alerts with an IoT cloud hub and web console.',
        technologyStack: [
          'Python',
          'Node.js',
          'JavaScript',
          'ESP32',
          'LSTM',
          'Autoencoders',
          'IoT Telemetry',
        ],
        majorTechnicalChallenge:
          'Handling noisy readings and temporary connectivity interruptions without triggering alert storms or losing telemetry ordering.',
        solutionAndTradeoff:
          'Combined local edge buffering with health-checked ingestion and sequence-window reconstruction scoring. Trade-off: buffered replay introduces small alert delay after reconnects in exchange for zero silent data loss.',
        securityAndPrivacy:
          'Scoped device tokens per node, payload range validation to reject malformed sensor packets, and strict separation between raw device telemetry and public dashboard views.',
        testingApproach:
          'Synthetic spike and dropout replay scenarios against the anomaly service, ingestion schema validation tests, and operator UI state checks for degraded/offline nodes.',
        measuredResult: undefined,
        status: 'Active Prototype',
        category: 'IoT or edge AI',
        filterTags: ['Machine Learning', 'AI Systems', 'Backend'],
        featured: true,
        isSample: true,
        githubUrl: undefined,
        liveDemoUrl: undefined,
        architectureDiagram: {
          viewBoxWidth: 760,
          viewBoxHeight: 270,
          caption:
            'Edge-buffered telemetry pipeline separating ingestion reliability from asynchronous sequence anomaly scoring.',
          nodes: [
            { id: 'edge', label: 'Field Sensors', sublabel: 'ESP32 + local buffer', x: 18, y: 88, width: 150, height: 66, tone: 'emerald' },
            { id: 'ingest', label: 'Ingestion Server', sublabel: 'Node.js + health checks', x: 206, y: 30, width: 154, height: 60, tone: 'blue' },
            { id: 'queue', label: 'Replay Buffer', sublabel: 'Ordered window sync', x: 206, y: 150, width: 154, height: 60, tone: 'slate' },
            { id: 'ai', label: 'Anomaly Service', sublabel: 'LSTM + Autoencoder', x: 400, y: 30, width: 154, height: 60, tone: 'violet' },
            { id: 'hub', label: 'IoT Cloud Hub', sublabel: 'Device state & flags', x: 400, y: 150, width: 154, height: 60, tone: 'blue' },
            { id: 'console', label: 'Operator Console', sublabel: 'Live status & alerts', x: 594, y: 88, width: 148, height: 66, tone: 'emerald' },
          ],
          edges: [
            { from: 'edge', to: 'ingest', label: 'stream' },
            { from: 'edge', to: 'queue', label: 'offline cache', dashed: true },
            { from: 'queue', to: 'ingest', label: 'replay', dashed: true },
            { from: 'ingest', to: 'ai', label: 'window' },
            { from: 'ai', to: 'hub', label: 'drift score' },
            { from: 'hub', to: 'console', label: 'state' },
            { from: 'ingest', to: 'console', label: 'heartbeat', dashed: true },
          ],
        },
        caseStudy: {
          context:
            'Field telemetry deployments experience unstable power, packet jitter, and gradual sensor drift that simple static min/max thresholds routinely miss or misclassify.',
          problem:
            'Operators need timely warning of abnormal multi-sensor patterns without drowning in false alarms from single-packet noise.',
          constraints: [
            'Sensor nodes must continue buffering locally when upstream links drop.',
            'Anomaly service must run independently from ingestion so model restarts do not drop packets.',
            'UI must clearly distinguish stale/disconnected nodes from healthy zero-anomaly readings.',
          ],
          architecture:
            'Edge nodes emit structured sensor readings to a Node.js ingestion service. Validated sliding windows route asynchronously to a Python LSTM + Autoencoder service producing anomaly flags, which synchronize through the IoT hub into the web console alongside node heartbeat status.',
          implementation: [
            'Defined structured multi-sensor packet schemas with timestamp and node-health fields.',
            'Separated Node.js ingestion/health APIs from the Python sequence-scoring microservice.',
            'Modeled offline-state indicators and degraded telemetry banners in the console UI.',
            'Documented circuit wiring and hardware sensor layout alongside software services.',
          ],
          aiEvaluation:
            'Planned evaluation covers false-positive rate per 24h window, detection lead time on gradual drift replays, and reconstruction-threshold sensitivity. Verified field metrics remain "Evaluation in progress".',
          softwareTesting:
            'Payload validation unit tests, simulated packet-loss and out-of-order replay checks, and UI state verification for online, stale, and anomaly-flagged sensors.',
          result: 'Evaluation in progress',
          lessonsLearned: [
            'Separating heartbeat monitoring from anomaly scoring prevents blind spots during sensor outages.',
            'Edge buffering simplifies backend consistency far more than relying on aggressive retries alone.',
          ],
          nextIteration: [
            'Benchmark lightweight quantized anomaly detectors directly on edge hardware.',
            'Add calibrated alert-suppression windows and operator feedback labeling.',
            'Publish reproducible synthetic benchmark datasets with labeled drift scenarios.',
          ],
        },
      },
      {
        slug: 'approval-gated-job-matching-engine',
        title: 'Approval-Gated Job Matching Engine',
        oneLineOutcome:
          'Scores roles using transparent skill-overlap weights and enforces an explicit human approval gate before any submission state.',
        problemStatement:
          'Opaque recommendation engines hide why a role matched, while automated apply scripts risk submitting inaccurate or duplicate applications without operator consent.',
        targetUsers:
          'Candidates and career tooling engineers seeking explainable role prioritization with strict human control.',
        engineeringApproach:
          'Replaces black-box matching and blind automation with published scoring weights, missing-skill explanations, and an explicit state machine (Prepared -> Approved -> Submitted).',
        aiComponent:
          'Deterministic weighted skill-extraction and gap-ranking pipeline paired with evidence-grounded preparation prompts and duplicate-listing screening.',
        softwareArchitecture:
          'React 19 + TypeScript client backed by an Express 5 REST API enforcing Zod schemas, JWT authentication, CSRF tokens, rate limiting, and PostgreSQL persistence (with in-memory test driver support).',
        technologyStack: [
          'TypeScript',
          'React',
          'Node.js',
          'PostgreSQL',
          'Zod',
          'Docker',
          'Vitest',
        ],
        majorTechnicalChallenge:
          'Preventing silent state transitions, duplicate ingestion across heterogeneous public ATS feeds, and CSRF/authorization gaps on state-changing routes.',
        solutionAndTradeoff:
          'Normalized incoming feeds into a canonical role schema with deterministic deduplication hashes and guarded transitions with JWT + CSRF + server-side state validation. Trade-off: slower throughput than auto-apply bots, by design, to protect accuracy and user consent.',
        securityAndPrivacy:
          'Zod input validation at every route boundary, HTTP-only JWT cookie/CSRF protections, rate limits on ingestion endpoints, and zero scraping of restricted private sites (public ATS APIs only).',
        testingApproach:
          'Vitest unit suites verifying scoring weights, deduplication keys, and illegal state-transition rejection; containerized DB integration setup for reproducible CI runs.',
        measuredResult: undefined,
        status: 'Active Prototype',
        category: 'Agentic AI',
        filterTags: ['Full Stack', 'Backend', 'AI Systems'],
        featured: true,
        isSample: true,
        githubUrl: undefined,
        liveDemoUrl: undefined,
        architectureDiagram: {
          viewBoxWidth: 760,
          viewBoxHeight: 270,
          caption:
            'Human-in-the-loop matching pipeline with transparent scoring weights, strict API guards, and an immutable audit trail.',
          nodes: [
            { id: 'ats', label: 'Public ATS APIs', sublabel: 'Normalized feeds', x: 18, y: 32, width: 150, height: 60, tone: 'slate' },
            { id: 'api', label: 'REST API Layer', sublabel: 'Zod · JWT · CSRF · RL', x: 210, y: 32, width: 154, height: 60, tone: 'blue' },
            { id: 'score', label: 'Transparent Scorer', sublabel: 'Explicit weights & gaps', x: 406, y: 32, width: 154, height: 60, tone: 'violet' },
            { id: 'db', label: 'PostgreSQL', sublabel: 'Roles & audit log', x: 600, y: 32, width: 142, height: 60, tone: 'emerald' },
            { id: 'gate', label: 'Approval Gate', sublabel: 'Explicit user review', x: 406, y: 156, width: 154, height: 60, tone: 'emerald' },
            { id: 'state', label: 'State Machine', sublabel: 'Prepared → Submitted', x: 210, y: 156, width: 154, height: 60, tone: 'blue' },
            { id: 'ui', label: 'Career Workspace', sublabel: 'Explainable breakdowns', x: 18, y: 156, width: 150, height: 60, tone: 'blue' },
          ],
          edges: [
            { from: 'ats', to: 'api', label: 'ingest' },
            { from: 'api', to: 'score', label: 'dedupe' },
            { from: 'score', to: 'db', label: 'persist' },
            { from: 'score', to: 'gate', label: 'shortlist' },
            { from: 'gate', to: 'state', label: 'approve' },
            { from: 'state', to: 'ui', label: 'status' },
            { from: 'gate', to: 'db', label: 'audit', dashed: true },
          ],
        },
        caseStudy: {
          context:
            'Automated career tools frequently optimize for volume over relevance, leaving users unsure why roles surfaced and exposing them to low-quality automated submissions.',
          problem:
            'Unify public role feeds into one transparent workspace where every score is explainable and no external action bypasses explicit human confirmation.',
          constraints: [
            'Use only sanctioned public ATS APIs—no brittle or restricted scraping.',
            'Every score must display exact matched and missing criteria.',
            'State transitions must reject skipping the manual approval step on the server.',
          ],
          architecture:
            'An Express 5 API normalizes public ATS records, deduplicates listings, applies visible weighted scoring, persists audit logs in PostgreSQL, and enforces a strict server-side approval state machine before updating status to submitted.',
          implementation: [
            'Built connector adapters mapping heterogeneous ATS payloads to a single validated schema.',
            'Exposed scoring weights alongside matched/missing skill breakdowns in the UI.',
            'Added JWT, CSRF, Zod request parsing, and rate limiting across API routes.',
            'Containerized local development with an in-memory Postgres fallback for zero-setup demos.',
          ],
          aiEvaluation:
            'Evaluates ranking consistency against manually labeled role fixtures and verifies zero hallucinated skills appear in gap summaries. Quantitative precision/recall studies are currently "Evaluation in progress".',
          softwareTesting:
            'Automated unit tests covering weight math, duplicate detection, invalid JWT/CSRF rejections, and state-machine invariants.',
          result: 'Evaluation in progress',
          lessonsLearned: [
            'Deterministic scoring weights beat pure embedding similarity whenever users demand explainable "why not" feedback.',
            'Server-enforced state transitions eliminate entire classes of accidental UI double-submit bugs.',
          ],
          nextIteration: [
            'Add offline evaluation sets measuring top-k relevance across varied role profiles.',
            'Introduce structured webhook retries with idempotency keys.',
          ],
        },
      },
      {
        slug: 'hybrid-rag-documentation-assistant',
        title: 'Hybrid RAG Documentation Assistant',
        oneLineOutcome:
          'Routes technical documentation queries across dense vector and exact keyword indexes to produce grounded, source-linked answers.',
        problemStatement:
          'Plain keyword search misses conceptual synonyms across technical docs, while standalone vector search struggles with exact API flags, error codes, and config keys.',
        targetUsers:
          'Developers searching dense technical guides, architecture notes, and API references.',
        engineeringApproach:
          'Combines semantic embeddings with lexical term matching behind an intent router that prioritizes high-precision retrieval before synthesis.',
        aiComponent:
          'Query router + hybrid vector/keyword retrieval pipeline feeding grounded context chunks and strict citation instructions to the language model.',
        softwareArchitecture:
          'Ingestion chunking pipeline feeds dual search indexes; runtime API executes query routing, context fusion, grounded generation, and source attribution logging.',
        technologyStack: ['Python', 'RAG', 'Vector Search', 'Embeddings', 'REST APIs', 'Evaluation'],
        majorTechnicalChallenge:
          'Balancing recall and precision when queries mix exact identifiers (e.g., error codes) with broad architectural questions.',
        solutionAndTradeoff:
          'Paired lexical BM25-style matching with vector retrieval and rank fusion instead of relying on embeddings alone. Trade-off: maintaining two index paths increases ingestion complexity and storage overhead.',
        securityAndPrivacy:
          'Applies strict document-scope boundaries during retrieval so prompts never retrieve out-of-scope records, and instructs refusal when supporting context is absent.',
        testingApproach:
          'Curated question-source pairs verifying expected document retrieval, plus unanswerable-question checks confirming grounded abstention.',
        measuredResult: undefined,
        status: 'Lab Build',
        category: 'Generative AI and RAG',
        filterTags: ['AI Systems', 'Research'],
        featured: false,
        isSample: true,
        architectureDiagram: {
          viewBoxWidth: 720,
          viewBoxHeight: 240,
          caption:
            'Hybrid retrieval path fusing exact lexical hits with semantic similarity before grounded generation.',
          nodes: [
            { id: 'q', label: 'User Query', sublabel: 'Intent + exact terms', x: 18, y: 88, width: 136, height: 60, tone: 'blue' },
            { id: 'route', label: 'Query Router', sublabel: 'Scope & mode check', x: 192, y: 88, width: 136, height: 60, tone: 'violet' },
            { id: 'vec', label: 'Vector Index', sublabel: 'Dense embeddings', x: 372, y: 26, width: 146, height: 58, tone: 'blue' },
            { id: 'kw', label: 'Keyword Index', sublabel: 'Exact flags & IDs', x: 372, y: 152, width: 146, height: 58, tone: 'emerald' },
            { id: 'gen', label: 'Grounded LLM', sublabel: 'Fusion + citations', x: 558, y: 88, width: 144, height: 60, tone: 'violet' },
          ],
          edges: [
            { from: 'q', to: 'route', label: 'ask' },
            { from: 'route', to: 'vec', label: 'semantic' },
            { from: 'route', to: 'kw', label: 'lexical', dashed: true },
            { from: 'vec', to: 'gen', label: 'top-k' },
            { from: 'kw', to: 'gen', label: 'top-k' },
          ],
        },
        caseStudy: {
          context:
            'Engineering documentation mixes conceptual prose with exact identifiers like CLI flags and status codes where single-mode retrieval consistently underperforms.',
          problem:
            'Deliver concise technical answers pinned explicitly to source documents with clear abstention when evidence is missing.',
          constraints: [
            'Answers must cite retrieved chunks—no unsupported extrapolation.',
            'Handle both conceptual questions and exact symbol lookups reliably.',
          ],
          architecture:
            'Incoming queries pass through a lightweight router into parallel vector and keyword indexes. Candidate passages merge into a deduplicated context window for grounded synthesis and citation formatting.',
          implementation: [
            'Structured chunking preserving headings and source metadata.',
            'Implemented parallel semantic + keyword retrieval with rank-fusion merging.',
            'Added prompt rules enforcing explicit abstention on low-evidence queries.',
          ],
          aiEvaluation:
            'Retrieval relevance (Recall@k, MRR) and grounded faithfulness checks are designed as offline regression suites; public numbers are marked "Evaluation in progress".',
          softwareTesting:
            'Unit tests verifying chunk metadata integrity, empty-index fallback handling, and router classification edge cases.',
          result: 'Evaluation in progress',
          lessonsLearned: [
            'Hybrid retrieval immediately reduces silent misses on error codes and exact config keys.',
            'Good chunk boundaries and heading preservation often outperform prompt tweaking.',
          ],
          nextIteration: [
            'Benchmark cross-encoder reranking latency against retrieval gain.',
            'Add automated regression gates for unanswerable-query refusal.',
          ],
        },
      },
      {
        slug: 'solar-sizing-installer-platform',
        title: 'Solar Sizing & Installer Workflow Platform',
        oneLineOutcome:
          'Separates consumer capacity estimation from installer management workflows across a typed full-stack REST platform.',
        problemStatement:
          'Comparing rooftop solar options often forces homeowners to call multiple installers before seeing transparent system-size and payback estimates.',
        targetUsers:
          'Prospective residential users estimating capacity and installation teams tracking inquiries.',
        engineeringApproach:
          'Builds a clean dual-role web architecture centered on deterministic sizing math and clear persistence boundaries between consumer inputs and installer dashboards.',
        aiComponent:
          'Deterministic estimation engine (no unnecessary LLM added where transparent domain formulas provide exact, reproducible calculations).',
        softwareArchitecture:
          'Component-based React frontend communicating over REST APIs with a Node.js/Express service layer and document persistence.',
        technologyStack: ['React', 'Node.js', 'REST APIs', 'JavaScript', 'Full-Stack Design'],
        majorTechnicalChallenge:
          'Keeping role-specific workflows cleanly isolated while sharing a single estimation schema and calculation module.',
        solutionAndTradeoff:
          'Extracted sizing calculations into pure, testable functions shared by API validation and UI previews, backed by role-scoped endpoints. Trade-off: deterministic rules simplify verification but omit hyper-local shading physics until satellite inputs exist.',
        securityAndPrivacy:
          'Avoids exposing cross-user inquiry records via role checks and keeps estimation usable without collecting unnecessary personal information.',
        testingApproach:
          'Boundary tests for capacity sizing formulas (zero usage, high load, invalid inputs) and API route validation checks.',
        measuredResult: undefined,
        status: 'Reference Architecture',
        category: 'Full-stack software',
        filterTags: ['Full Stack', 'Backend'],
        featured: false,
        isSample: true,
        architectureDiagram: {
          viewBoxWidth: 720,
          viewBoxHeight: 220,
          caption:
            'Dual-role web architecture sharing deterministic sizing logic across consumer and installer workflows.',
          nodes: [
            { id: 'home', label: 'Consumer View', sublabel: 'Sizing calculator', x: 18, y: 28, width: 148, height: 58, tone: 'blue' },
            { id: 'inst', label: 'Installer View', sublabel: 'Workflow queue', x: 18, y: 128, width: 148, height: 58, tone: 'emerald' },
            { id: 'api', label: 'REST API', sublabel: 'Auth & role checks', x: 240, y: 78, width: 152, height: 60, tone: 'blue' },
            { id: 'calc', label: 'Sizing Engine', sublabel: 'Pure formulas', x: 468, y: 28, width: 152, height: 58, tone: 'slate' },
            { id: 'db', label: 'Data Store', sublabel: 'Estimates & quotes', x: 468, y: 128, width: 152, height: 58, tone: 'violet' },
          ],
          edges: [
            { from: 'home', to: 'api', label: 'estimate' },
            { from: 'inst', to: 'api', label: 'manage' },
            { from: 'api', to: 'calc', label: 'compute' },
            { from: 'api', to: 'db', label: 'persist' },
            { from: 'calc', to: 'db', label: 'snapshot', dashed: true },
          ],
        },
        caseStudy: {
          context:
            'Early-stage solar comparisons break down when sizing math is opaque and installer workflows live inside disconnected spreadsheets.',
          problem:
            'Provide transparent sizing estimates upfront while giving installers structured inquiry records.',
          constraints: [
            'Use deterministic, auditable math instead of opaque heuristics.',
            'Enforce strict isolation between consumer and installer views.',
          ],
          architecture:
            'A React client renders distinct views by role against a REST API enforcing authorization checks, invoking pure sizing logic, and storing inquiry snapshots.',
          implementation: [
            'Implemented interactive sizing and payback estimator inputs with input bounds.',
            'Modeled separate route hierarchies for consumer comparison and installer tracking.',
          ],
          aiEvaluation:
            'Intentionally deterministic—no AI model required for core arithmetic. Future extension could evaluate roof-irradiance estimation models.',
          softwareTesting:
            'Input-bounds testing on estimator formulas and authorization checks across role-specific endpoints.',
          result: 'Evaluation in progress',
          lessonsLearned: [
            'Knowing when NOT to use an LLM is just as valuable as knowing how to orchestrate one.',
            'Pure calculation modules eliminate client/server rounding mismatches.',
          ],
          nextIteration: [
            'Introduce regional tariff presets and sensitivity sliders.',
            'Add relational migration path for multi-installer quote comparisons.',
          ],
        },
      },
      {
        slug: 'digital-payment-threat-model-framework',
        title: 'Digital Payment Threat-Model Framework',
        oneLineOutcome:
          'Structured threat model and practical checklist taxonomy mapping common payment phishing and social-engineering vectors.',
        problemStatement:
          'Everyday digital payment users encounter phishing links and impersonation scams without concise, scenario-driven verification checklists.',
        targetUsers:
          'Security educators, student developers, and product teams designing payment-safety UX friction.',
        engineeringApproach:
          'Organizes scam vectors from exposure channel through failure point, preventative friction control, and post-incident response step.',
        aiComponent:
          'Concept research scope; evaluates future assistive link-triage rules strictly as explainable heuristics rather than unverified black-box verdicts.',
        softwareArchitecture:
          'Structured threat-model specification and reusable checklist taxonomy (concept documentation scope; no deployed backend).',
        technologyStack: ['Threat Modeling', 'Security Design', 'Documentation', 'System Design'],
        majorTechnicalChallenge:
          'Keeping security guidance actionable for non-specialists without relying on fear-driven jargon or outdated attack patterns.',
        solutionAndTradeoff:
          'Mapped concrete attack vectors directly to single-step verification checks. Trade-off: concise checklists trade exhaustive academic coverage for rapid comprehension under pressure.',
        securityAndPrivacy:
          'Purely defensive taxonomy containing zero real victim data, zero phishing URLs, and zero offensive tooling.',
        testingApproach:
          'Scenario walkthrough review checking each checklist item against realistic payment and impersonation flows.',
        measuredResult: undefined,
        status: 'Concept Scope',
        category: 'Automation',
        filterTags: ['Research', 'AI Systems'],
        featured: false,
        isSample: true,
        architectureDiagram: {
          viewBoxWidth: 720,
          viewBoxHeight: 210,
          caption:
            'Defensive threat-modeling loop connecting attack channels to actionable prevention controls.',
          nodes: [
            { id: 'vec', label: 'Attack Channels', sublabel: 'Links, calls & QR', x: 18, y: 74, width: 146, height: 60, tone: 'slate' },
            { id: 'map', label: 'Threat Model', sublabel: 'Trust boundaries', x: 200, y: 74, width: 146, height: 60, tone: 'violet' },
            { id: 'ctrl', label: 'Defense Playbook', sublabel: 'Friction & checks', x: 382, y: 74, width: 146, height: 60, tone: 'blue' },
            { id: 'chk', label: 'Action Checklist', sublabel: 'Prevent & respond', x: 564, y: 74, width: 138, height: 60, tone: 'emerald' },
          ],
          edges: [
            { from: 'vec', to: 'map', label: 'classify' },
            { from: 'map', to: 'ctrl', label: 'mitigate' },
            { from: 'ctrl', to: 'chk', label: 'apply' },
            { from: 'chk', to: 'vec', label: 'update taxonomy', curve: 'down', dashed: true },
          ],
        },
        caseStudy: {
          context:
            'Consumer payment scams succeed primarily through urgency and broken trust signals rather than cryptographic attacks.',
          problem:
            'Translate recurring social-engineering patterns into a clear, structured reference that product teams and everyday users can apply immediately.',
          constraints: [
            'Concept scope only—no fabricated efficacy stats or claim of production deployment.',
            'Purely defensive educational framing.',
          ],
          architecture:
            'Four-stage mapping from exposure vector to trust-boundary failure, UX/procedural defense control, and incident response checklist.',
          implementation: [
            'Cataloged common impersonation, QR-swap, and phishing-link trust failures.',
            'Drafted concise verification heuristics mapped to each vector.',
          ],
          aiEvaluation:
            'No live model deployed; documented strict precision/abstention criteria required before any future automated message triage.',
          softwareTesting:
            'Peer-style checklist clarity review across representative scam scenarios.',
          result: 'Evaluation in progress',
          lessonsLearned: [
            'Defensive UX friction works best when placed exactly at irreversible confirmation boundaries.',
          ],
          nextIteration: [
            'Build an interactive, privacy-safe sandbox classifier with transparent rule explanations.',
          ],
        },
      },
    ],
  },

  aiLabSection: {
    title: 'AI Engineering Lab',
    subtitle:
      'Evaluating intelligent systems beyond single-prompt demonstrations. Metrics display numerical values only once verified and supplied in data/portfolio.ts.',
    workflow: ['Experiment', 'Evaluate', 'Improve'],
    unmeasuredLabel: 'Unmeasured · framework ready',
    metrics: [
      {
        id: 'task-success',
        title: 'Accuracy or task success',
        description:
          'Measures whether end-to-end workflows complete the stated task under deterministic pass criteria.',
        method: 'Golden task suite with binary pass/fail assertions per run.',
        tone: 'blue',
      },
      {
        id: 'prf1',
        title: 'Precision, recall and F1 score',
        description:
          'Quantifies false alarms versus missed detections across classification and anomaly-flagging workloads.',
        method: 'Labeled holdout set tracked per threshold change.',
        tone: 'blue',
      },
      {
        id: 'retrieval-relevance',
        title: 'Retrieval relevance',
        description:
          'Verifies whether hybrid search places authoritative source chunks inside the top-k context window.',
        method: 'Recall@k and MRR across question-to-source pairs.',
        tone: 'violet',
      },
      {
        id: 'hallucination-rate',
        title: 'Hallucination rate',
        description:
          'Tracks claims, numbers, or URLs emitted without backing evidence IDs from retrieved context.',
        method: 'Automated claim-to-source verifier + spot audits.',
        tone: 'violet',
      },
      {
        id: 'latency',
        title: 'Response latency',
        description:
          'Separates time-to-first-token, retrieval overhead, and total end-to-end p50/p95 execution time.',
        method: 'Structured span timings around retrieval and inference calls.',
        tone: 'emerald',
      },
      {
        id: 'cost',
        title: 'Token or inference cost',
        description:
          'Monitors prompt size, cache hit rate, and model-tier routing efficiency per completed workflow.',
        method: 'Per-request token accounting logged without raw PII.',
        tone: 'emerald',
      },
      {
        id: 'safety-checks',
        title: 'Safety checks',
        description:
          'Validates prompt-injection resilience, output policy boundaries, and safe refusal behavior.',
        method: 'Adversarial fixture bank testing unauthorized instructions.',
        tone: 'slate',
      },
      {
        id: 'human-eval',
        title: 'Human evaluation',
        description:
          'Captures structured rubric reviews where automated checks cannot measure nuance or usability.',
        method: 'Side-by-side blind comparison rubrics for major changes.',
        tone: 'slate',
      },
      {
        id: 'model-drift',
        title: 'Model drift',
        description:
          'Watches input distribution shifts, provider model updates, and decaying verification pass rates over time.',
        method: 'Scheduled replay against frozen regression baselines.',
        tone: 'blue',
      },
      {
        id: 'failure-analysis',
        title: 'Failure analysis',
        description:
          'Categorizes every bad run into retrieval miss, reasoning error, schema mismatch, or bad source data.',
        method: 'Error taxonomy tagging driving the next sprint fix.',
        tone: 'violet',
      },
    ],
  },

  softwareEngineeringSection: {
    title: 'From prototype to production',
    subtitle:
      'Models sit inside software systems. Reliable delivery follows a disciplined lifecycle from problem scoping through observability.',
    lifecycle: [
      { step: 1, title: 'Understand the problem', description: 'Validate user workflow, pain points, and non-goals before selecting a model.', artifact: 'Problem brief' },
      { step: 2, title: 'Define requirements', description: 'Capture functional invariants, latency budgets, privacy boundaries, and failure tolerance.', artifact: 'Spec & constraints' },
      { step: 3, title: 'Design architecture', description: 'Map service boundaries, data ownership, retrieval paths, and fallback strategies.', artifact: 'Architecture diagram' },
      { step: 4, title: 'Build the core system', description: 'Ship the deterministic backbone—schemas, storage, auth, and typed APIs—first.', artifact: 'Core API & UI' },
      { step: 5, title: 'Integrate intelligence', description: 'Plug in retrieval, prompts, or ML models behind replaceable interfaces and guardrails.', artifact: 'Verified AI layer' },
      { step: 6, title: 'Test normal and failure cases', description: 'Cover boundary inputs, timeouts, provider outages, and adversarial prompt inputs.', artifact: 'Automated test suite' },
      { step: 7, title: 'Deploy and observe', description: 'Automate builds with privacy/security gates, structured logging, and health checks.', artifact: 'CI/CD & telemetry' },
      { step: 8, title: 'Improve using feedback', description: 'Promote real failure traces into regression tests and refine systematically.', artifact: 'Iteration changelog' },
    ],
    practices: [
      { id: 'clean-arch', title: 'Clean architecture', description: 'Strict separation between domain logic, external SDK adapters, and presentation layers.', evidenceExample: 'Typed service boundaries & swappable LLM providers' },
      { id: 'reusable-components', title: 'Reusable components', description: 'Composable UI primitives and pure utility modules with clear props and zero hidden state.', evidenceExample: 'Shared case-study, diagram & validation modules' },
      { id: 'secure-api', title: 'Secure API design', description: 'Schema validation, explicit auth/CSRF boundaries, least privilege, and predictable error envelopes.', evidenceExample: 'Zod boundary parsing & rate-limited endpoints' },
      { id: 'db-modeling', title: 'Database modelling', description: 'Normalized relational constraints, clear indexes, idempotent writes, and auditable transitions.', evidenceExample: 'Explicit state tables & immutable evidence IDs' },
      { id: 'automated-testing', title: 'Automated testing', description: 'Unit tests for business rules, contract checks on parsers, and E2E verification for critical paths.', evidenceExample: 'Vitest + Playwright + axe-core CI checks' },
      { id: 'error-handling', title: 'Error handling', description: 'Explicit typed error states, bounded retries, graceful degradation, and actionable recovery copy.', evidenceExample: 'Error boundaries & fallback routing' },
      { id: 'logging-monitoring', title: 'Logging and monitoring', description: 'Structured, PII-scrubbed event traces capturing correlation IDs, latencies, and verification outcomes.', evidenceExample: 'Sanitized telemetry without raw prompts' },
      { id: 'perf-opt', title: 'Performance optimization', description: 'Profile before tuning—trim bundle weight, eliminate waterfalls, and cache deterministic lookups.', evidenceExample: 'Static export & zero-bloat SVG diagrams' },
      { id: 'deployment-readiness', title: 'Deployment readiness', description: 'Reproducible builds, explicit env validation, rollback discipline, and automated static privacy checks.', evidenceExample: 'GitHub Actions build & privacy gate' },
    ],
  },

  systemDesignSection: {
    title: 'Reference AI & software architecture',
    subtitle:
      'Select any layer or control annotation to inspect its responsibility, implementation pattern, and engineering trade-off.',
    layers: [
      {
        id: 'clients',
        label: 'Client Applications',
        sublabel: 'Web UI, mobile clients & internal consoles',
        responsibility:
          'Presents typed state, transparent confidence indicators, keyboard-accessible controls, and explicit human approval actions.',
        keyControls: ['Input validation', 'Accessible feedback', 'No secrets in client bundle'],
        tone: 'blue',
      },
      {
        id: 'gateway',
        label: 'API Gateway',
        sublabel: 'Edge routing, TLS termination & traffic policy',
        responsibility:
          'Terminates external traffic, enforces identity verification, throttles abusive bursts, and normalizes request correlation IDs.',
        keyControls: ['Authentication', 'Rate limiting', 'CORS & security headers'],
        tone: 'slate',
      },
      {
        id: 'services',
        label: 'Application Services',
        sublabel: 'Deterministic business logic & workflow state',
        responsibility:
          'Owns domain invariants, idempotency, job orchestration, authorization checks, and transactional writes before/after model calls.',
        keyControls: ['Data validation', 'Asynchronous jobs', 'State-machine guards'],
        tone: 'blue',
      },
      {
        id: 'orchestration',
        label: 'AI Orchestration',
        sublabel: 'Prompt templates, routers, guardrails & verifiers',
        responsibility:
          'Manages context budgets, selects retrieval/model strategies, validates structured outputs, and routes uncertain results for review.',
        keyControls: ['Model fallback', 'Evidence verification', 'Human review'],
        tone: 'violet',
      },
      {
        id: 'capabilities',
        label: 'Models + Vector Database + External Tools',
        sublabel: 'LLMs, embeddings, hybrid indexes & typed MCP tools',
        responsibility:
          'Executes inference, semantic/lexical search, and permission-scoped tool actions behind replaceable interfaces.',
        keyControls: ['Caching', 'Tool allowlists', 'Timeout budgets'],
        tone: 'violet',
      },
      {
        id: 'database',
        label: 'Operational Database',
        sublabel: 'Transactional state, audit logs & metadata',
        responsibility:
          'Stores authoritative records, approval audit trails, versioned configurations, and immutable evidence references.',
        keyControls: ['Schema constraints', 'Backup & recovery', 'Minimal PII retention'],
        tone: 'emerald',
      },
      {
        id: 'monitoring',
        label: 'Monitoring and Evaluation',
        sublabel: 'Traces, latency budgets, eval suites & drift checks',
        responsibility:
          'Collects PII-scrubbed telemetry, tracks quality regressions across releases, and converts production failures into test fixtures.',
        keyControls: ['Logging', 'Evaluation replays', 'Alerting thresholds'],
        tone: 'emerald',
      },
    ],
    annotations: [
      {
        id: 'auth',
        title: 'Authentication',
        layerId: 'gateway',
        summary: 'Verifies caller identity at the edge and re-checks resource authorization inside services.',
        implementationNote: 'Short-lived tokens, OAuth PKCE for delegated flows, and server-side RBAC checks.',
        tradeoff: 'Strict per-request checks add minimal overhead while eliminating bypassed-middleware bugs.',
      },
      {
        id: 'rate-limiting',
        title: 'Rate limiting',
        layerId: 'gateway',
        summary: 'Protects APIs and costly model inference routes from burst traffic and runaway loops.',
        implementationNote: 'Token-bucket quotas keyed by caller/session with explicit retry-after headers.',
        tradeoff: 'Overly tight limits degrade bursty UX; overly loose limits risk cost spikes.',
      },
      {
        id: 'caching',
        title: 'Caching',
        layerId: 'capabilities',
        summary: 'Avoids recomputing identical embeddings, static lookups, and deterministic pre-processing.',
        implementationNote: 'Content-hashed keys with explicit TTL and versioned invalidation on schema/index updates.',
        tradeoff: 'Stale cache keys can mask fresh updates unless tied strictly to source hashes.',
      },
      {
        id: 'async-jobs',
        title: 'Asynchronous jobs',
        layerId: 'services',
        summary: 'Moves long-running ingestion, indexing, and batch evaluation off blocking request paths.',
        implementationNote: 'Queued worker execution with idempotency keys, backoff retries, and dead-letter review.',
        tradeoff: 'Requires explicit job-status UX and retry safety instead of a single synchronous response.',
      },
      {
        id: 'data-validation',
        title: 'Data validation',
        layerId: 'services',
        summary: 'Rejects malformed inputs and invalid LLM JSON structures at every trust boundary.',
        implementationNote: 'Typed schemas (Zod/Pydantic) governing requests, tool arguments, and model outputs.',
        tradeoff: 'Stricter parsing surfaces contract drift early instead of corrupting downstream tables.',
      },
      {
        id: 'model-fallback',
        title: 'Model fallback',
        layerId: 'orchestration',
        summary: 'Preserves availability when primary inference endpoints time out, rate-limit, or degrade.',
        implementationNote: 'Circuit breaker + bounded timeout routing to secondary model or deterministic safe response.',
        tradeoff: 'Secondary models may vary in quality, so fallback outputs must still pass verification gates.',
      },
      {
        id: 'logging',
        title: 'Logging',
        layerId: 'monitoring',
        summary: 'Records structured, correlation-ID traces with automated scrubbing before storage.',
        implementationNote: 'Emit latency, token counts, rule outcomes, and error classes—never raw secrets or PII.',
        tradeoff: 'Scrubbing limits verbatim replay, so synthetic repro fixtures are stored separately.',
      },
      {
        id: 'human-review',
        title: 'Human review',
        layerId: 'orchestration',
        summary: 'Requires explicit operator sign-off before irreversible, external, or low-confidence actions.',
        implementationNote: 'Queue items with source evidence IDs, diff views, and audited approve/reject transitions.',
        tradeoff: 'Reduces zero-touch automation speed in exchange for accountability and user trust.',
      },
    ],
  },

  experienceSection: {
    journeyTitle: 'Engineering Journey',
    professionalTitle: 'Experience',
    journeySubtitle:
      'Focused on verifiable project builds, structured technical training, and applied engineering milestones—no fictional employers or inflated titles.',
    professionalSubtitle:
      'Verified roles, engineering responsibilities, technical stacks, and documented outcomes.',
    entries: [
      {
        id: 'milestone-ai-systems',
        milestone: 'Applied AI & Verification Systems',
        organizationType: 'Independent Engineering Builds',
        duration: 'Recent cycle',
        responsibilities: [
          'Architected evidence-first analysis pipelines separating static extraction from LLM generation.',
          'Built human-approval state machines and schema-validated API boundaries across full-stack prototypes.',
          'Documented failure modes, evaluation criteria, and explicit privacy boundaries for each system.',
        ],
        technologies: ['Python', 'FastAPI', 'TypeScript', 'React', 'RAG', 'Evaluation Harnesses'],
        outcome:
          'Multiple working prototypes with explicit architecture diagrams and transparent verification framing; benchmark sweeps ongoing.',
        evidenceLabel: 'Explore case studies',
        evidenceUrl: '#projects',
        isSample: true,
      },
      {
        id: 'milestone-iot-ml',
        milestone: 'Edge Telemetry & Sequence Modeling',
        organizationType: 'Applied Systems & Lab Project',
        duration: 'Project cycle',
        responsibilities: [
          'Connected multi-sensor edge hardware streams with health-checked backend ingestion services.',
          'Separated real-time anomaly detection microservices from cloud synchronization and operator dashboards.',
        ],
        technologies: ['Python', 'Node.js', 'ESP32', 'LSTM', 'Autoencoders', 'REST APIs'],
        outcome:
          'End-to-end telemetry prototype supporting offline buffering and structured drift alerting.',
        evidenceLabel: 'View telemetry case study',
        evidenceUrl: '#projects',
        isSample: true,
      },
      {
        id: 'milestone-structured-training',
        milestone: 'AI, Full-Stack & Cloud Training Tracks',
        organizationType: 'Structured Technical Learning & Labs',
        duration: 'Multi-track progression',
        responsibilities: [
          'Completed hands-on lab modules spanning generative AI workflows, RAG indexing, agentic tool integration, and cloud fundamentals.',
          'Practiced full-stack web engineering, relational SQL modeling, Git workflows, and application security hygiene.',
        ],
        technologies: ['Python', 'SQL', 'PostgreSQL', 'Docker', 'Git', 'Cloud AI Labs'],
        outcome:
          'Built foundational fluency connecting data modeling, backend APIs, and applied ML patterns.',
        isSample: true,
      },
      {
        id: 'milestone-cs-foundation',
        milestone: 'Computer Science & Software Foundations',
        organizationType: 'Formal Technical Study (Anonymous)',
        duration: 'Foundational period',
        responsibilities: [
          'Studied data structures, algorithms, relational database systems, operating systems, and object-oriented software engineering.',
          'Applied coursework directly to web applications, API prototypes, and collaborative technical projects.',
        ],
        technologies: ['Java', 'Python', 'SQL', 'Data Structures', 'OOP', 'System Design'],
        outcome:
          'Established core engineering habits around modular design, correctness, and maintainable code.',
        isSample: true,
      },
    ],
  },

  problemSolvingSection: {
    title: 'How I approach difficult engineering problems',
    subtitle:
      'Eight operating habits used when translating open-ended goals into systems that stay debuggable after launch.',
    principles: [
      {
        id: 'clarify-need',
        title: 'Clarify the real user need',
        summary: 'Confirm what outcome matters before jumping to frameworks or model sizes.',
        inPractice: 'Write a 3-sentence problem statement specifying who benefits and what failure looks like.',
      },
      {
        id: 'identify-constraints',
        title: 'Identify technical and operational constraints',
        summary: 'Map latency limits, budget, data availability, connectivity, and maintenance capacity early.',
        inPractice: 'List hard non-negotiables alongside nice-to-have features before designing services.',
      },
      {
        id: 'smallest-system',
        title: 'Start with the smallest testable system',
        summary: 'Prove the riskiest data or integration boundary with a thin vertical slice first.',
        inPractice: 'Stand up one validated input -> output loop before adding abstractions or multi-agent layers.',
      },
      {
        id: 'measure-first',
        title: 'Measure before optimizing',
        summary: 'Use baseline traces and evaluation suites instead of intuition when choosing trade-offs.',
        inPractice: 'Isolate whether latency or errors come from retrieval, prompts, I/O, or database queries.',
      },
      {
        id: 'failure-early',
        title: 'Design failure handling early',
        summary: 'Treat timeouts, malformed JSON, empty results, and provider outages as normal states.',
        inPractice: 'Define explicit fallback responses, bounded retries, and degraded UI states upfront.',
      },
      {
        id: 'document-decisions',
        title: 'Document important decisions',
        summary: 'Record why an approach was chosen—and which trade-offs were accepted.',
        inPractice: 'Pair architecture diagrams with concise context, alternatives considered, and revisit triggers.',
      },
      {
        id: 'security-privacy',
        title: 'Treat security and privacy as requirements',
        summary: 'Minimize collected data, validate every boundary, and scrub logs prior to persistence.',
        inPractice: 'Automate static privacy and schema checks inside CI before code ever deploys.',
      },
      {
        id: 'evidence-iteration',
        title: 'Improve through evidence rather than assumptions',
        summary: 'Turn real errors and edge cases into repeatable regression tests.',
        inPractice: 'Every resolved defect adds a failing-then-passing test case or evaluation fixture.',
      },
    ],
  },

  codeQualitySection: {
    title: 'Code structure & verification patterns',
    subtitle:
      'Short, syntactically correct snippets illustrating API boundary validation, grounded AI verification, regression testing, and relational data modeling.',
    verifiedLinkLabel: 'View verified implementations',
    verifiedLinkHref: '#projects',
    tabs: [
      {
        id: 'api',
        label: 'API',
        filename: 'routes/analyze.py',
        language: 'python',
        caption:
          'Architectural example: FastAPI endpoint enforcing strict request bounds, typed responses, and explicit error mapping.',
        isArchitecturalExample: true,
        code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, HttpUrl

app = FastAPI(title="Verification API")

class AnalyzeRequest(BaseModel):
    source_url: HttpUrl
    max_files: int = Field(default=40, ge=1, le=200)

class EvidenceSignal(BaseModel):
    evidence_id: str
    kind: str
    value: str

@app.post("/v1/analyze", response_model=list[EvidenceSignal])
async def analyze_source(payload: AnalyzeRequest) -> list[EvidenceSignal]:
    if payload.source_url.scheme != "https":
        raise HTTPException(status_code=400, detail="Only HTTPS targets are accepted.")

    # Deterministic extraction runs before any LLM call.
    signals = await extract_verified_signals(str(payload.source_url), payload.max_files)
    if not signals:
        raise HTTPException(status_code=422, detail="No verifiable signals extracted.")
    return signals`,
      },
      {
        id: 'ai-pipeline',
        label: 'AI pipeline',
        filename: 'pipeline/verify_claims.py',
        language: 'python',
        caption:
          'Architectural example: deterministic verification gate blocking generated claims whose evidence IDs do not exist.',
        isArchitecturalExample: true,
        code: `from dataclasses import dataclass

@dataclass(frozen=True)
class ClaimDraft:
    statement: str
    cited_ids: tuple[str, ...]

@dataclass(frozen=True)
class VerificationResult:
    approved: bool
    rejected_statements: tuple[str, ...]

def verify_grounded_claims(
    claims: list[ClaimDraft],
    known_evidence_ids: set[str],
) -> VerificationResult:
    rejected: list[str] = []

    for claim in claims:
        missing = [cid for cid in claim.cited_ids if cid not in known_evidence_ids]
        if not claim.cited_ids or missing:
            rejected.append(claim.statement)

    return VerificationResult(
        approved=len(rejected) == 0,
        rejected_statements=tuple(rejected),
    )`,
      },
      {
        id: 'testing',
        label: 'Testing',
        filename: 'tests/verify_claims.test.ts',
        language: 'typescript',
        caption:
          'Architectural example: unit tests locking down abstention and unverified-claim rejection.',
        isArchitecturalExample: true,
        code: `import { describe, expect, it } from 'vitest';
import { verifyGroundedClaims } from './verifyClaims';

describe('verifyGroundedClaims', () => {
  it('blocks claims without matching evidence IDs', () => {
    const result = verifyGroundedClaims(
      [{ statement: 'Throughput reached 99.4%.', citedIds: ['ev-missing'] }],
      new Set(['ev-route-01']),
    );

    expect(result.approved).toBe(false);
    expect(result.rejectedStatements).toContain('Throughput reached 99.4%.');
  });

  it('approves claims traced strictly to known signals', () => {
    const result = verifyGroundedClaims(
      [{ statement: 'REST route validated with Zod.', citedIds: ['ev-route-01'] }],
      new Set(['ev-route-01']),
    );

    expect(result.approved).toBe(true);
    expect(result.rejectedStatements).toHaveLength(0);
  });
});`,
      },
      {
        id: 'data-model',
        label: 'Data model',
        filename: 'db/schema.sql',
        language: 'sql',
        caption:
          'Architectural example: relational schema enforcing approval state transitions and auditable evidence links.',
        isArchitecturalExample: true,
        code: `CREATE TABLE evaluation_runs (
  id UUID PRIMARY KEY,
  project_slug TEXT NOT NULL,
  prompt_version TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('queued', 'running', 'passed', 'failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE claim_verifications (
  id UUID PRIMARY KEY,
  run_id UUID NOT NULL REFERENCES evaluation_runs(id) ON DELETE CASCADE,
  evidence_id TEXT NOT NULL,
  verdict TEXT NOT NULL CHECK (verdict IN ('approved', 'rejected')),
  reviewed_by_human BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (run_id, evidence_id)
);

CREATE INDEX idx_claim_verifications_run ON claim_verifications(run_id);`,
      },
    ],
  },

  activitySection: {
    title: 'Engineering activity & research backlog',
    subtitle:
      'Curated for relevance and substance—no vanity commit streaks or empty activity graphs. Populate verified links inside data/portfolio.ts when ready.',
    groups: [
      {
        id: 'repositories',
        title: 'Selected repositories',
        description: 'High-signal reference builds paired with reproducible documentation.',
        enabled: true,
        items: [
          {
            id: 'repo-verifier',
            title: 'evidence-verifier-pipeline',
            summary: 'Two-pass extraction and citation verification template for grounded LLM outputs.',
            tag: 'Python / FastAPI',
            status: 'Link ready for config',
          },
          {
            id: 'repo-telemetry',
            title: 'edge-telemetry-anomaly-lab',
            summary: 'Simulated drift replay harness paired with LSTM + autoencoder scoring.',
            tag: 'Python / Node.js',
            status: 'Link ready for config',
          },
        ],
      },
      {
        id: 'open-source',
        title: 'Open-source contributions',
        description: 'Substantive fixes, docs clarifications, and test coverage PRs.',
        enabled: true,
        items: [],
      },
      {
        id: 'experiments',
        title: 'Recent technical experiments',
        description: 'Small controlled prototypes testing retrieval, guardrails, and runtime safety.',
        enabled: true,
        items: [
          {
            id: 'exp-hybrid',
            title: 'Hybrid retrieval abstention checks',
            summary: 'Evaluating refusal precision when documentation lacks an answer to mixed code/prose queries.',
            tag: 'RAG Evaluation',
            status: 'In progress',
          },
          {
            id: 'exp-privacy-gate',
            title: 'Static-site PII CI gate',
            summary: 'Zero-dependency Node scanner auditing source, public/, and exported static bundles.',
            tag: 'Privacy Engineering',
            status: 'Active in this repo',
          },
        ],
      },
      {
        id: 'articles',
        title: 'Technical articles',
        description: 'Concise engineering notes on trade-offs, debugging, and architecture.',
        enabled: false,
        items: [],
      },
      {
        id: 'research',
        title: 'Research notes',
        description: 'Structured reading summaries and benchmark reproducibility checklists.',
        enabled: true,
        items: [
          {
            id: 'note-evals',
            title: 'Designing offline evals before prompt tuning',
            summary: 'Separating retrieval failures, verifier false-positives, and generation drift.',
            tag: 'AI Evaluation',
            status: 'Draft notes',
          },
        ],
      },
    ],
  },

  resumeSection: {
    summary:
      'Focused on bridging applied machine learning, grounded generative AI, and reliable full-stack engineering. Experienced in structuring typed APIs, hybrid retrieval concepts, verification gates, relational data models, and accessible web interfaces with security and privacy built in from the start.',
    coreCompetencies: [
      'Applied ML & anomaly detection',
      'RAG & evidence-verified LLM pipelines',
      'Tool calling & human-in-the-loop workflows',
      'REST API design & schema validation',
      'Full-stack TypeScript, React & Next.js',
      'Automated testing & CI privacy gates',
    ],
    selectedProjectSlugs: [
      'evidence-verified-repo-analyzer',
      'telemetry-anomaly-detection-platform',
      'approval-gated-job-matching-engine',
    ],
    educationTraining: {
      enabled: true,
      items: [
        {
          title: 'Computer Science & Applications (Anonymized)',
          context: 'Formal degree-level foundation in algorithms, DBMS, OS & software engineering',
          period: 'Optional · replaceable in config',
          notes: 'Institution name intentionally omitted for privacy.',
        },
        {
          title: 'Structured AI, Cloud & Full-Stack Labs',
          context: 'Applied training across generative AI workflows, RAG, security hygiene & backend APIs',
          period: 'Ongoing continuous learning',
        },
      ],
    },
    certifications: {
      enabled: false,
      items: [],
    },
    tools: [
      'Python',
      'TypeScript',
      'Java',
      'SQL',
      'FastAPI',
      'React / Next.js',
      'Node.js',
      'PostgreSQL',
      'MySQL',
      'Docker',
      'Git & GitHub Actions',
      'Playwright / Vitest',
    ],
    // Leave undefined until you upload a redacted, privacy-safe PDF into public/.
    downloadUrl: undefined,
    downloadLabel: 'Download Resume',
    unavailableNotice:
      'No personal PDF is bundled in this privacy-safe build. Use the printable technical profile view or attach a redacted PDF via data/portfolio.ts.',
  },

  contactSection: {
    headline: 'Have a problem worth engineering?',
    supporting:
      'I’m interested in AI, software engineering and product-development opportunities where reliable technology can create meaningful results.',
    subjects: [
      'AI / ML Engineering Role',
      'Software / Backend Engineering Role',
      'Full-Stack / Product Engineering Role',
      'Agentic AI / RAG System Collaboration',
      'Architecture Review or Technical Question',
    ],
    privacyNotice:
      'No personal email address is embedded in page source. Messages are validated locally, protected by a honeypot and timing guard, and never stored in browser analytics.',
    endpointEnvVar: 'NEXT_PUBLIC_CONTACT_ENDPOINT',
    unconfiguredMessage:
      'Live delivery is not yet connected. Set NEXT_PUBLIC_CONTACT_ENDPOINT to an HTTPS form backend (such as Formspree or your own API) in repository variables to enable submissions.',
  },

  legal: {
    privacySummary:
      'This portfolio is engineered for zero unnecessary personal-data exposure: no real name, photo, phone number, address, educational institution, location, or raw email address is published in source code or static output.',
    privacyPoints: [
      {
        title: 'No invasive tracking or cookies',
        body: 'Zero advertising scripts, third-party pixels, or cross-site trackers are loaded. The theme preference is stored solely in your own browser localStorage.',
      },
      {
        title: 'Contact form minimization',
        body: 'Only the fields you choose to enter are validated locally in the browser and sent when a secure HTTPS endpoint is explicitly configured during deployment.',
      },
      {
        title: 'Automated static-output privacy gate',
        body: 'Every CI build runs `npm run check:privacy` across source files, `public/`, and generated `out/` assets to block unapproved files, email addresses, or personal identifiers.',
      },
    ],
    accessibilitySummary:
      'Built to conform with WCAG 2.1/2.2 AA practices across desktop, tablet, and mobile viewports from 320px upward, with full keyboard operation and reduced-motion support.',
    accessibilityPoints: [
      {
        title: 'Keyboard & focus clarity',
        body: 'Includes a skip-to-content link, visible high-contrast focus outlines, scroll padding so sticky navigation never hides focused targets, and keyboard-operable tabs, menus, and diagrams.',
      },
      {
        title: 'Semantic structure & assistive tech',
        body: 'Uses native HTML landmarks, sequential heading levels, real labels bound to form inputs, and pre-mounted polite live regions for status updates.',
      },
      {
        title: 'Contrast & motion preferences',
        body: 'Both light and dark themes maintain AA text contrast (4.5:1+), and all subtle transitions honor `prefers-reduced-motion: reduce`.',
      },
    ],
  },
};
