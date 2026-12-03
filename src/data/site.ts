export const NAV_ITEMS = [
  { id: 'work', label: 'Work', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'capabilities', label: 'Capabilities', index: '03' },
  { id: 'trajectory', label: 'Trajectory', index: '04' },
  { id: 'github', label: 'GitHub', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
] as const;

export const NAV_IDS = ['hero', ...NAV_ITEMS.map((item) => item.id)];

export const HERO_STATS = [
  { value: '06', label: 'Selected systems' },
  { value: '182', label: 'Verified records' },
  { value: '32', label: 'Internship tracks' },
  { value: '208', label: 'Public repositories' },
] as const;

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Evidence over eloquence',
    body: 'Every generated claim should trace back to a sensor reading, a file, or an API response. If it cannot be traced, it does not ship.',
  },
  {
    index: '02',
    title: 'Own the whole surface',
    body: 'I work from the raw data source up through typed APIs, validation, deployment, and the interface people actually use.',
  },
  {
    index: '03',
    title: 'Design for trust',
    body: 'Auth, rate limits, audit trails, and human approval are product features, not cleanup tasks at the end.',
  },
] as const;

export const MARQUEE_ITEMS = [
  'Retrieval-Augmented Generation',
  'Agentic AI',
  'Model Context Protocol',
  'FastAPI',
  'React',
  'TypeScript',
  'PostgreSQL',
  'ESP32 telemetry',
  'Azure AI Foundry',
  'Python',
  'Docker',
  'Node.js',
] as const;

export const CORE_STACK = [
  'Python',
  'TypeScript',
  'React',
  'FastAPI',
  'Node.js',
  'PostgreSQL',
  'Docker',
  'Azure',
] as const;
