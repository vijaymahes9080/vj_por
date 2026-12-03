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
      'Advancing in distributed systems, applied artificial intelligence, software engineering, and full-stack architecture.',
    tags: ['AI Systems', 'Distributed Computing', 'Software Engineering'],
  },
  {
    id: 'edu-bsc',
    period: 'Undergraduate · Completed',
    type: 'Education',
    title: 'B.Sc. Computer Science',
    organization: 'Gandhigram Rural Institute',
    description:
      'Built core foundations in data structures, algorithms, database management systems, and object-oriented programming.',
    tags: ['Algorithms', 'DBMS', 'Computer Science'],
  },
  {
    id: 'int-ai-tracks',
    period: '2025 – 2026',
    type: 'Internship',
    title: 'AI, Full-Stack & Cloud Virtual Internships (32 Tracks)',
    organization: 'AICTE · Edunet · Microsoft · Datheon · EdBytes',
    description:
      'Completed hands-on tracks across AI & ML, Future AI Agents, Python with AI, Python Full-Stack, JavaScript Web Development, and Cybersecurity.',
    tags: ['Agentic AI', 'Python Full-Stack', 'Azure AI', 'Cybersecurity'],
  },
  {
    id: 'ach-cognia',
    period: '2026',
    type: 'Achievement',
    title: 'Cognia 2026, IBM Datathon & Hackathons',
    organization: 'Innovation Exhibitions & Competitions',
    description:
      'Participated in Cognia 2026 Technology & Startup Innovation Exhibition, IBM Datathon 2026, Women’s Day Hackathon 2026, Model Making, and Paper Presentation.',
    tags: ['Cognia 2026', 'IBM Datathon', 'Hackathon', 'NSS Leadership'],
  },
  {
    id: 'cert-vault',
    period: 'Verified Index',
    type: 'Certification',
    title: '140+ Technical & Cloud Certifications',
    organization: 'Microsoft Azure · IBM · GUVI · Skill Tracks',
    description:
      'Verified credentials spanning Microsoft Azure AI Foundry, GitHub & Azure DevOps workflows, Machine Learning with Python, Security, and Enterprise Design Thinking.',
    tags: ['Azure AI', 'DevOps', 'Machine Learning', '182 Total Credentials'],
  },
];
