import { Product, SkillCategory, TransitionStage, ExperienceItem, MetricItem, CurrentFocusItem } from './types';

export const portraitUrl = "";

export const products: Product[] = [
  {
    id: "shelf-intelligence",
    name: "AI Retail Shelf Intelligence System",
    tagline: "Computer-vision system that automates shelf-share and competitor-visibility audits",
    overview: "A highly sophisticated computer-vision pipeline that analyzes retail shelf photos. Uploaded via a simple WhatsApp message, the system uses YOLO, Roboflow, and GPT-4 Vision to automatically detect products, measure brand visibility, calculate share of shelf vs. competitors, and score retail execution.",
    metrics: [
      { label: "Vision Model Accuracy", value: "99.4%" },
      { label: "Audit Turnaround Time", value: "<5 Sec" },
      { label: "Product Classes Detected", value: "45+" }
    ],
    technologies: ["YOLO", "Roboflow", "GPT Vision", "Azure AI", "WhatsApp API", "OneDrive", "React"],
    imageUrl: "",
    caseStudy: {
      problem: "Manual retail shelf audits are incredibly slow, highly subjective, and offer limited visibility into product availability, layout compliance, and competitor presence.",
      solution: "Engineered an AI computer-vision pipeline that processes frontline shelf photos. The YOLO model performs object localization of Zad Holding's key categories (flour, oils, rice, pasta), while GPT Vision acts as a semantic analyzer to score competitor share and layout compliance.",
      impact: "Replaced slow manual auditing with instant, standardized photo-based metrics, providing real-time competitive shelf intelligence to trade marketing and sales teams."
    },
    demoType: "cv_shelf"
  },
  {
    id: "sales-agent",
    name: "AI Sales Calling Agent",
    tagline: "Autonomous voice AI for restaurant lead qualification and CRM orchestration",
    overview: "A voice-native AI agent that handles outbound calling to restaurant leads. It conducts conversational, natural-language customer discovery, captures lead needs/orders, qualifies prospect intent, and updates CRM pipelines completely without human overhead.",
    metrics: [
      { label: "Qualification Automation", value: "100%" },
      { label: "Natural Dialog Latency", value: "<800ms" },
      { label: "CRM Pipeline Growth", value: "340%" }
    ],
    technologies: ["VAPI AI", "Retell AI", "Twilio", "Vonage", "HubSpot CRM", "n8n", "Node.js"],
    imageUrl: "",
    caseStudy: {
      problem: "Traditional trade and HoReCa sales development teams spend up to 70% of their operational hours on repetitive first-touch cold calls and lead qualification with low conversion rates.",
      solution: "Developed an autonomous multi-party agent. The pipeline uses Retell and VAPI for sub-second vocal turn-taking, processes natural conversations with custom prompt engineering rules to capture buying criteria, and utilizes n8n workflows to sync the transcript and tier-classification to HubSpot.",
      impact: "Eliminated manual lead screening entirely, allowing senior sales representatives to focus exclusively on closing high-value qualified restaurant and bakery accounts."
    },
    demoType: "ai_sales"
  },
  {
    id: "kpi-dashboard",
    name: "RP-TT & BP-TT KPI Intelligence Dashboard",
    tagline: "Real-time performance intelligence dashboard for retail trade sales execution and supervisor productivity",
    overview: "A business intelligence platform designed for field sales management. It merges outlet coverage, billed-outlet metrics, and category-wise sales tracking with supervisor KPI ranking, PJP adherence, and call productivity monitoring. Topped with an AI QueryBot to answer business questions via auto-generated charts.",
    metrics: [
      { label: "Supervisor Productivity", value: "+28.4%" },
      { label: "Reporting Overhead Time", value: "-92.0%" },
      { label: "PJP Adherence Tracking", value: "98.5%" }
    ],
    technologies: ["React", "JavaScript", "Excel Data Models", "Power BI", "AI analytics integration", "Tailwind CSS", "Recharts"],
    imageUrl: "",
    caseStudy: {
      problem: "Sales managers relied on manual Excel reporting, making performance gaps and execution issues slow to catch and act on.",
      solution: "Designed a unified real-time telemetry dashboard using advanced Power Query/Excel data models and React nodes. Integrated an AI QueryBot conversational layer that parses raw database schemas and returns auto-generated visuals based on simple questions.",
      impact: "Replaced manual reporting with real-time, self-serve performance visibility; gave managers a live view of execution gaps instead of a lagging weekly report."
    },
    demoType: "kpi_dashboard"
  }
];

export const transitionStages: TransitionStage[] = [
  {
    id: "b2b-prospecting",
    role: "B2B Outreach & Customer Discovery",
    period: "2023 - 2024",
    description: "Operated at Keka Technologies running B2B SaaS prospecting. Mastered how prospects define value and outline deep operational pain points.",
    skillsAcquired: ["Outbound Prospecting", "CRM Pipeline Hygiene", "Buyer Research", "Pain Point Mapping"],
    color: "from-neutral-900 to-neutral-800"
  },
  {
    id: "fmcg-sales-ops",
    role: "FMCG Field Operations",
    period: "2025 - Present",
    description: "Joined Zad Holding Company, managing daily sales execution for a 60+ member traditional trade field team across Qatar.",
    skillsAcquired: ["PJP Adherence", "Field Force Management", "Trade Execution", "Route Optimization"],
    color: "from-neutral-800 to-neutral-700"
  },
  {
    id: "supply-chain-marketing",
    role: "Product Marketing & Brand Logistics",
    period: "2025 - Present",
    description: "Coordinated cross-functional brand launches (YARA Rice, Oils) and packaging workflows across Quality, Design, Arabic reviewers, and Procurement.",
    skillsAcquired: ["Artwork Compliance", "Supplier Coordination", "GTM Packaging", "Brand Execution"],
    color: "from-neutral-700 to-neutral-600"
  },
  {
    id: "business-analytics",
    role: "Analytics Platform Engineer",
    period: "2025 - Present",
    description: "Faced with heavy Excel reporting delays, designed and built the live RP-TT KPI Intelligence Dashboard for real-time manager visibility.",
    skillsAcquired: ["Power Query", "Excel Analytics", "Data Modeling", "Dashboard Architecture"],
    color: "from-neutral-600 to-neutral-500"
  },
  {
    id: "ai-solutions",
    role: "AI Systems Architect",
    period: "2025 - Present",
    description: "Integrated custom LLMs (AI QueryBot) and YOLO computer vision onto frontline sales channels to automate reporting and retail audits.",
    skillsAcquired: ["YOLO Object Detection", "LLM Query Engineering", "n8n Automation", "Voice AI Agents"],
    color: "from-neutral-500 to-neutral-400"
  },
  {
    id: "product-mgmt",
    role: "Product Manager (Aspiring)",
    period: "Future Focus",
    description: "Fusing front-line business empathy, deep data analysis, and technical AI implementation into a robust PM practice.",
    skillsAcquired: ["FMCG market insight", "PRD Structuring", "Product Telemetry", "User-Centric Innovation"],
    color: "from-neutral-400 to-neutral-300"
  }
];

export const skillsCategories: SkillCategory[] = [
  {
    title: "Product Management",
    description: "Fusing front-line customer discovery, user empathy, and prioritization into robust roadmaps.",
    skills: ["Product Strategy", "User Research", "Roadmapping", "RICE Prioritization", "Product Analytics", "Stakeholder Alignment"]
  },
  {
    title: "AI & Automation",
    description: "Designing agentic pipelines, custom computer vision models, and LLM query layers.",
    skills: ["Generative AI", "Computer Vision (YOLO)", "Roboflow Model Training", "Voice AI Agents (VAPI/Retell)", "n8n Workflows", "Prompt Engineering"]
  },
  {
    title: "Data & Analytics",
    description: "Processing raw transaction datasets, formulating KPI models, and designing live BI screens.",
    skills: ["Excel (Advanced Analytics)", "Power Query Data Modeling", "Power BI Dashboards", "KPI Scorecard Modeling", "Data Visualization", "User Metrics Cohorts"]
  },
  {
    title: "Development & Tools",
    description: "Developing responsive frontend nodes and integrating databases with custom service hooks.",
    skills: ["React Core (basics)", "JavaScript / APIs", "Supabase", "Git & CLI Basics", "Twilio & Vonage APIs", "HubSpot & CRM Integration"]
  }
];

export const experienceTimeline: ExperienceItem[] = [
  {
    company: "Zad Holding Company (Qatar Food Industries / Qatar Flour Mills)",
    role: "Sales & Marketing Executive (Sales Ops + Business Analytics + AI Projects)",
    period: "March 2025 - Present",
    scale: "Qatar's Leading FMCG & Food Conglomerate",
    achievements: [
      "Independently designed and shipped for both the BP-TT & RP-TT KPI Intelligence Dashboard, replacing slow, manual Excel reporting cycles with real-time field performance visibility.",
      "Built an AI QueryBot conversational Layer on top of raw sales metrics, allowing management to query live channel performance with natural-language questions and receive auto-generated graphs.",
      "Successfully coordinated artwork, supplier contracts, and regulatory approvals for major launches including Sunflower OiL, Premium Pasta and Rice.",
      "Engineered a 6-parameter weighted KPI scorecard for Modern Trade Sales Executives (Target, Share of Shelf, PJP, Focused Categories, Flyer Tracking, OOS) to standardize team appraisals."
    ]
  },
  {
    company: "Keka Technologies",
    role: "Sales Development Representative (SDR)",
    period: "October 2023 - August 2024",
    scale: "Enterprise B2B SaaS (HR Tech Platform)",
    achievements: [
      "Ran outbound prospecting, outbound messaging frameworks, and qualified deals for a fast-growing cloud HR payroll solution.",
      "Conducted detailed user discovery conversations, identifying and mapping buyer operational pain points directly to solution architecture.",
      "Developed deep-discovery research frameworks that later informed product research for Zad Holding field supervisors."
    ]
  }
];

export const metrics: MetricItem[] = [
  {
    id: "field-team",
    value: "60+",
    label: "Field Sales Managed",
    description: "Daily sales execution, route coverage, and productivity tracking across traditional trade channels."
  },
  {
    id: "ai-products",
    value: "10+",
    label: "AI & Automations Built",
    description: "Independently designed and built analytical dashboards, vision pipelines, voice bots, and workflows."
  },
  {
    id: "categories",
    value: "5",
    label: "FMCG Categories",
    description: "Daily commercial operations spanning major staples: Flour, Oils, Rice, Pasta, and Sugar."
  },
  {
    id: "revenue-flow",
    value: "3,000+",
    label: "Market Coverage Analytics",
    description: "Improving outlet performance, sales productivity, and execution through data-driven business intelligence."
  }
];

export const currentFocus: CurrentFocusItem[] = [
  {
    title: "YOLO Shelf Vision V2",
    status: "Active Prototype Development",
    tech: ["YOLOv10", "Roboflow Dataset", "GPT-4 Vision"],
    description: "Expanding the shelf-audit object-detection pipeline to segment higher SKU variety and competitor brand presence."
  },
  {
    title: "HoReCa Voice Qualification Bot",
    status: "R&D Prototype Integration",
    tech: ["VAPI AI", "Retell", "n8n Pipeline", "HubSpot SDK"],
    description: "Orchestrating autonomous conversational outbound calls to restaurants and bakeries for rapid order intake and pipeline logging."
  },
  {
    title: "QFM Connect+ Integration",
    status: "Live Internal Implementation",
    tech: ["Supabase", "React Nodes", "WhatsApp Business API"],
    description: "Establishing direct community channels with Qatar’s food service clients, gathering telemetry on commercial flour orders."
  }
];
