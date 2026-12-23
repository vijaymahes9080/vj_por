export type CredentialCategory =
  | 'Internship & Virtual AI'
  | 'Cloud, AI & Foundry'
  | 'Data, ML & Analytics'
  | 'Full-Stack & Languages'
  | 'Security & DevOps'
  | 'Competitions & Events';

export interface CredentialRecord {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  sourceBucket: 'Internship' | 'Courses' | 'Competitions';
  fileType: string;
}

export const CREDENTIAL_TOTALS = {
  "total": 182,
  "internships": 32,
  "courses": 140,
  "competitions": 10
} as const;

export const CREDENTIAL_CATEGORIES: Array<'All' | CredentialCategory> = [
  'All',
  'Internship & Virtual AI',
  'Cloud, AI & Foundry',
  'Data, ML & Analytics',
  'Full-Stack & Languages',
  'Security & DevOps',
  'Competitions & Events',
];

/**
 * COMPLETE REDACTED INDEX — ALL 182 VERIFIED RECORDS
 *   - Internship/     (32 records)
 *   - online course/  (140 records)
 *   - Extra/          (10 records)
 *
 * PRIVACY INVARIANT:
 * Personal names, registration/offer-letter IDs, photos, and raw PDF files
 * are scrubbed and excluded from public/ and the deployed bundle.
 */
export const ALL_CREDENTIALS: CredentialRecord[] = [
  {
    "id": "int-001",
    "title": "AI & ML — Completion Certificate",
    "issuer": "EWB Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-002",
    "title": "AI + mary certificate",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-003",
    "title": "AI Internship AICTE Certificate",
    "issuer": "AICTE / Edunet",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-004",
    "title": "Cyber security - EdBytes-Offer-Letter",
    "issuer": "EdBytes",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-005",
    "title": "AI AUTOMATION & AGENT BUILDING",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-006",
    "title": "AI Startup & SaaS Launch Lab",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-007",
    "title": "AUTONOMOUS WHATSAPP CRM LEAD QUALIFICATION",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-008",
    "title": "Data Analytics & Power BI Internship Intern",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-009",
    "title": "FORWARD DEPLOYED ENGINEERING INTERNSHIP",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-010",
    "title": "MACHINE LEARNING & DATA SCIENCE INTERNSHIP",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-011",
    "title": "PYTHON + GENERATIVE AI & LANGCHAIN INTERNSHIP",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-012",
    "title": "PYTHON FOR DATA ENGINEERING & AUTOMATION INTERNSHIP",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-013",
    "title": "Vibe Coding Mastery & Capstone Project",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-014",
    "title": "python internship offer",
    "issuer": "Datheon",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-015",
    "title": "AI & ML EWB Certificate",
    "issuer": "EWB Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-016",
    "title": "Future AI agents — Offer Record",
    "issuer": "EWB Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-017",
    "title": "JavaScript web development Record",
    "issuer": "EWB Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-018",
    "title": "InAmigos",
    "issuer": "InAmigos",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-019",
    "title": "Python full stack june 2026 — Offer Record",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-020",
    "title": "Internship for python full stack",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-021",
    "title": "Python full stack june 2026 Record",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "JPEG"
  },
  {
    "id": "int-022",
    "title": "Python with AI intern 2026 Record",
    "issuer": "EWB Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-023",
    "title": "Python with AI intern 2026 — Completion Certificate",
    "issuer": "EWB Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-024",
    "title": "Screenshot 20250819 211051 Chrome",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "JPG"
  },
  {
    "id": "int-025",
    "title": "Artificial Intelligence Fundamentals",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-026",
    "title": "Artificial Intelligence Fundamentals",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PNG"
  },
  {
    "id": "int-027",
    "title": "Career Essentials",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-028",
    "title": "Career Management Essentials",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-029",
    "title": "Career Management Essentials",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PNG"
  },
  {
    "id": "int-030",
    "title": "Edunet-Artificial Intelligence",
    "issuer": "AICTE / Edunet",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-031",
    "title": "internship nov-dec",
    "issuer": "Structured Internship Track",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "int-032",
    "title": "july - august AI Internship AICTE Certificate",
    "issuer": "AICTE / Edunet",
    "category": "Internship & Virtual AI",
    "sourceBucket": "Internship",
    "fileType": "PDF"
  },
  {
    "id": "cou-033",
    "title": "AI NoviTech certificate",
    "issuer": "NoviTech",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-034",
    "title": "Analyze images",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-035",
    "title": "Analyze text with Azure Language in Foundry Tools",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-036",
    "title": "Analyze video",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-037",
    "title": "Azure Policy initiatives",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-038",
    "title": "Azure Virtual Desktop Architecture",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-039",
    "title": "Build agent-driven workflows using Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-040",
    "title": "Build knowledge-enhanced AI agents with Foundry IQ",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-041",
    "title": "Choose and deploy models from the model catalog in Microsoft Foundry portal",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-042",
    "title": "Classify images",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-043",
    "title": "Collaborate with pull requests in Azure Repos",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-044",
    "title": "Control and organize Azure resources with Azure Resource Manager",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-045",
    "title": "Coursera excel",
    "issuer": "Coursera",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-046",
    "title": "Create speech-enabled apps with Azure Speech in Microsoft Foundry Tools",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-047",
    "title": "Create, configure, and manage identities",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-048",
    "title": "Data analytics 30 days",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-049",
    "title": "Describe Microsoft Security Copilot",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-050",
    "title": "Describe application-based threats",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-051",
    "title": "Describe basic cybersecurity threats, attacks, and mitigations",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-052",
    "title": "Describe cloud computing",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-053",
    "title": "Describe cloud service types",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-054",
    "title": "Describe concepts of cryptography",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-055",
    "title": "Describe core infrastructure security services in Azure",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-056",
    "title": "Describe cost management in Azure",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-057",
    "title": "Describe device-based threats and security controls",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-058",
    "title": "Describe features and tools for managing and deploying Azure resources",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-059",
    "title": "Describe features and tools in Azure for governance and compliance",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-060",
    "title": "Describe identity concepts",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-061",
    "title": "Describe monitoring tools in Azure",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-062",
    "title": "Describe security and compliance concepts",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-063",
    "title": "Describe security capabilities of Microsoft Sentinel",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-064",
    "title": "Describe the authentication capabilities of Microsoft Entra ID",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-065",
    "title": "Describe the benefits of using cloud services",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-066",
    "title": "Describe the core architectural components of Azure",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-067",
    "title": "Describe the function and identity types of Microsoft Entra ID",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-068",
    "title": "Describe the security management capabilities in Azure",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-069",
    "title": "Describe threat protection with Microsoft Defender XDR",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-070",
    "title": "Design and implement branch strategies and workflows",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-071",
    "title": "Design for user identities and profiles",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-072",
    "title": "Design the Azure Virtual Desktop architecture",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-073",
    "title": "Design Thinking for Beginners",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-074",
    "title": "Detect objects in images",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-075",
    "title": "Detect, analyze, and recognize faces",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-076",
    "title": "Develop AI agents with Microsoft Foundry and Visual Code",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-077",
    "title": "Develop a RAG-based solution with your own data using Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-078",
    "title": "Develop a speech agent with the Azure Speech MCP server",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-079",
    "title": "Develop a speech-capable generative AI application",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-080",
    "title": "Develop a text analysis agent with the Azure Language MCP server",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-081",
    "title": "Develop a vision-enabled generative AI application",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-082",
    "title": "Develop an AI agent with Microsoft Agent Framework",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-083",
    "title": "Develop an AI app with the Microsoft Foundry SDK",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-084",
    "title": "Develop an Azure Speech Voice Live Agent in Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-085",
    "title": "Discover Azure AI Agents with A2A",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-086",
    "title": "Embedded system",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PNG"
  },
  {
    "id": "cou-087",
    "title": "Evaluate generative AI performance in Microsoft Foundry portal",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-088",
    "title": "Explore AI basics",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-089",
    "title": "Explore Generative AI",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-090",
    "title": "Explore Git hooks",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-091",
    "title": "Explore Windows Editions",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-092",
    "title": "Explore the Enterprise Desktop",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-093",
    "title": "Fine-tune a language model with Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-094",
    "title": "Full stack NoviTech certificate",
    "issuer": "NoviTech",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-095",
    "title": "Generate images with AI",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-096",
    "title": "Get started with prompt flow to develop language model apps in the Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-097",
    "title": "HCL GUVI Certification",
    "issuer": "HCL GUVI",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PNG"
  },
  {
    "id": "cou-098",
    "title": "IBM Apache Pig",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-099",
    "title": "IBM Big Data",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-100",
    "title": "IBM Communicating with impact",
    "issuer": "IBM",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-101",
    "title": "IBM Introduction to Open Source",
    "issuer": "IBM",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-102",
    "title": "IBM Machine Learning",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-103",
    "title": "IBM NoSQL and DBaaS",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-104",
    "title": "IBM Node-RED basics to bots",
    "issuer": "IBM",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-105",
    "title": "IBM Statistics",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-106",
    "title": "IBM Text Analytics",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-107",
    "title": "IBM cloud",
    "issuer": "IBM",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-108",
    "title": "IBM Data Analytics",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-109",
    "title": "IBM data science",
    "issuer": "IBM",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-110",
    "title": "IBM python course",
    "issuer": "IBM",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-111",
    "title": "IBM sql course",
    "issuer": "IBM",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-112",
    "title": "Identify technical debt",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-113",
    "title": "Implement a responsible generative AI solution in Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-114",
    "title": "Infosys Generative AI for Program Managers",
    "issuer": "Infosys Springboard",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-115",
    "title": "Infosys Introduction of AI",
    "issuer": "Infosys Springboard",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-116",
    "title": "Integrate MCP Tools with Azure AI Agents",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-117",
    "title": "Integrate custom tools into your agent",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-118",
    "title": "Integrate your agent with Microsoft 365",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-119",
    "title": "Introduction to AI speech concepts",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-120",
    "title": "Introduction to DevOps",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-121",
    "title": "Introduction to computer vision concepts",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-122",
    "title": "Introduction to machine learning concepts",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-123",
    "title": "Introduction to natural language processing concepts",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-124",
    "title": "Introduction to Cloud Computing",
    "issuer": "Technical Learning Track",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-125",
    "title": "Introduction to Cyber Security",
    "issuer": "Technical Learning Track",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-126",
    "title": "Introduction to Cybercrime",
    "issuer": "Technical Learning Track",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-127",
    "title": "Introduction to IoT",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-128",
    "title": "Introduction to SQL",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-129",
    "title": "Java Programming for Beginners",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-130",
    "title": "Machine Learning Using Python",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-131",
    "title": "Machine Learning Using Python",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-132",
    "title": "Manage Microsoft Entra identities",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-133",
    "title": "Manage and configure repositories",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-134",
    "title": "Mern full stack certificate",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-135",
    "title": "Mysql certificate",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-136",
    "title": "Optimize generative AI model performance with Microsoft Foundry",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-137",
    "title": "Orchestrate a multi-agent solution using the Microsoft Agent Framework",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-138",
    "title": "Plan Agile with GitHub Projects and Azure Boards",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-139",
    "title": "Plan and prepare to develop AI solutions on Azure",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-140",
    "title": "Plan to foster inner source",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-141",
    "title": "Python for Beginners",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-142",
    "title": "Machine Learning Using Python",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-143",
    "title": "React certificate",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-144",
    "title": "Read text in images",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-145",
    "title": "Resume Ats NoviTech",
    "issuer": "NoviTech",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-146",
    "title": "Secure your Azure resources with Azure role-based access control (Azure RBAC)",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-147",
    "title": "Select, deploy, and evaluate models from the catalog in Microsoft Foundry portal",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-148",
    "title": "UI UX certificate 30 days NoviTech",
    "issuer": "NoviTech",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-149",
    "title": "Udemy Html and css",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-150",
    "title": "Udemy JavaScript certificate",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-151",
    "title": "Udemy c++ and java certificate",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-152",
    "title": "Udemy canva pro level",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-153",
    "title": "Udemy figma",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-154",
    "title": "Udemy js and php",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-155",
    "title": "Udemy python and html",
    "issuer": "Udemy",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-156",
    "title": "Understand Microsoft Entra ID",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Security & DevOps",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-157",
    "title": "Uniq technol java certificate",
    "issuer": "Uniq Technologies",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-158",
    "title": "Explore prebuilt Microsoft 365 Copilot agents",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-159",
    "title": "Get started with agents",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-160",
    "title": "Microsoft 365 Copilot Chat",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-161",
    "title": "Work smarter with AI",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-162",
    "title": "Work smarter with Microsoft 365 Copilot Chat",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-163",
    "title": "ai microsoft Copilot using ai",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-164",
    "title": "effective prompts to achieve optimal results",
    "issuer": "Microsoft Learn / Foundry",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-165",
    "title": "Machine Learning Using Python",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-166",
    "title": "Java Oops Course",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-167",
    "title": "Enterprise Design Thinking Practitioner",
    "issuer": "Technical Learning Track",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-168",
    "title": "excel 10 skill",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-169",
    "title": "excel 50 formulas course",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-170",
    "title": "excel top",
    "issuer": "Technical Learning Track",
    "category": "Data, ML & Analytics",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-171",
    "title": "infosys Generative AI Foundations IT Integration with Generative AI",
    "issuer": "Infosys Springboard",
    "category": "Cloud, AI & Foundry",
    "sourceBucket": "Courses",
    "fileType": "PDF"
  },
  {
    "id": "cou-172",
    "title": "participation certificate HCL GUVI Certification",
    "issuer": "HCL GUVI",
    "category": "Full-Stack & Languages",
    "sourceBucket": "Courses",
    "fileType": "PNG"
  },
  {
    "id": "com-173",
    "title": "Cognia 2026",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "JPG"
  },
  {
    "id": "com-174",
    "title": "Exhibition Certificate - Technology and startup Innovation",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-175",
    "title": "IBM Datathon 2026 Participation Certificate",
    "issuer": "IBM",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-176",
    "title": "National 2m",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-177",
    "title": "National science day Certificate",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-178",
    "title": "Nss camp 2 5 mark",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-179",
    "title": "hackathon 2026 Women day",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-180",
    "title": "model making competition",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-181",
    "title": "paper presentation competition",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  },
  {
    "id": "com-182",
    "title": "Instrumentation Lab Certificate",
    "issuer": "Competition / Forum",
    "category": "Competitions & Events",
    "sourceBucket": "Competitions",
    "fileType": "PDF"
  }
];
