export interface ProductMetric {
  label: string;
  value: string;
  trend?: string;
  status?: 'measured' | 'verified scale' | 'test benchmark' | 'target' | 'not measured' | string;
  baseline?: string;
  period?: string;
  source?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  statusBadge: 'Live in Production' | 'Running' | 'Pilot' | 'Prototype' | 'In Development';
  tagline: string;
  overview: string;
  personalRole: string;
  primaryUsers: string;
  appUrl?: string;
  channelUrls?: { label: string; url: string }[];
  metrics: ProductMetric[];
  technologies: string[];
  stackGrouped?: {
    frontend?: string[];
    backend?: string[];
    aiMl?: string[];
    automation?: string[];
    infrastructure?: string[];
    hosting?: string[];
    analytics?: string[];
  };
  imageUrl: string;
  caseStudy: {
    problem: string;
    built: string;
    architecture: string;
    impact: string;
    limitations?: string;
  };
  nextImprovement?: string;
  demoType?: 'sales_intelligence' | 'cv_shelf' | 'ai_sales' | 'knowledge_ai' | 'artflow' | 'npd_hub' | string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface TransitionStage {
  id: string;
  role: string;
  period: string;
  description: string;
  skillsAcquired: string[];
  color: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  achievements: string[];
  scale: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface CurrentFocusItem {
  title: string;
  status: string;
  tech: string[];
  description: string;
}
