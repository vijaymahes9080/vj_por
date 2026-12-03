export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  accent?: boolean;
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface ArchitectureSpec {
  nodes: ArchNode[];
  edges: ArchEdge[];
  note: string;
}

const BASE_W = 144;
const BASE_H = 58;

export const ARCHITECTURES: Record<string, ArchitectureSpec> = {
  'agrilink-ai': {
    nodes: [
      { id: 'field', label: 'Field nodes', sub: 'ESP32 + 15 sensors', x: 14, y: 34, accent: true },
      { id: 'server', label: 'Command server', sub: 'Node.js + health checks', x: 208, y: 34 },
      { id: 'ai', label: 'AI service', sub: 'LSTM + autoencoder', x: 402, y: 34 },
      { id: 'cloud', label: 'ThingsBoard', sub: 'IoT cloud sync', x: 402, y: 132 },
      { id: 'console', label: 'Web console', sub: 'live command hub', x: 208, y: 132 },
      { id: 'edge', label: 'Edge buffer', sub: 'local processing', x: 14, y: 132 },
    ],
    edges: [
      { from: 'field', to: 'server', label: 'telemetry' },
      { from: 'server', to: 'ai', label: 'stream' },
      { from: 'ai', to: 'cloud', label: 'flags' },
      { from: 'cloud', to: 'console', label: 'state' },
      { from: 'field', to: 'edge', label: 'raw', dashed: true },
      { from: 'edge', to: 'server', label: 'queued sync', dashed: true },
    ],
    note: 'Drawn from the ORBIT-X / Agri Link project documentation.',
  },
  'repovision-ai': {
    nodes: [
      { id: 'ui', label: 'React + Vite', sub: 'analysis workspace', x: 14, y: 34, accent: true },
      { id: 'api', label: 'FastAPI', sub: 'Zod-style contracts', x: 208, y: 34 },
      { id: 'scan', label: 'Repo snapshot', sub: 'static analyzer', x: 402, y: 34 },
      { id: 'llm', label: 'Multi-LLM', sub: '7 providers + Ollama', x: 402, y: 132 },
      { id: 'verify', label: 'Fact verifier', sub: 'evidence IDs', x: 208, y: 132 },
      { id: 'export', label: 'Export / publish', sub: 'PKCE · PNG · PDF', x: 14, y: 132 },
    ],
    edges: [
      { from: 'ui', to: 'api', label: 'request' },
      { from: 'api', to: 'scan', label: 'fetch' },
      { from: 'scan', to: 'llm', label: 'evidence' },
      { from: 'llm', to: 'verify', label: 'draft' },
      { from: 'verify', to: 'export', label: 'approved' },
      { from: 'verify', to: 'api', label: 'rewrite', dashed: true },
    ],
    note: 'Drawn from the RepoVision analyzer and verifier pipeline.',
  },
  'ai-job-hunter': {
    nodes: [
      { id: 'feeds', label: 'ATS feeds', sub: 'Remotive · Greenhouse · Lever', x: 14, y: 34, accent: true },
      { id: 'api', label: 'Express 5 API', sub: 'Zod · JWT · CSRF', x: 208, y: 34 },
      { id: 'score', label: 'Match scoring', sub: 'published weights', x: 402, y: 34 },
      { id: 'approval', label: 'Approval gate', sub: 'human decision', x: 402, y: 132 },
      { id: 'apps', label: 'Applications', sub: 'Prepared → Submitted', x: 208, y: 132 },
      { id: 'db', label: 'PostgreSQL', sub: 'pg-mem for demos', x: 14, y: 132 },
    ],
    edges: [
      { from: 'feeds', to: 'api', label: 'normalize' },
      { from: 'api', to: 'score', label: 'rank' },
      { from: 'score', to: 'approval', label: 'shortlist' },
      { from: 'approval', to: 'apps', label: 'approved' },
      { from: 'api', to: 'db', label: 'persist', dashed: true },
      { from: 'approval', to: 'api', label: 'audit', dashed: true },
    ],
    note: 'Drawn from the AI Job Hunter approval-gated application flow.',
  },
  'finshield-360': {
    nodes: [
      { id: 'user', label: 'Everyday user', sub: 'UPI · card · links', x: 14, y: 34, accent: true },
      { id: 'channels', label: 'Scam channels', sub: 'phishing + social engineering', x: 208, y: 34 },
      { id: 'threat', label: 'Threat model', sub: 'concept scope', x: 402, y: 34 },
      { id: 'playbook', label: 'Defense playbook', sub: 'response + prevention', x: 402, y: 132 },
      { id: 'checks', label: 'Safety checklists', sub: 'practical steps', x: 208, y: 132 },
      { id: 'loop', label: 'Awareness loop', sub: 'repeatable hygiene', x: 14, y: 132 },
    ],
    edges: [
      { from: 'user', to: 'channels', label: 'exposure' },
      { from: 'channels', to: 'threat', label: 'model' },
      { from: 'threat', to: 'playbook', label: 'mitigate' },
      { from: 'playbook', to: 'checks', label: 'apply' },
      { from: 'checks', to: 'loop', label: 'practice' },
      { from: 'loop', to: 'user', label: 'educate', dashed: true },
    ],
    note: 'Concept and threat-model scope only; no public repository.',
  },
  'foundryiq-rag': {
    nodes: [
      { id: 'query', label: 'User query', sub: 'scattered technical docs', x: 14, y: 34, accent: true },
      { id: 'router', label: 'Query router', sub: 'intent + scope', x: 208, y: 34 },
      { id: 'vector', label: 'Vector index', sub: 'semantic search', x: 402, y: 34 },
      { id: 'keyword', label: 'Keyword index', sub: 'exact terms', x: 402, y: 132 },
      { id: 'answer', label: 'Grounded answer', sub: 'Azure AI Foundry', x: 208, y: 230, w: 338 },
    ],
    edges: [
      { from: 'query', to: 'router', label: 'ask' },
      { from: 'router', to: 'vector', label: 'route' },
      { from: 'router', to: 'keyword', label: 'route', dashed: true },
      { from: 'vector', to: 'answer', label: 'context' },
      { from: 'keyword', to: 'answer', label: 'context' },
    ],
    note: 'Built during Azure AI Foundry coursework and lab tracks.',
  },
  solarconnect: {
    nodes: [
      { id: 'client', label: 'React client', sub: 'homeowner + installer', x: 14, y: 34, accent: true },
      { id: 'api', label: 'Express API', sub: 'Node.js REST', x: 208, y: 34 },
      { id: 'mongo', label: 'MongoDB', sub: 'persistent records', x: 402, y: 34 },
      { id: 'sizing', label: 'Sizing + ROI', sub: 'capacity estimator', x: 208, y: 132 },
      { id: 'roles', label: 'Role views', sub: 'consumer vs installer', x: 402, y: 132 },
    ],
    edges: [
      { from: 'client', to: 'api', label: 'REST' },
      { from: 'api', to: 'mongo', label: 'persist' },
      { from: 'api', to: 'sizing', label: 'estimate' },
      { from: 'sizing', to: 'mongo', label: 'save', dashed: true },
      { from: 'sizing', to: 'roles', label: 'workflow' },
    ],
    note: 'Drawn from the SolarConnect MERN project record.',
  },
};

export const ARCH_NODE_W = BASE_W;
export const ARCH_NODE_H = BASE_H;
