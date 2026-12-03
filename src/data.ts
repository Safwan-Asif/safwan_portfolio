import { Product, SkillCategory, TransitionStage, ExperienceItem, MetricItem, CurrentFocusItem } from './types';

export const portraitUrl = "";

export const products: Product[] = [
  {
    id: "sales-intelligence",
    name: "Sales Intelligence Platform",
    category: "Commercial Intelligence & Sales Operations",
    statusBadge: "Live in Production",
    tagline: "Multi-channel sales performance intelligence with automated 5-star productivity scoring",
    overview: "A unified commercial intelligence platform replacing fragmented manual spreadsheet reviews across Retail TT, Modern Trade, and Restaurant (Horeca BP-TT) commercial channels. Delivers automated 5-star performance scoring, real-time sales KPI tracking, and cross-channel transparency.",
    personalRole: "Product Lead & Full-Stack Architect — Owned product definition, data aggregation pipelines, 5-star scoring methodology, and responsive dashboard applications.",
    primaryUsers: "Sales Directors, Channel Managers, Trade Supervisors, and Field Sales Executives.",
    channelUrls: [
      { label: "Retail Channel (TT)", url: "https://kpi-retailtt.vercel.app" },
      { label: "Modern Trade Channel", url: "https://mt-performance-app.vercel.app" },
      { label: "Restaurant Channel (BP-TT)", url: "https://kpi-bptt.vercel.app" }
    ],
    metrics: [
      {
        label: "Reporting Prep Time",
        value: "Instant (vs ~2 Days)",
        status: "verified scale",
        baseline: "2 days manual spreadsheet consolidation per review cycle",
        period: "2024 - Present",
        source: "Commercial Sales Operations",
        trend: "Immediate on-demand KPI access"
      },
      {
        label: "Commercial Channels",
        value: "3 Channels Unified",
        status: "verified scale",
        baseline: "Siloed departmental tracking",
        period: "Live Production",
        source: "Multi-channel production deployments",
        trend: "Retail TT, Modern Trade, Restaurant"
      },
      {
        label: "Review Evaluation Method",
        value: "5-Star Weighted Scoring",
        status: "verified scale",
        baseline: "Subjective, ad-hoc spreadsheet disputes",
        period: "Q3 2024 - Present",
        source: "Standardized scoring methodology",
        trend: "Target, SOS, calls & collection"
      }
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Node.js", "PostgreSQL", "Vercel"],
    stackGrouped: {
      frontend: ["React 19", "TypeScript", "Tailwind CSS", "Recharts", "Lucide Icons"],
      backend: ["Node.js", "Vercel Serverless Functions", "PostgreSQL / Supabase"],
      analytics: ["Multi-Channel Sales Aggregator", "5-Star Weighted Scoring Algorithm"],
      infrastructure: ["Vercel Cloud Platform", "Edge CDN"]
    },
    imageUrl: "",
    caseStudy: {
      problem: "Commercial leadership and field sales managers operated with fragmented weekly spreadsheets across traditional retail, modern trade, and food service. Numbers arrived days late to course-correct in-month sales quotas, and leadership reviews frequently devolved into debates over data accuracy rather than actionable field coaching.",
      built: "Conceived, architected, and built three purpose-engineered performance dashboards tailored to the distinct operational realities of Retail TT, Modern Trade, and Restaurant (Horeca BP-TT) sales teams. Designed a transparent 5-star productivity scoring methodology that weights sales target attainment, share-of-shelf presence, journey plan call compliance, and cash collection discipline.",
      architecture: "React-based dashboards with instantaneous multi-dimensional filtering by territory, representative, and sales cycle. Data ingestion pipelines normalize legacy ERP transaction records into structured KPI schemas. Automated composite scoring algorithms compute daily rankings with zero spreadsheet dependency.",
      impact: "Established a trusted single source of truth across all 3 commercial sales divisions. Shifted weekly leadership reviews from debating spreadsheet inconsistencies to executing targeted commercial interventions, while giving field supervisors daily visibility into their teams' quota pacing.",
      limitations: "Real-time ERP synchronization currently relies on scheduled batch ingestion rather than live event streaming; advanced natural-language querying (Querybot) is currently in prototype testing."
    },
    nextImprovement: "Deploy the natural-language Querybot into production to allow commercial directors to ask spontaneous cross-channel questions in conversational English.",
    demoType: "sales_intelligence"
  },
  {
    id: "retail-vision",
    name: "Retail Vision & Execution",
    category: "Computer Vision & Trade Marketing Intelligence",
    statusBadge: "Live in Production",
    tagline: "Automated shelf-share and planogram compliance engine turning photos into Share of Shelf (SOS) metrics",
    overview: "An automated computer vision audit engine and trade marketing dashboard. Frontline field photos uploaded from grocery outlets are analyzed using a YOLO-based packaging detector to measure brand facings, quantify Share of Shelf vs competitors, and audit retail execution.",
    personalRole: "Product & Computer Vision Systems Architect — Managed dataset curation, YOLO model training, facing-to-SOS conversion logic, and analytics dashboard engineering.",
    primaryUsers: "Trade Marketing Managers, Merchandising Supervisors, and Brand Category Leads.",
    appUrl: "https://sos-tracker-dashboard.vercel.app",
    metrics: [
      {
        label: "Flour Model Accuracy",
        value: "96.8% Prec / 94.2% Rec",
        status: "test benchmark",
        baseline: "Manual subjective facing estimates",
        period: "Q4 2024 Evaluation",
        source: "Held-out test set evaluation",
        trend: "Verified on brand & competitor facings"
      },
      {
        label: "Shelf Audit Review Speed",
        value: "~10s (vs 15-20m manual)",
        status: "measured",
        baseline: "15 to 20 minutes manual clipboard audit per store",
        period: "2024 Field Trials",
        source: "Time-motion audit benchmark",
        trend: "Photographic proof in seconds"
      },
      {
        label: "Historical Data Coverage",
        value: "2019 - Present",
        status: "verified scale",
        baseline: "Scattered paper audit records",
        period: "2019 - 2025",
        source: "Master Retail Outlet Repository",
        trend: "Multi-year outlet execution trends"
      }
    ],
    technologies: ["YOLOv8", "PyTorch", "Roboflow", "Python FastAPI", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    stackGrouped: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "HTML5 Canvas Bounding Box Renderer"],
      aiMl: ["YOLOv8 Object Detection", "PyTorch", "Roboflow Annotation Pipeline"],
      backend: ["Python FastAPI", "Supabase PostgreSQL", "Storage Bucket API"],
      infrastructure: ["GPU Inference Microservice", "Vercel Frontend"]
    },
    imageUrl: "",
    caseStudy: {
      problem: "Measuring brand Share of Shelf (SOS) and competitive retail execution across hundreds of supermarkets was slow, expensive, and inconsistent. Merchandisers manually tallied facings on clipboards, resulting in delayed visibility, disputed numbers with retail chains, and zero photographic audit proof of planogram compliance.",
      built: "Engineered an end-to-end computer vision auditing pipeline and trade marketing intelligence platform. Merchandisers capture shelf photos; the fine-tuned YOLO model detects packaging classes, counts brand versus competitor facings, calculates proportional SOS, and logs compliance anomalies.",
      architecture: "Fine-tuned YOLOv8 model trained on custom annotated retail shelf datasets. Python FastAPI microservice receives image inputs, performs coordinate detection, returns bounding-box telemetry and facing ratios. A React dashboard visualizes retail compliance trends, store heatmaps, and historical SOS records.",
      impact: "Transformed retail audits from subjective manual tallies into photographic data assets. Category managers can verify promotional display execution with retail partners and detect competitor shelf expansion within days instead of quarterly cycles.",
      limitations: "Heavy packaging occlusion and extreme camera angles require minimum photo standards; flour category model is fully trained and deployed, while the edible oil detection model is currently in active training."
    },
    nextImprovement: "Complete annotation and validation for the edible oil category, incorporating SKU dimension weighting for millimeter-accurate linear shelf share.",
    demoType: "cv_shelf"
  },
  {
    id: "ai-sales-operations",
    name: "AI Sales Operations",
    category: "Conversational AI & Workflow Automation",
    statusBadge: "Pilot",
    tagline: "WhatsApp-native conversational CRM agent that interprets customer inquiries and updates sales pipelines",
    overview: "An AI-powered conversational sales operations platform operating over WhatsApp. Automatically parses unstructured customer messages, classifies commercial intent (re-orders, quotes, inquiries), orchestrates backend tasks, and updates CRM account states without manual data entry.",
    personalRole: "AI Product Engineer — Architected conversational intent routing, CRM entity models, state transition machines, and WhatsApp automation webhooks.",
    primaryUsers: "Commercial Sales Reps, Customer Service Operators, and Key Account Managers.",
    appUrl: "https://wacrm-sf1.vercel.app",
    metrics: [
      {
        label: "Workflow Completion",
        value: "End-to-End Verified",
        status: "verified scale",
        baseline: "100% manual handling across chats & spreadsheets",
        period: "Q1 2025 Pilot",
        source: "Pilot Environment Testing",
        trend: "Lead qualification & inquiry routing"
      },
      {
        label: "Inquiry Response Time",
        value: "Sub-Minute Parsing",
        status: "measured",
        baseline: "Several hours average sales rep response lag",
        period: "Internal Benchmark",
        source: "Automated Intent Processing Logs",
        trend: "Immediate structured entity extraction"
      },
      {
        label: "Full Commercial ROI",
        value: "Not measured yet",
        status: "not measured",
        baseline: "Baseline commercial conversion being established",
        period: "Under Pilot Evaluation",
        source: "Field trial measurement planned for Q2 2025",
        trend: "Formal sales lift study scheduled"
      }
    ],
    technologies: ["Node.js", "Express", "OpenAI API", "Function Calling", "PostgreSQL", "React", "TypeScript", "Tailwind CSS"],
    stackGrouped: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Interactive WhatsApp Sandbox"],
      aiMl: ["Structured LLM Intent Parsing", "Function Calling / Tool Execution Schemas"],
      backend: ["Node.js", "Express", "PostgreSQL / Supabase", "Webhook Dispatcher"],
      automation: ["CRM Entity State Machine", "Automated Task Router"]
    },
    imageUrl: "",
    caseStudy: {
      problem: "In fast-moving regional commerce, high-volume customer inquiries, re-orders, and quote requests flood sales reps over WhatsApp. Critical details get trapped in unstructured chat threads, leading to delayed quotes, missed re-orders, and zero pipeline hygiene in the central CRM.",
      built: "Developed an AI sales operations agent and management console. The system ingests incoming messages, extracts structured entities (customer, SKU, quantities, delivery urgency), prompts reps with pre-qualified draft actions, and updates the CRM state machine.",
      architecture: "Node.js webhook ingestion engine processing WhatsApp message events, routed through structured function-calling LLM schemas with strict parameter validation. An event-driven state machine updates PostgreSQL CRM tables and pushes notifications to sales reps for approval.",
      impact: "Eliminated the friction of manual CRM data entry for field sales reps. Ensures every commercial inquiry receives instant acknowledgment, structured classification, and an audit trail in the company CRM.",
      limitations: "Voice agent integration is currently an in-development module; high-risk financial and contractual terms require mandatory human operator sign-off."
    },
    nextImprovement: "Advance the voice-agent capability from research prototype to outbound call testing for automated restaurant re-order verifications.",
    demoType: "ai_sales"
  },
  {
    id: "enterprise-knowledge-ai",
    name: "Enterprise Knowledge AI",
    category: "Enterprise AI & Knowledge Retrieval",
    statusBadge: "Running",
    tagline: "Grounded enterprise RAG assistant delivering instant, citation-backed answers from FMCG specifications",
    overview: "A specialized retrieval-augmented generation (RAG) assistant for commercial, QA, and operational teams. Ingests FMCG product specifications, packaging guidelines, export certifications, and trade policies to deliver instant, verifiable answers with exact source citations.",
    personalRole: "AI Systems Builder — Designed the RAG pipeline, semantic chunking strategy, vector retrieval thresholds, citation generation, and hallucination guardrails.",
    primaryUsers: "Commercial Sales Teams, Quality Assurance, Product Operations, and Customer Care.",
    metrics: [
      {
        label: "Source Grounding Rate",
        value: "100% Verifiable Citations",
        status: "test benchmark",
        baseline: "Unverified manual document searching",
        period: "Q4 2024 Evaluation",
        source: "Representative FMCG test dataset",
        trend: "Refuses unsupported queries cleanly"
      },
      {
        label: "Median Query Latency",
        value: "<1.8s Response",
        status: "measured",
        baseline: "Hours waiting for QA email confirmations",
        period: "Internal Benchmark",
        source: "System performance logs",
        trend: "Sub-second vector similarity retrieval"
      },
      {
        label: "Cross-Dept Time Saved",
        value: "Not measured yet",
        status: "not measured",
        baseline: "Legacy email inquiry volume to QA/Legal",
        period: "Active Usage",
        source: "Time-savings survey planned for next cycle",
        trend: "Subjective user praise recorded"
      }
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Semantic Embeddings", "Vector Similarity", "Node.js", "PostgreSQL"],
    stackGrouped: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Citation Passage Inspector"],
      aiMl: ["Text Embeddings", "Vector Cosine Retrieval", "Context-Window RAG Prompting"],
      backend: ["Node.js API", "PostgreSQL with pgvector / Vector Index", "Document Ingestion Parser"],
      hosting: ["Vercel Cloud", "Secure Vector Store"]
    },
    imageUrl: "",
    caseStudy: {
      problem: "Product technical sheets, nutritional profiles, regulatory declarations, and commercial terms were scattered across hundreds of PDFs, SharePoint folders, and email archives. Sales reps frequently misquoted packaging specifications or waited days for QA to confirm regulatory compliance.",
      built: "Engineered a strict, citation-backed knowledge retrieval assistant. Ingested internal FMCG catalogues and specifications into a high-density vector index. Enforced strict prompt guardrails that compel the assistant to cite exact paragraph sources and refuse to answer if supporting data is missing.",
      architecture: "Custom document chunking pipeline preserving tabular and specification structures. Semantic vector embeddings indexed with cosine similarity thresholds. Retrieval engine injects top-k relevant context into the LLM context window with explicit attribution instructions.",
      impact: "Reduced internal information lookup times from hours to seconds. Empowered sales reps to answer customer technical queries during client meetings with 100% confidence in regulatory accuracy.",
      limitations: "Complex nested tables in legacy scanned PDFs require manual verification; vector index updates are currently run via batch ingestion scripts rather than real-time cloud document sync."
    },
    nextImprovement: "Implement multi-modal document parsing to allow users to upload photos of physical packaging and instantly retrieve matching QA specifications.",
    demoType: "knowledge_ai"
  },
  {
    id: "artflow",
    name: "Artflow",
    category: "Workflow Product & Artwork Operations",
    statusBadge: "Live in Production",
    tagline: "Packaging artwork and regulatory approval lifecycle platform with real-time SLA tracking",
    overview: "A dedicated workflow management product coordinating the complex lifecycle of FMCG packaging artwork. Manages sequential stage gates across Design, Arabic Regulatory translation, QA Lab, and Legal approvals with immutable version histories and SLA countdown timers.",
    personalRole: "Product Manager & Systems Builder — Led end-to-end product design, stage-gate workflow architecture, SLA tracking engine, and stakeholder approval interfaces.",
    primaryUsers: "Packaging Designers, Arabic Translation & Regulatory Reviewers, QA Officers, Legal Leads, and Brand Managers.",
    appUrl: "https://artflow-sf1.vercel.app",
    metrics: [
      {
        label: "Stage SLA Visibility",
        value: "100% Real-Time Tracking",
        status: "verified scale",
        baseline: "Zero visibility into approval bottlenecks",
        period: "2024 - Present",
        source: "Production Artflow Dashboard",
        trend: "Active countdowns on every stage"
      },
      {
        label: "Audit Trail Completeness",
        value: "100% Version History",
        status: "verified scale",
        baseline: "Fragmented email threads and conflicting file versions",
        period: "Live Production",
        source: "Immutable change logs",
        trend: "Timestamped sign-offs & annotations"
      },
      {
        label: "Reprint Cost Reduction",
        value: "Not measured yet",
        status: "not measured",
        baseline: "Historical label scrap & reprint expenditures",
        period: "Fiscal Year 2025",
        source: "Cross-departmental financial review pending",
        trend: "Zero version mismatch errors reported"
      }
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Supabase", "Lucide Icons", "Vercel"],
    stackGrouped: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Interactive Kanban & Stage Stepper"],
      backend: ["Node.js", "PostgreSQL / Supabase", "Digital Asset Cloud Storage"],
      automation: ["SLA Countdown Timers", "Overdue Stage Alert Engine", "Audit Logger"],
      hosting: ["Vercel Platform", "Cloud Database"]
    },
    imageUrl: "",
    caseStudy: {
      problem: "Packaging and labeling approvals for food products require rigorous compliance across Arabic translation standards, food safety declarations, barcodes, and marketing specifications. Approvals were handled through chaotic email loops where reviews stalled for weeks and wrong file versions reached print suppliers.",
      built: "Conceived, architected, and deployed Artflow. Structured the packaging journey into a strict state machine: Concept Submission -> Arabic Regulatory Translation -> QA Compliance Check -> Legal Review -> Final Print Sign-Off. Added visual SLA countdowns, role-based approval controls, and version comparison.",
      architecture: "React web application backed by PostgreSQL. Built custom state-machine logic enforcing sequential approvals, digital asset versioning with checksum verification, real-time SLA countdown timers, and an immutable audit log of every review comment and status change.",
      impact: "Centralized all packaging stakeholders onto a single operational dashboard. Transformed a murky multi-week review process into a transparent workflow where bottlenecks are immediately visible and regulatory risk is proactively managed.",
      limitations: "In-browser vector PDF rendering can experience latency with massive multi-gigabyte packaging dielines; integration with external printer ERPs is planned for phase two."
    },
    nextImprovement: "Implement automated optical pre-flight validation to inspect dieline dimensions and barcode contrast before human reviewers begin their checks.",
    demoType: "artflow"
  },
  {
    id: "npd-hub",
    name: "NPD Intelligence Hub",
    category: "Product Operations & New Product Development",
    statusBadge: "Live in Production",
    tagline: "Unified stage-gate innovation hub with synchronized Tabular, Constellation, and Spreadsheet views",
    overview: "A centralized New Product Development (NPD) management platform governing innovation pipelines across multiple food brands (Qbake, QFM/QFI). Features three real-time synchronized views—Tabular, Constellation dependency network, and Spreadsheet—to eliminate departmental silos.",
    personalRole: "Product Lead — Defined stage-gate governance frameworks, engineered multi-view state synchronization, modeled task dependency graphs, and delivered the executive interface.",
    primaryUsers: "NPD Managers, Cross-Functional Innovation Teams, Brand Managers, and Supply Chain Coordinators.",
    appUrl: "https://npd-hud.vercel.app",
    metrics: [
      {
        label: "Multi-View Sync",
        value: "3 Views Synchronized",
        status: "verified scale",
        baseline: "Disconnected spreadsheets and static slides",
        period: "Q4 2024 - Present",
        source: "Production NPD Hub Architecture",
        trend: "Table, Constellation, Spreadsheet"
      },
      {
        label: "Stage-Gate Visibility",
        value: "100% Portfolio Coverage",
        status: "verified scale",
        baseline: "Siloed updates across Qbake & QFM brands",
        period: "Live Production",
        source: "Multi-brand active pipeline",
        trend: "Explicit gate owners & next actions"
      },
      {
        label: "Time-to-Market Acceleration",
        value: "Not measured yet",
        status: "not measured",
        baseline: "Historical multi-quarter launch cycles",
        period: "Annual Review 2025",
        source: "Post-launch cycle-time audit scheduled",
        trend: "Overdue milestones visible instantly"
      }
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "SVG / Canvas Graph", "Node.js", "PostgreSQL", "Vercel"],
    stackGrouped: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Interactive Constellation Graph (SVG/Canvas)", "High-Density Spreadsheet Grid"],
      backend: ["Node.js", "PostgreSQL / Supabase", "State Synchronization Engine"],
      automation: ["Stage-Gate Validation Rules", "Dependency Blocker Detector"],
      hosting: ["Vercel Cloud Platform"]
    },
    imageUrl: "",
    caseStudy: {
      problem: "Coordinating concurrent new product launches across different food manufacturing businesses involved disconnected spreadsheets, informal chat updates, and out-of-date executive slide decks. Cross-functional dependencies—such as packaging delays blocking sensory testing—remained invisible until launch dates slipped.",
      built: "Designed and launched the NPD Intelligence Hub. Created three synchronized perspectives sharing the exact same underlying project state: a structured Tabular task manager, an interactive Constellation dependency graph highlighting blocking nodes, and an executive Spreadsheet view for high-density review.",
      architecture: "React state management coordinating bi-directional data flow across views. Built an interactive node-and-link dependency graph rendered via SVG/Canvas, alongside stage-gate logic that enforces prerequisite task completion before advancing a project to the next commercial gate.",
      impact: "Replaced static milestone reports with a live, interactive operating picture for innovation leadership. Teams identify critical path bottlenecks weeks in advance and maintain complete alignment across recipe development, packaging, procurement, and commercial launch.",
      limitations: "Cross-company tenant data separation is currently managed at the application logic layer rather than in isolated multi-tenant database schemas."
    },
    nextImprovement: "Incorporate predictive timeline modeling using historical stage completion velocity to forecast launch date variance automatically.",
    demoType: "npd_hub"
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
