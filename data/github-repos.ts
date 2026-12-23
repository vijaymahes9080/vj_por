export type RepoDomain =
  | 'AI & Intelligent Systems'
  | 'Internship Tracks'
  | 'IoT & Edge'
  | 'Data & Analytics'
  | 'Full-Stack & Web'
  | 'Other Engineering';

export interface GitHubRepoRecord {
  name: string;
  displayName: string;
  description: string;
  language: string;
  url: string;
  homepage?: string;
  updatedAt: string;
  domain: RepoDomain;
}

export const GITHUB_PROFILE_URL = 'https://github.com/vijaymahes9080';
export const GITHUB_REPO_COUNT = 206;

export const REPO_DOMAINS: Array<'All' | RepoDomain> = [
  'All',
  'AI & Intelligent Systems',
  'Internship Tracks',
  'IoT & Edge',
  'Data & Analytics',
  'Full-Stack & Web',
  'Other Engineering',
];

/**
 * Synced directly from the public GitHub REST API (206 non-fork repositories).
 * Private/local-only scratch repos excluded. Zero fabricated metrics or stars.
 */
export const GITHUB_REPOS: GitHubRepoRecord[] = [
  {
    "name": "vj_por",
    "displayName": "vj por",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/vj_por",
    "updatedAt": "2026-12-23",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "antigravity_skills",
    "displayName": "antigravity skills",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/antigravity_skills",
    "updatedAt": "2026-12-23",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "gri_android_stdio_structure",
    "displayName": "gri android stdio structure",
    "description": "gri app",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/gri_android_stdio_structure",
    "updatedAt": "2026-12-10",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Hackathon",
    "displayName": "AI Hackathon",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AI-Hackathon",
    "updatedAt": "2026-12-02",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply",
    "displayName": "AI Job Hunter Intelligent Job Matching Auto Apply",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply",
    "updatedAt": "2026-11-12",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher",
    "displayName": "RepoVision AI GitHub Repository to LinkedIn Auto Publisher",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher",
    "updatedAt": "2026-11-12",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "LAB3",
    "displayName": "LAB3",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/LAB3",
    "updatedAt": "2026-11-09",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "IOT_application",
    "displayName": "IOT application",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/IOT_application",
    "updatedAt": "2026-10-30",
    "domain": "IoT & Edge"
  },
  {
    "name": "Datheon_Forward_Deployed_Engineering_Internship",
    "displayName": "Datheon Forward Deployed Engineering Internship",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_Forward_Deployed_Engineering_Internship",
    "updatedAt": "2026-10-25",
    "domain": "Internship Tracks"
  },
  {
    "name": "Datheon_AI_Startup_-_SaaS_Launch_Lab",
    "displayName": "Datheon AI Startup SaaS Launch Lab",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Datheon_AI_Startup_-_SaaS_Launch_Lab",
    "updatedAt": "2026-10-25",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Datheon_Data_Analytics_-_Power_BI_Internship",
    "displayName": "Datheon Data Analytics Power BI Internship",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_Data_Analytics_-_Power_BI_Internship",
    "updatedAt": "2026-10-25",
    "domain": "Internship Tracks"
  },
  {
    "name": "Datheon_Vibe_Coding_Mastery_-_Capstone_Project",
    "displayName": "Datheon Vibe Coding Mastery Capstone Project",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Datheon_Vibe_Coding_Mastery_-_Capstone_Project",
    "updatedAt": "2026-10-24",
    "domain": "Internship Tracks"
  },
  {
    "name": "Datheon_Autonomous_WhatsApp_CRM_Lead_Qualification_Bot",
    "displayName": "Datheon Autonomous WhatsApp CRM Lead Qualification Bot",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_Autonomous_WhatsApp_CRM_Lead_Qualification_Bot",
    "updatedAt": "2026-10-24",
    "domain": "Internship Tracks"
  },
  {
    "name": "Datheon_AI_Automation_-_Agent_Building",
    "displayName": "Datheon AI Automation Agent Building",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_AI_Automation_-_Agent_Building",
    "updatedAt": "2026-10-23",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Datheon_Machine_Learning_-_Data_Science_Internship",
    "displayName": "Datheon Machine Learning Data Science Internship",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_Machine_Learning_-_Data_Science_Internship",
    "updatedAt": "2026-10-22",
    "domain": "Internship Tracks"
  },
  {
    "name": "Datheon_Python_for_Data_Engineering_-_Automation_Internship",
    "displayName": "Datheon Python for Data Engineering Automation Internship",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_Python_for_Data_Engineering_-_Automation_Internship",
    "updatedAt": "2026-10-21",
    "domain": "Internship Tracks"
  },
  {
    "name": "Datheon_Python_-_Generative_AI_-_LangChain_Internship",
    "displayName": "Datheon Python Generative AI LangChain Internship",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Datheon_Python_-_Generative_AI_-_LangChain_Internship",
    "homepage": "https://vijaymahes9080.github.io/Datheon_Python_-_Generative_AI_-_LangChain_Internship/",
    "updatedAt": "2026-10-21",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Datheon_Python_Programming_Internship",
    "displayName": "Datheon Python Programming Internship",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Datheon_Python_Programming_Internship",
    "updatedAt": "2026-10-21",
    "domain": "Internship Tracks"
  },
  {
    "name": "Data-Detective-application-using-R",
    "displayName": "Data Detective application using R",
    "description": "",
    "language": "R",
    "url": "https://github.com/vijaymahes9080/Data-Detective-application-using-R",
    "updatedAt": "2026-10-21",
    "domain": "Data & Analytics"
  },
  {
    "name": "IBM_datathon_project",
    "displayName": "IBM datathon project",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/IBM_datathon_project",
    "updatedAt": "2026-10-18",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "javascript-web-development-internship-mini-project",
    "displayName": "javascript web development internship mini project",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/javascript-web-development-internship-mini-project",
    "updatedAt": "2026-10-13",
    "domain": "Internship Tracks"
  },
  {
    "name": "python-with-ai-internship-mini-project",
    "displayName": "python with ai internship mini project",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/python-with-ai-internship-mini-project",
    "updatedAt": "2026-10-13",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "future-AI-agents-internship-mini-project",
    "displayName": "future AI agents internship mini project",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/future-AI-agents-internship-mini-project",
    "updatedAt": "2026-10-12",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-ML-internship-task-3",
    "displayName": "AI ML internship task 3",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/AI-ML-internship-task-3",
    "updatedAt": "2026-10-03",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Image-Text-Customizer",
    "displayName": "Image Text Customizer",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Image-Text-Customizer",
    "updatedAt": "2026-10-02",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "careersphere-AI",
    "displayName": "careersphere AI",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/careersphere-AI",
    "updatedAt": "2026-10-01",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "GRI_st",
    "displayName": "GRI st",
    "description": "gandhigram mobile app",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/GRI_st",
    "updatedAt": "2026-09-14",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "CivicLens-AI",
    "displayName": "CivicLens AI",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/CivicLens-AI",
    "updatedAt": "2026-09-14",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AgentOps-Observatory",
    "displayName": "AgentOps Observatory",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AgentOps-Observatory",
    "updatedAt": "2026-09-14",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AgroShield-Mesh",
    "displayName": "AgroShield Mesh",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AgroShield-Mesh",
    "updatedAt": "2026-09-13",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "FloodTwin-Responder",
    "displayName": "FloodTwin Responder",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/FloodTwin-Responder",
    "updatedAt": "2026-09-12",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "GreenAgent-OS",
    "displayName": "GreenAgent OS",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/GreenAgent-OS",
    "updatedAt": "2026-09-11",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "MCP-Sentinel-Mesh",
    "displayName": "MCP Sentinel Mesh",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/MCP-Sentinel-Mesh",
    "updatedAt": "2026-09-10",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "CivicResolve-Guardian",
    "displayName": "CivicResolve Guardian",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/CivicResolve-Guardian",
    "updatedAt": "2026-09-09",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "LocalCompute-Commons",
    "displayName": "LocalCompute Commons",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/LocalCompute-Commons",
    "updatedAt": "2026-09-09",
    "domain": "Other Engineering"
  },
  {
    "name": "EdgeShield-Mesh",
    "displayName": "EdgeShield Mesh",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/EdgeShield-Mesh",
    "updatedAt": "2026-09-06",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "CivicProof-AI",
    "displayName": "CivicProof AI",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/CivicProof-AI",
    "updatedAt": "2026-09-05",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "HUMAN-CURIOSITY-ENGINE",
    "displayName": "HUMAN CURIOSITY ENGINE",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/HUMAN-CURIOSITY-ENGINE",
    "updatedAt": "2026-09-04",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Cloud-Misconfiguration-AI",
    "displayName": "Cloud Misconfiguration AI",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Cloud-Misconfiguration-AI",
    "updatedAt": "2026-08-26",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Deepfake-Identity-Firewall",
    "displayName": "Deepfake Identity Firewall",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Deepfake-Identity-Firewall",
    "updatedAt": "2026-08-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Meeting-Intelligence",
    "displayName": "AI Meeting Intelligence",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/AI-Meeting-Intelligence",
    "updatedAt": "2026-08-24",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Open-Health-Intelligence",
    "displayName": "Open Health Intelligence",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Open-Health-Intelligence",
    "updatedAt": "2026-08-24",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Research-Copilot-AI-Research-Intelligence-Platform",
    "displayName": "Research Copilot AI Research Intelligence Platform",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Research-Copilot-AI-Research-Intelligence-Platform",
    "updatedAt": "2026-08-23",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "GreenScore",
    "displayName": "GreenScore",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/GreenScore",
    "updatedAt": "2026-08-23",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Local_Business_Ai",
    "displayName": "Local Business Ai",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Local_Business_Ai",
    "updatedAt": "2026-08-20",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Software-Genome",
    "displayName": "Software Genome",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Software-Genome",
    "updatedAt": "2026-08-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Memory-Graph",
    "displayName": "Memory Graph",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Memory-Graph",
    "updatedAt": "2026-08-18",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Innovation-Exchange",
    "displayName": "Innovation Exchange",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Innovation-Exchange",
    "updatedAt": "2026-08-18",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Reality-Search-Engine",
    "displayName": "Reality Search Engine",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Reality-Search-Engine",
    "updatedAt": "2026-08-17",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "GRI",
    "displayName": "GRI",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/GRI",
    "updatedAt": "2026-08-17",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Digital-University-OS",
    "displayName": "Digital University OS",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Digital-University-OS",
    "updatedAt": "2026-08-16",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Disaster-Command-Center",
    "displayName": "AI Disaster Command Center",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/AI-Disaster-Command-Center",
    "updatedAt": "2026-08-15",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Career-Simulator",
    "displayName": "Career Simulator",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Career-Simulator",
    "updatedAt": "2026-08-14",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "FarmBrain-Network",
    "displayName": "FarmBrain Network",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/FarmBrain-Network",
    "updatedAt": "2026-08-14",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Startup-OS",
    "displayName": "Startup OS",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Startup-OS",
    "updatedAt": "2026-08-13",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "CODE-DOCTOR",
    "displayName": "CODE DOCTOR",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/CODE-DOCTOR",
    "updatedAt": "2026-08-12",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "TrustChain",
    "displayName": "TrustChain",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/TrustChain",
    "updatedAt": "2026-08-12",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "SkillProof-AI-Skill-Verification-Platform",
    "displayName": "SkillProof AI Skill Verification Platform",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/SkillProof-AI-Skill-Verification-Platform",
    "updatedAt": "2026-08-11",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "CityPulse-AI-Powered-Urban-Digital-Twin",
    "displayName": "CityPulse AI Powered Urban Digital Twin",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/CityPulse-AI-Powered-Urban-Digital-Twin",
    "updatedAt": "2026-08-11",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "gri_application_flutter",
    "displayName": "gri application flutter",
    "description": "",
    "language": "Dart",
    "url": "https://github.com/vijaymahes9080/gri_application_flutter",
    "updatedAt": "2026-08-07",
    "domain": "Other Engineering"
  },
  {
    "name": "Shadow-AI-Personal-Digital-Twin-",
    "displayName": "Shadow AI Personal Digital Twin",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Shadow-AI-Personal-Digital-Twin-",
    "updatedAt": "2026-08-07",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Future-Market-Predictor-Platform",
    "displayName": "Future Market Predictor Platform",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Future-Market-Predictor-Platform",
    "updatedAt": "2026-08-07",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "ShokeMarket-Wallet-Currency-Transfer-Prediction-Investment-Ecosystem",
    "displayName": "ShokeMarket Wallet Currency Transfer Prediction Investment Ecosystem",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/ShokeMarket-Wallet-Currency-Transfer-Prediction-Investment-Ecosystem",
    "updatedAt": "2026-08-03",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Alagappa_NME_flutter",
    "displayName": "Alagappa NME flutter",
    "description": "",
    "language": "Dart",
    "url": "https://github.com/vijaymahes9080/Alagappa_NME_flutter",
    "updatedAt": "2026-08-03",
    "domain": "Other Engineering"
  },
  {
    "name": "Alagappa_NME",
    "displayName": "Alagappa NME",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Alagappa_NME",
    "updatedAt": "2026-08-02",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "gri_app_android_studio",
    "displayName": "gri app android studio",
    "description": "",
    "language": "Kotlin",
    "url": "https://github.com/vijaymahes9080/gri_app_android_studio",
    "updatedAt": "2026-07-31",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Based-EMI-Prediction",
    "displayName": "AI Based EMI Prediction",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/AI-Based-EMI-Prediction",
    "updatedAt": "2026-07-30",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "mw-intership-python-full-stack",
    "displayName": "mw intership python full stack",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/mw-intership-python-full-stack",
    "updatedAt": "2026-07-28",
    "domain": "Internship Tracks"
  },
  {
    "name": "rw-intership-python-full-stack",
    "displayName": "rw intership python full stack",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/rw-intership-python-full-stack",
    "updatedAt": "2026-07-28",
    "domain": "Internship Tracks"
  },
  {
    "name": "vj-intership-python-full-stack",
    "displayName": "vj intership python full stack",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/vj-intership-python-full-stack",
    "updatedAt": "2026-07-28",
    "domain": "Internship Tracks"
  },
  {
    "name": "transformer-model-FER",
    "displayName": "transformer model FER",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/transformer-model-FER",
    "updatedAt": "2026-07-28",
    "domain": "Other Engineering"
  },
  {
    "name": "DL_efficientnet_mobilenet_imagenet_yolo",
    "displayName": "DL efficientnet mobilenet imagenet yolo",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/DL_efficientnet_mobilenet_imagenet_yolo",
    "updatedAt": "2026-07-27",
    "domain": "Other Engineering"
  },
  {
    "name": "World-API",
    "displayName": "World API",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/World-API",
    "updatedAt": "2026-07-25",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Universal-Interface-Layer",
    "displayName": "Universal Interface Layer",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Universal-Interface-Layer",
    "updatedAt": "2026-07-25",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Universal-Application-Genome",
    "displayName": "Universal Application Genome",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Universal-Application-Genome",
    "updatedAt": "2026-07-24",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Universal-Agent-Arena",
    "displayName": "Universal Agent Arena",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Universal-Agent-Arena",
    "updatedAt": "2026-07-23",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Reverse-Software-Search",
    "displayName": "Reverse Software Search",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Reverse-Software-Search",
    "updatedAt": "2026-07-23",
    "domain": "Other Engineering"
  },
  {
    "name": "Real-World-Simulator-OS",
    "displayName": "Real World Simulator OS",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Real-World-Simulator-OS",
    "updatedAt": "2026-07-22",
    "domain": "Other Engineering"
  },
  {
    "name": "Personal-Digital-Time-Machine",
    "displayName": "Personal Digital Time Machine",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Personal-Digital-Time-Machine",
    "updatedAt": "2026-07-21",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Open-Simulation-Internet",
    "displayName": "Open Simulation Internet",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Open-Simulation-Internet",
    "updatedAt": "2026-07-21",
    "domain": "Other Engineering"
  },
  {
    "name": "Living-Software-Self-Evolving-App-Platform-",
    "displayName": "Living Software Self Evolving App Platform",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Living-Software-Self-Evolving-App-Platform-",
    "updatedAt": "2026-07-20",
    "domain": "Other Engineering"
  },
  {
    "name": "mark-calculator-advanced-",
    "displayName": "mark calculator advanced",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/mark-calculator-advanced-",
    "updatedAt": "2026-07-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Internet-Memory-Layer",
    "displayName": "Internet Memory Layer",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Internet-Memory-Layer",
    "updatedAt": "2026-07-19",
    "domain": "Other Engineering"
  },
  {
    "name": "Human-Skill-Digital-Twin",
    "displayName": "Human Skill Digital Twin",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Human-Skill-Digital-Twin",
    "updatedAt": "2026-07-19",
    "domain": "IoT & Edge"
  },
  {
    "name": "Build-Open-Knowledge-Compiler",
    "displayName": "Build Open Knowledge Compiler",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Build-Open-Knowledge-Compiler",
    "updatedAt": "2026-07-18",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Operating-System-for-Ideas",
    "displayName": "AI Operating System for Ideas",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AI-Operating-System-for-Ideas",
    "updatedAt": "2026-07-18",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "mark-calculator",
    "displayName": "mark calculator",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/mark-calculator",
    "updatedAt": "2026-07-18",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Humanizer-Human-Content-Analyzer",
    "displayName": "AI Humanizer Human Content Analyzer",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/AI-Humanizer-Human-Content-Analyzer",
    "updatedAt": "2026-07-17",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-Memory-City-Build",
    "displayName": "AI Memory City Build",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/AI-Memory-City-Build",
    "updatedAt": "2026-07-16",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-Civilization-Builder",
    "displayName": "AI Civilization Builder",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AI-Civilization-Builder",
    "updatedAt": "2026-07-16",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Universal-Cross-Platform-Agentic-AI-Ecosystem-AI-Operating-System-Agent-Marketplace",
    "displayName": "Universal Cross Platform Agentic AI Ecosystem AI Operating System Agent Marketplace",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Universal-Cross-Platform-Agentic-AI-Ecosystem-AI-Operating-System-Agent-Marketplace",
    "updatedAt": "2026-07-15",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Token-Optimization",
    "displayName": "Token Optimization",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Token-Optimization",
    "updatedAt": "2026-07-15",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "SLM-Smart-Lifecycle-Management-Platform-using-RAG-MCP-Agentic-AI",
    "displayName": "SLM Smart Lifecycle Management Platform using RAG MCP Agentic AI",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/SLM-Smart-Lifecycle-Management-Platform-using-RAG-MCP-Agentic-AI",
    "updatedAt": "2026-07-14",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "SPM-Smart-Process-Management-Platform-using-RAG-MCP-Agentic-AI-Ecosystem",
    "displayName": "SPM Smart Process Management Platform using RAG MCP Agentic AI Ecosystem",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/SPM-Smart-Process-Management-Platform-using-RAG-MCP-Agentic-AI-Ecosystem",
    "updatedAt": "2026-07-14",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Prompt-Injection-Resistant",
    "displayName": "Prompt Injection Resistant",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Prompt-Injection-Resistant",
    "updatedAt": "2026-07-13",
    "domain": "Other Engineering"
  },
  {
    "name": "Leave-Management-System-Project-PHP",
    "displayName": "Leave Management System Project PHP",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Leave-Management-System-Project-PHP",
    "updatedAt": "2026-07-12",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "NLP-SQL-Autonomous-Database-Operations-Platform",
    "displayName": "NLP SQL Autonomous Database Operations Platform",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/NLP-SQL-Autonomous-Database-Operations-Platform",
    "updatedAt": "2026-07-12",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Local-Business-AI-Automation-Platform",
    "displayName": "Local Business AI Automation Platform",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Local-Business-AI-Automation-Platform",
    "updatedAt": "2026-07-12",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "LLM-Working-Simulator-Platform",
    "displayName": "LLM Working Simulator Platform",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/LLM-Working-Simulator-Platform",
    "updatedAt": "2026-07-11",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "LiveShop-AI-Interactive-Live-Commerce-Platform",
    "displayName": "LiveShop AI Interactive Live Commerce Platform",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/LiveShop-AI-Interactive-Live-Commerce-Platform",
    "updatedAt": "2026-07-11",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "College-Skill-Marketplace",
    "displayName": "College Skill Marketplace",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/College-Skill-Marketplace",
    "updatedAt": "2026-07-10",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Business-Platform-AI",
    "displayName": "Business Platform AI",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Business-Platform-AI",
    "updatedAt": "2026-07-10",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Augmented-Reality-Navigation-Platform-for-the-Visually-Impaired",
    "displayName": "Augmented Reality Navigation Platform for the Visually Impaired",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Augmented-Reality-Navigation-Platform-for-the-Visually-Impaired",
    "updatedAt": "2026-07-09",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "AI-Powered-Mental-Health-Companion",
    "displayName": "AI Powered Mental Health Companion",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/AI-Powered-Mental-Health-Companion",
    "updatedAt": "2026-07-09",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-Testing-and-Security",
    "displayName": "AI Testing and Security",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/AI-Testing-and-Security",
    "updatedAt": "2026-07-08",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-Local-Language-Assistant",
    "displayName": "AI Local Language Assistant",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AI-Local-Language-Assistant",
    "updatedAt": "2026-07-08",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-CyberShield",
    "displayName": "AI CyberShield",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/AI-CyberShield",
    "updatedAt": "2026-07-07",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-Crop-Disease-Detection-using-DL-AI",
    "displayName": "AI Crop Disease Detection using DL AI",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/AI-Crop-Disease-Detection-using-DL-AI",
    "updatedAt": "2026-07-07",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "AI-AutoFill-Platform-using-User-Vector-Data",
    "displayName": "AI AutoFill Platform using User Vector Data",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/AI-AutoFill-Platform-using-User-Vector-Data",
    "updatedAt": "2026-07-06",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Agentic-AI-Skill-Builder-Platform",
    "displayName": "Agentic AI Skill Builder Platform",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Agentic-AI-Skill-Builder-Platform",
    "updatedAt": "2026-07-06",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Visitor-Management-System-PHP",
    "displayName": "Visitor Management System PHP",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Visitor-Management-System-PHP",
    "updatedAt": "2026-07-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Travel-Management-System-php",
    "displayName": "Travel Management System php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Travel-Management-System-php",
    "updatedAt": "2026-07-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Tours-and-travels-in-php",
    "displayName": "Tours and travels in php",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/Tours-and-travels-in-php",
    "updatedAt": "2026-07-04",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "timetable-php",
    "displayName": "timetable php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/timetable-php",
    "updatedAt": "2026-07-04",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Project-Taaza-php",
    "displayName": "Project Taaza php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Project-Taaza-php",
    "updatedAt": "2026-07-03",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Project-Allocation-System-php",
    "displayName": "Project Allocation System php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Project-Allocation-System-php",
    "updatedAt": "2026-07-03",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Doctor-Appointment-System-php",
    "displayName": "Doctor Appointment System php",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/Doctor-Appointment-System-php",
    "updatedAt": "2026-07-02",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "On-Road-Vehicle-Breakdown-Assistance-Finder-Web-System-php",
    "displayName": "On Road Vehicle Breakdown Assistance Finder Web System php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/On-Road-Vehicle-Breakdown-Assistance-Finder-Web-System-php",
    "updatedAt": "2026-07-01",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "online-shop-php",
    "displayName": "online shop php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/online-shop-php",
    "updatedAt": "2026-06-30",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Online-voting-system-project-php",
    "displayName": "Online voting system project php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Online-voting-system-project-php",
    "updatedAt": "2026-06-30",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "online-notes-sharing-php",
    "displayName": "online notes sharing php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/online-notes-sharing-php",
    "updatedAt": "2026-06-29",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "online-matrimonial-project-php",
    "displayName": "online matrimonial project php",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/online-matrimonial-project-php",
    "updatedAt": "2026-06-29",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "online-examination-systen-php",
    "displayName": "online examination systen php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/online-examination-systen-php",
    "updatedAt": "2026-06-28",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "online-attendance-system-php",
    "displayName": "online attendance system php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/online-attendance-system-php",
    "updatedAt": "2026-06-28",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Online-Admission-System-php",
    "displayName": "Online Admission System php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Online-Admission-System-php",
    "updatedAt": "2026-06-27",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "online_chat_website_php",
    "displayName": "online chat website php",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/online_chat_website_php",
    "updatedAt": "2026-06-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Musical-World_php",
    "displayName": "Musical World php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Musical-World_php",
    "updatedAt": "2026-06-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Life-Insurance-Management-System",
    "displayName": "Life Insurance Management System",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Life-Insurance-Management-System",
    "updatedAt": "2026-06-25",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "fake-detector-on-news-and-website_entension",
    "displayName": "fake detector on news and website entension",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/fake-detector-on-news-and-website_entension",
    "updatedAt": "2026-06-25",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "website-blocker-for-study_extension",
    "displayName": "website blocker for study extension",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/website-blocker-for-study_extension",
    "updatedAt": "2026-06-25",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "LaraEventTickets-QuickAdminPanel_php",
    "displayName": "LaraEventTickets QuickAdminPanel php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/LaraEventTickets-QuickAdminPanel_php",
    "updatedAt": "2026-06-25",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "laundry_php",
    "displayName": "laundry php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/laundry_php",
    "updatedAt": "2026-06-24",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Laravel-File-Storage_php",
    "displayName": "Laravel File Storage php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Laravel-File-Storage_php",
    "updatedAt": "2026-06-24",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Laratime-QuickAdminPanel_php",
    "displayName": "Laratime QuickAdminPanel php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Laratime-QuickAdminPanel_php",
    "updatedAt": "2026-06-23",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Jwellary-shop-PHP",
    "displayName": "Jwellary shop PHP",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Jwellary-shop-PHP",
    "updatedAt": "2026-06-23",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Image-Editor-Project-PHP",
    "displayName": "Image Editor Project PHP",
    "description": "",
    "language": "Vue",
    "url": "https://github.com/vijaymahes9080/Image-Editor-Project-PHP",
    "updatedAt": "2026-06-22",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "hotel-booking_php",
    "displayName": "hotel booking php",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/hotel-booking_php",
    "updatedAt": "2026-06-22",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Hostel-Management-System-Project_php",
    "displayName": "Hostel Management System Project php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Hostel-Management-System-Project_php",
    "updatedAt": "2026-06-22",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Gym-System_php",
    "displayName": "Gym System php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Gym-System_php",
    "updatedAt": "2026-06-21",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Gym-Management-System-Project_php",
    "displayName": "Gym Management System Project php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Gym-Management-System-Project_php",
    "updatedAt": "2026-06-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "ExpenseManager_php",
    "displayName": "ExpenseManager php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/ExpenseManager_php",
    "updatedAt": "2026-06-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "emergency-management-system_php",
    "displayName": "emergency management system php",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/emergency-management-system_php",
    "updatedAt": "2026-06-18",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "eLECTRA_php_npm",
    "displayName": "eLECTRA php npm",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/eLECTRA_php_npm",
    "updatedAt": "2026-06-16",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "casino_php_vue",
    "displayName": "casino php vue",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/casino_php_vue",
    "updatedAt": "2026-06-15",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "College-Management-System-in-Php",
    "displayName": "College Management System in Php",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/College-Management-System-in-Php",
    "updatedAt": "2026-06-15",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "market",
    "displayName": "market",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/market",
    "updatedAt": "2026-06-13",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Car-Rental-Syatem-PHP-MYSQL",
    "displayName": "Car Rental Syatem PHP MYSQL",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/Car-Rental-Syatem-PHP-MYSQL",
    "updatedAt": "2026-06-11",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Book-Store-AngularJS",
    "displayName": "Book Store AngularJS",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/Book-Store-AngularJS",
    "updatedAt": "2026-06-10",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Chatbot_react",
    "displayName": "Chatbot react",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Chatbot_react",
    "updatedAt": "2026-06-09",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "Art_gallary_php",
    "displayName": "Art gallary php",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Art_gallary_php",
    "updatedAt": "2026-06-06",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "resume-analyzer_extension",
    "displayName": "resume analyzer extension",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/resume-analyzer_extension",
    "updatedAt": "2026-06-03",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "send-mail-user-name-and-password-react",
    "displayName": "send mail user name and password react",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/send-mail-user-name-and-password-react",
    "updatedAt": "2026-06-02",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "dark-mode-for-any-websites_extension",
    "displayName": "dark mode for any websites extension",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/dark-mode-for-any-websites_extension",
    "updatedAt": "2026-06-02",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "ai_study_assistant_extension",
    "displayName": "ai study assistant extension",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/ai_study_assistant_extension",
    "updatedAt": "2026-06-02",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "fraud_detection_using_ML_NLP",
    "displayName": "fraud detection using ML NLP",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/fraud_detection_using_ML_NLP",
    "updatedAt": "2026-05-28",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "all-in-one-format-convertor",
    "displayName": "all in one format convertor",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/all-in-one-format-convertor",
    "updatedAt": "2026-05-27",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Student-Performance-AI-using-python-ML",
    "displayName": "Student Performance AI using python ML",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/Student-Performance-AI-using-python-ML",
    "updatedAt": "2026-05-27",
    "domain": "AI & Intelligent Systems"
  },
  {
    "name": "TravelYaari_web",
    "displayName": "TravelYaari web",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/TravelYaari_web",
    "updatedAt": "2026-05-27",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "URL_Shortener_react",
    "displayName": "URL Shortener react",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/URL_Shortener_react",
    "updatedAt": "2026-05-27",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "weather_forecast_react",
    "displayName": "weather forecast react",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/weather_forecast_react",
    "updatedAt": "2026-05-27",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "CRM_java_react",
    "displayName": "CRM java react",
    "description": "",
    "language": "Java",
    "url": "https://github.com/vijaymahes9080/CRM_java_react",
    "updatedAt": "2026-05-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "HospitalManagementSysyem_java_react",
    "displayName": "HospitalManagementSysyem java react",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/HospitalManagementSysyem_java_react",
    "homepage": "https://vijaymahes9080.github.io/HospitalManagementSysyem_java_react/",
    "updatedAt": "2026-05-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "GroceryStore_react",
    "displayName": "GroceryStore react",
    "description": "",
    "language": "Java",
    "url": "https://github.com/vijaymahes9080/GroceryStore_react",
    "updatedAt": "2026-05-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "expense_tracker_react",
    "displayName": "expense tracker react",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/expense_tracker_react",
    "updatedAt": "2026-05-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "dreamhouse_react",
    "displayName": "dreamhouse react",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/dreamhouse_react",
    "homepage": "https://vijaymahes9080.github.io/dreamhouse_react/",
    "updatedAt": "2026-05-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "DSA_React",
    "displayName": "DSA React",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/DSA_React",
    "updatedAt": "2026-05-26",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "mw_res",
    "displayName": "mw res",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/mw_res",
    "updatedAt": "2026-05-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "rw_res",
    "displayName": "rw res",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/rw_res",
    "updatedAt": "2026-05-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "vj_res",
    "displayName": "vj res",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/vj_res",
    "updatedAt": "2026-05-20",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "DL_mobilenet",
    "displayName": "DL mobilenet",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/DL_mobilenet",
    "updatedAt": "2026-04-29",
    "domain": "Other Engineering"
  },
  {
    "name": "DL_imagenet",
    "displayName": "DL imagenet",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/DL_imagenet",
    "updatedAt": "2026-04-29",
    "domain": "Other Engineering"
  },
  {
    "name": "Dl_efficientnet-_b0",
    "displayName": "Dl efficientnet b0",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/Dl_efficientnet-_b0",
    "updatedAt": "2026-04-29",
    "domain": "Other Engineering"
  },
  {
    "name": "DL_YOLO",
    "displayName": "DL YOLO",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/DL_YOLO",
    "updatedAt": "2026-04-29",
    "domain": "Other Engineering"
  },
  {
    "name": "personal_assistant",
    "displayName": "personal assistant",
    "description": "",
    "language": "Jupyter Notebook",
    "url": "https://github.com/vijaymahes9080/personal_assistant",
    "updatedAt": "2026-04-15",
    "domain": "Data & Analytics"
  },
  {
    "name": "IOT_2026",
    "displayName": "IOT 2026",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/IOT_2026",
    "updatedAt": "2026-04-12",
    "domain": "IoT & Edge"
  },
  {
    "name": "vj_hac",
    "displayName": "vj hac",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/vj_hac",
    "updatedAt": "2026-04-04",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "rw_hac",
    "displayName": "rw hac",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/rw_hac",
    "updatedAt": "2026-04-04",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "mw_hac",
    "displayName": "mw hac",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/mw_hac",
    "updatedAt": "2026-04-04",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Arduino_Days_2026",
    "displayName": "Arduino Days 2026",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Arduino_Days_2026",
    "updatedAt": "2026-03-27",
    "domain": "IoT & Edge"
  },
  {
    "name": "drupal-event-registration-module",
    "displayName": "drupal event registration module",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/drupal-event-registration-module",
    "updatedAt": "2026-02-06",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "drupal-event-module",
    "displayName": "drupal event module",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/drupal-event-module",
    "updatedAt": "2026-02-06",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "cheminsight-hub_1",
    "displayName": "cheminsight hub 1",
    "description": "",
    "language": "Python",
    "url": "https://github.com/vijaymahes9080/cheminsight-hub_1",
    "updatedAt": "2026-02-06",
    "domain": "Other Engineering"
  },
  {
    "name": "cheminsight-hub",
    "displayName": "cheminsight hub",
    "description": "",
    "language": "TypeScript",
    "url": "https://github.com/vijaymahes9080/cheminsight-hub",
    "updatedAt": "2026-02-06",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Green_Glow",
    "displayName": "Green Glow",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Green_Glow",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Diet",
    "displayName": "Diet",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Diet",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "learning_platform",
    "displayName": "learning platform",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/learning_platform",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "e-commerce-_website",
    "displayName": "e commerce website",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/e-commerce-_website",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "red_stream",
    "displayName": "red stream",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/red_stream",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Responsive_Travel",
    "displayName": "Responsive Travel",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/Responsive_Travel",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "SolarConnect",
    "displayName": "SolarConnect",
    "description": "",
    "language": "PHP",
    "url": "https://github.com/vijaymahes9080/SolarConnect",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "travel_places_website",
    "displayName": "travel places website",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/travel_places_website",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "to_do_list",
    "displayName": "to do list",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/to_do_list",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Translate",
    "displayName": "Translate",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Translate",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "weather_display",
    "displayName": "weather display",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/weather_display",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "spotify_clone",
    "displayName": "spotify clone",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/spotify_clone",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "musicplayer",
    "displayName": "musicplayer",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/musicplayer",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "password_str_change_background",
    "displayName": "password str change background",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/password_str_change_background",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "password_generator",
    "displayName": "password generator",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/password_generator",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "drawing",
    "displayName": "drawing",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/drawing",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "dic",
    "displayName": "dic",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/dic",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "container_onebyone_effect",
    "displayName": "container onebyone effect",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/container_onebyone_effect",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "certificate_generator",
    "displayName": "certificate generator",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/certificate_generator",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Business_name_generator",
    "displayName": "Business name generator",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/Business_name_generator",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "Book_Hub",
    "displayName": "Book Hub",
    "description": "",
    "language": "HTML",
    "url": "https://github.com/vijaymahes9080/Book_Hub",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "bea_products_e-commerce",
    "displayName": "bea products e commerce",
    "description": "",
    "language": "JavaScript",
    "url": "https://github.com/vijaymahes9080/bea_products_e-commerce",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  },
  {
    "name": "3D-change",
    "displayName": "3D change",
    "description": "",
    "language": "CSS",
    "url": "https://github.com/vijaymahes9080/3D-change",
    "updatedAt": "2026-02-05",
    "domain": "Full-Stack & Web"
  }
];
