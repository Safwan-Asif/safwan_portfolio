export interface Product {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  metrics: { label: string; value: string; trend?: string }[];
  technologies: string[];
  imageUrl: string;
  caseStudy: {
    problem: string;
    solution: string;
    impact: string;
  };
  demoType: 'cv_shelf' | 'ai_sales' | 'kpi_dashboard';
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
