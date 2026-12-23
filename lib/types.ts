export type ProjectCategory =
  | 'Generative AI and RAG'
  | 'Agentic AI'
  | 'Machine learning'
  | 'Computer vision'
  | 'Full-stack software'
  | 'Backend and APIs'
  | 'Automation'
  | 'IoT or edge AI';

export type ProjectFilterTag =
  | 'All'
  | 'AI Systems'
  | 'Machine Learning'
  | 'Full Stack'
  | 'Backend'
  | 'Research';

export type AccentTone = 'blue' | 'violet' | 'emerald' | 'slate';

export interface NavItem {
  id: string;
  label: string;
}

export interface PlatformLink {
  id: 'github' | 'linkedin' | 'scholar' | 'rss' | 'website';
  label: string;
  url: string;
  enabled: boolean;
  isPlaceholder?: boolean;
}

export interface HeroWorkflowNode {
  id: string;
  label: string;
  role: string;
  detail: string;
  inputHint: string;
  outputHint: string;
  tone: AccentTone;
}

export interface CapabilityPillar {
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
  tone: AccentTone;
}

export interface ExpertiseItem {
  name: string;
  enabled: boolean;
  context?: string;
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  summary: string;
  tone: AccentTone;
  items: ExpertiseItem[];
}

export interface ArchDiagramNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  tone?: AccentTone;
}

export interface ArchDiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  curve?: 'straight' | 'up' | 'down';
}

export interface ProjectArchitectureDiagram {
  viewBoxWidth: number;
  viewBoxHeight: number;
  caption: string;
  nodes: ArchDiagramNode[];
  edges: ArchDiagramEdge[];
}

export interface CaseStudySections {
  context: string;
  problem: string;
  constraints: string[];
  architecture: string;
  implementation: string[];
  aiEvaluation: string;
  softwareTesting: string;
  result: string;
  lessonsLearned: string[];
  nextIteration: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  oneLineOutcome: string;
  problemStatement: string;
  targetUsers: string;
  engineeringApproach: string;
  aiComponent: string;
  softwareArchitecture: string;
  technologyStack: string[];
  majorTechnicalChallenge: string;
  solutionAndTradeoff: string;
  securityAndPrivacy: string;
  testingApproach: string;
  /** Leave undefined/empty when no verified measurement exists -> renders "Evaluation in progress". */
  measuredResult?: string;
  status: 'Active Prototype' | 'Reference Architecture' | 'In Evaluation' | 'Concept Scope' | 'Lab Build';
  category: ProjectCategory;
  filterTags: Exclude<ProjectFilterTag, 'All'>[];
  featured: boolean;
  /** Explicitly flag anonymized / sample records meant for replacement with live URLs. */
  isSample?: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
  architectureDiagram: ProjectArchitectureDiagram;
  caseStudy: CaseStudySections;
}

export interface EvaluationMetricCard {
  id: string;
  title: string;
  description: string;
  method: string;
  /** Only displayed when explicitly provided and verified. */
  measuredValue?: string;
  verificationNote?: string;
  tone: AccentTone;
}

export interface LifecycleStep {
  step: number;
  title: string;
  description: string;
  artifact: string;
}

export interface PracticeCard {
  id: string;
  title: string;
  description: string;
  evidenceExample: string;
}

export interface SystemLayerNode {
  id: string;
  label: string;
  sublabel: string;
  responsibility: string;
  keyControls: string[];
  tone: AccentTone;
}

export interface SystemAnnotation {
  id: string;
  title: string;
  layerId: string;
  summary: string;
  implementationNote: string;
  tradeoff: string;
}

export interface TimelineEntry {
  id: string;
  milestone: string;
  organizationType: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  outcome: string;
  evidenceLabel?: string;
  evidenceUrl?: string;
  isSample?: boolean;
}

export interface ProblemSolvingPrinciple {
  id: string;
  title: string;
  summary: string;
  inPractice: string;
}

export interface CodeExampleTab {
  id: 'api' | 'ai-pipeline' | 'testing' | 'data-model';
  label: string;
  filename: string;
  language: 'python' | 'typescript' | 'sql';
  caption: string;
  isArchitecturalExample: boolean;
  code: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  summary: string;
  tag: string;
  status: string;
  url?: string;
}

export interface ActivityGroup {
  id: 'repositories' | 'open-source' | 'experiments' | 'articles' | 'research';
  title: string;
  description: string;
  enabled: boolean;
  items: ActivityItem[];
}

export interface ResumeSectionData {
  summary: string;
  coreCompetencies: string[];
  selectedProjectSlugs: string[];
  educationTraining: {
    enabled: boolean;
    items: {
      title: string;
      context: string;
      period: string;
      notes?: string;
    }[];
  };
  certifications: {
    enabled: boolean;
    items: {
      title: string;
      issuerType: string;
      status: string;
    }[];
  };
  tools: string[];
  /** Leave empty to avoid broken links; configure to point to a privacy-safe PDF under /public/. */
  downloadUrl?: string;
  downloadLabel: string;
  unavailableNotice: string;
}

export interface PortfolioConfig {
  identity: {
    roleTitle: string;
    eyebrow: string;
    availabilityLabel: string;
    footerStatement: string;
    seoTitle: string;
    seoDescription: string;
    /** Base URL used for sitemap/canonical/OG. Overridden by NEXT_PUBLIC_SITE_URL when set. */
    defaultSiteUrl: string;
  };
  flags: {
    showActivitySection: boolean;
    showSampleBanner: boolean;
    experienceMode: 'journey' | 'professional';
  };
  navigation: NavItem[];
  platformLinks: PlatformLink[];
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    workflowTitle: string;
    workflowCaption: string;
    workflowNodes: HeroWorkflowNode[];
  };
  valueSection: {
    title: string;
    subtitle: string;
    pillars: CapabilityPillar[];
  };
  expertiseSection: {
    title: string;
    subtitle: string;
    policyNote: string;
    categories: ExpertiseCategory[];
  };
  projectsSection: {
    title: string;
    subtitle: string;
    filters: ProjectFilterTag[];
    evaluationFallback: string;
    projects: ProjectItem[];
  };
  aiLabSection: {
    title: string;
    subtitle: string;
    workflow: string[];
    unmeasuredLabel: string;
    metrics: EvaluationMetricCard[];
  };
  softwareEngineeringSection: {
    title: string;
    subtitle: string;
    lifecycle: LifecycleStep[];
    practices: PracticeCard[];
  };
  systemDesignSection: {
    title: string;
    subtitle: string;
    layers: SystemLayerNode[];
    annotations: SystemAnnotation[];
  };
  experienceSection: {
    journeyTitle: string;
    professionalTitle: string;
    journeySubtitle: string;
    professionalSubtitle: string;
    entries: TimelineEntry[];
  };
  problemSolvingSection: {
    title: string;
    subtitle: string;
    principles: ProblemSolvingPrinciple[];
  };
  codeQualitySection: {
    title: string;
    subtitle: string;
    verifiedLinkLabel: string;
    verifiedLinkHref: string;
    tabs: CodeExampleTab[];
  };
  activitySection: {
    title: string;
    subtitle: string;
    groups: ActivityGroup[];
  };
  resumeSection: ResumeSectionData;
  contactSection: {
    headline: string;
    supporting: string;
    subjects: string[];
    privacyNotice: string;
    endpointEnvVar: string;
    unconfiguredMessage: string;
  };
  legal: {
    privacySummary: string;
    privacyPoints: { title: string; body: string }[];
    accessibilitySummary: string;
    accessibilityPoints: { title: string; body: string }[];
  };
}
