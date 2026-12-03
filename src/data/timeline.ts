export interface TimelineEntry {
  id: string;
  period: string;
  type: 'Education' | 'Internship' | 'Achievement' | 'Certification';
  title: string;
  organization: string;
  description: string;
  tags: string[];
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'edu-mca',
    period: 'Postgraduate · Ongoing',
    type: 'Education',
    title: 'Master of Computer Applications (MCA)',
    organization: 'Gandhigram Rural Institute',
    description:
      'Coursework and projects in distributed systems, applied machine learning, and full-stack software engineering.',
    tags: ['AI Systems', 'Distributed Computing', 'Software Engineering'],
  },
  {
    id: 'edu-bsc',
    period: 'Undergraduate · Completed',
    type: 'Education',
    title: 'B.Sc. Computer Science',
    organization: 'Gandhigram Rural Institute',
    description:
      'Core computer science foundation: data structures, algorithms, relational databases, and object-oriented programming.',
    tags: ['Algorithms', 'DBMS', 'Computer Science'],
  },
  {
    id: 'int-ai-tracks',
    period: '2025 – 2026',
    type: 'Internship',
    title: 'AI, Full-Stack & Cloud Virtual Internships (32 Tracks)',
    organization: 'AICTE · Edunet · Microsoft · Datheon · EdBytes',
    description:
      'Completed 32 structured internship tracks covering AI & ML, AI agents, Python full-stack, JavaScript web development, and cybersecurity.',
    tags: ['Agentic AI', 'Python Full-Stack', 'Azure AI', 'Cybersecurity'],
  },
  {
    id: 'ach-cognia',
    period: '2026',
    type: 'Achievement',
    title: 'Cognia 2026, IBM Datathon & Hackathons',
    organization: 'Innovation Exhibitions & Competitions',
    description:
      'Presented projects and competed at the Cognia 2026 Technology & Startup Innovation Exhibition, IBM Datathon 2026, Women’s Day Hackathon 2026, model making, and paper presentations.',
    tags: ['Cognia 2026', 'IBM Datathon', 'Hackathon', 'NSS Leadership'],
  },
  {
    id: 'cert-vault',
    period: '2024 – 2026',
    type: 'Certification',
    title: '140+ Technical & Cloud Certifications',
    organization: 'Microsoft Azure · IBM · GUVI · Skill Tracks',
    description:
      'Completed modules and assessments across Microsoft Azure AI Foundry, GitHub & Azure DevOps, Machine Learning with Python, Security, and Enterprise Design Thinking.',
    tags: ['Azure AI', 'DevOps', 'Machine Learning', '182 Total Credentials'],
  },
];
