export type DirectionId = 'commerce' | 'tech-cyber' | 'data-analytics' | 'ai-growth';

export interface DirectionMeta {
  id: DirectionId;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: 'green' | 'blue';
  imageSrc: string;
  imageAlt: string;
  partnerLine: string;
}

export interface PartnerInfo {
  id: string;
  name: string;
  domain: string;
  roleSummary: string;
  deliverables: string[];
  programmeSlugs: string[];
}

export interface Programme {
  slug: string;
  title: string;
  shortTitle: string;
  directionId: DirectionId;
  directionLabel: string;
  credentialType: 'Degree + Global Credential' | 'Professional Certification' | 'Industry Specialist Track' | 'Applied Diploma';
  partnerId: string;
  partnerName: string;
  intake: number;
  duration: string;
  tuitionFee: string;
  registrationFee: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  detailOverview: string;
  focusAreas: string[];
  careerRoles: string[];
  eligibility: string;
}

export const MEDIA_ASSETS = {
  logo: '/assets/aistudio/yenepoya_calicut_logo_31270d88.png',
  heroCampus: '/src/assets/images/hero_kerala_students_right_1797835638588.jpg',
  campusKozhikode: '/src/assets/images/campus_kozhikode_students_1797829486166.jpg',
};

export const DIRECTIONS: DirectionMeta[] = [
  {
    id: 'commerce',
    title: 'Commerce & Professional Accounting',
    shortTitle: 'Commerce & Accounting',
    subtitle: 'B.Com integrated global qualifications and practical accounting credentials.',
    accent: 'green',
    imageSrc: '/src/assets/images/kerala_prog_bcom_acca_1798627383417.jpg',
    imageAlt: 'Smiling Malayali commerce student standing on sunlit Calicut campus walkway',
    partnerLine: 'ACCA Team · ICA',
  },
  {
    id: 'tech-cyber',
    title: 'Technology & Cyber Security',
    shortTitle: 'Technology & Cyber Security',
    subtitle: 'Network defence, security operations, and data center infrastructure.',
    accent: 'blue',
    imageSrc: '/src/assets/images/kerala_prog_cyber_security_1798627384065.jpg',
    imageAlt: 'Malayali female student in pastel kurti and hijab working on laptop in Kerala campus lounge',
    partnerLine: 'Netcraftz',
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    shortTitle: 'Data & Analytics',
    subtitle: 'Applied business intelligence, SQL pipelines, and decision modeling.',
    accent: 'green',
    imageSrc: '/src/assets/images/kerala_prog_data_analytics_1798627384951.jpg',
    imageAlt: 'Malayali student analyzing data beside sunlit window overlooking Kerala palms',
    partnerLine: 'Netcraftz',
  },
  {
    id: 'ai-growth',
    title: 'AI, Automation & Digital Growth',
    shortTitle: 'AI & Digital Growth',
    subtitle: 'Applied AI agents, business workflow automation, and performance marketing.',
    accent: 'blue',
    imageSrc: '/src/assets/images/kerala_prog_ai_agents_1798627385644.jpg',
    imageAlt: 'Malayali female student in printed cotton kurti building AI projects in Kerala studio',
    partnerLine: 'FutureEdgeX',
  },
];

export const PARTNERS: PartnerInfo[] = [
  {
    id: 'acca-team',
    name: 'ACCA Team',
    domain: 'Global Chartered Accountancy',
    roleSummary: 'Integrates international financial reporting, audit, and strategic business leadership alongside the 3-year B.Com curriculum.',
    deliverables: [
      'Structured ACCA paper exemption & exam readiness',
      'International IFRS and corporate governance training',
      'Global finance placement preparation',
    ],
    programmeSlugs: ['bcom-acca'],
  },
  {
    id: 'ica',
    name: 'ICA',
    domain: 'Cost Management & Practical Accounting',
    roleSummary: 'Brings applied accounting systems, statutory compliance, GST/tax workflows, and CMA preparation to commerce cohorts.',
    deliverables: [
      'CMA & Certified Accounting Technician coaching',
      'Live ledger, GST, and enterprise ERP simulations',
      'Industry-assessed accounting internships',
    ],
    programmeSlugs: ['bcom-cma', 'cat'],
  },
  {
    id: 'netcraftz',
    name: 'Netcraftz',
    domain: 'Cybersecurity, Analytics & Data Centers',
    roleSummary: 'Operates technical lab training across network security operations, enterprise data pipelines, and server infrastructure.',
    deliverables: [
      'SOC defence, vulnerability testing & cloud hardening labs',
      'Applied analytics with BI dashboards & SQL modeling',
      'Data center hardware, virtualization & uptime architecture',
    ],
    programmeSlugs: ['cyber-security', 'data-analytics', 'it-infrastructure-management'],
  },
  {
    id: 'futureedgex',
    name: 'FutureEdgeX',
    domain: 'Applied AI, Automation & Growth',
    roleSummary: 'Leads practitioner-taught diplomas in multi-agent AI engineering, enterprise automation, and AI-assisted digital growth.',
    deliverables: [
      'Production agentic workflows & LLM tooling sprints',
      'Business process automation for real company stacks',
      'Performance marketing, attribution & AI content systems',
    ],
    programmeSlugs: [
      'diploma-applied-ai-agent-engineering',
      'diploma-ai-automation-business',
      'diploma-ai-powered-growth-marketing',
    ],
  },
];

export const PROGRAMMES: Programme[] = [
  {
    slug: 'bcom-acca',
    title: 'B.Com + ACCA',
    shortTitle: 'B.Com + ACCA',
    directionId: 'commerce',
    directionLabel: 'Commerce & Professional Accounting',
    credentialType: 'Degree + Global Credential',
    partnerId: 'acca-team',
    partnerName: 'ACCA Team',
    intake: 180,
    duration: '3 Years',
    tuitionFee: '₹4,50,000',
    registrationFee: '₹25,000',
    imageSrc: '/src/assets/images/kerala_prog_bcom_acca_1798627383417.jpg',
    imageAlt: 'Malayali B.Com + ACCA student smiling on sunlit Calicut campus walkway',
    summary: 'Three-year undergraduate commerce degree paired with global ACCA professional qualification readiness.',
    detailOverview: 'Designed for students aiming at multinational accounting firms, Big Four advisory practices, and global finance teams. Yenepoya confers the undergraduate B.Com framework while the ACCA Team guides international accounting standards, exam strategy, and technical finance modules.',
    focusAreas: [
      'Financial Reporting & International Standards (IFRS)',
      'Management Accounting & Strategic Business Analysis',
      'Audit, Assurance & Corporate Governance',
      'Taxation, Financial Management & Business Law',
    ],
    careerRoles: ['Audit Associate', 'International Tax Analyst', 'Financial Controller Track', 'Management Accountant'],
    eligibility: '10+2 / Higher Secondary (Commerce or equivalent recognized board)',
  },
  {
    slug: 'bcom-cma',
    title: 'B.Com + CMA',
    shortTitle: 'B.Com + CMA',
    directionId: 'commerce',
    directionLabel: 'Commerce & Professional Accounting',
    credentialType: 'Degree + Global Credential',
    partnerId: 'ica',
    partnerName: 'ICA',
    intake: 120,
    duration: 'As approved',
    tuitionFee: '₹3,50,000',
    registrationFee: '₹25,000',
    imageSrc: '/src/assets/images/course_bcom_cma_1797833237470.jpg',
    imageAlt: 'B.Com + CMA student reviewing financial spreadsheets on laptop',
    summary: 'Commerce degree integrated with management accounting, cost strategy, and practical corporate finance.',
    detailOverview: 'Combines foundational commerce scholarship under Yenepoya with ICA’s industry-driven management accounting and statutory finance practice, preparing graduates for corporate FP&A, costing, and enterprise accounting desks.',
    focusAreas: [
      'Cost & Management Accounting Systems',
      'Financial Planning, Performance & Analytics',
      'Corporate Taxation, GST & Compliance',
      'Decision Analysis & Internal Controls',
    ],
    careerRoles: ['Cost & Management Analyst', 'FP&A Associate', 'Corporate Accounts Executive', 'Finance Operations Specialist'],
    eligibility: '10+2 / Higher Secondary from a recognized board',
  },
  {
    slug: 'cat',
    title: 'CAT (Certified Accounting Technician)',
    shortTitle: 'CAT',
    directionId: 'commerce',
    directionLabel: 'Commerce & Professional Accounting',
    credentialType: 'Professional Certification',
    partnerId: 'ica',
    partnerName: 'ICA',
    intake: 120,
    duration: 'As approved',
    tuitionFee: '₹1,25,000',
    registrationFee: '₹25,000',
    imageSrc: '/src/assets/images/course_cat_accounting_1797833241170.jpg',
    imageAlt: 'CAT accounting students collaborating over ledgers and spreadsheets',
    summary: 'Focused vocational accounting credential for rapid entry into GST compliance, payroll, and accounts management.',
    detailOverview: 'An intensive career-focused accounting qualification delivered at the Calicut campus in collaboration with ICA. Built for learners who want hands-on mastery over day-to-day corporate books, taxation filings, and automated accounting software.',
    focusAreas: [
      'Practical Bookkeeping & Ledger Reconciliation',
      'GST Filing, TDS & Direct Tax Workflows',
      'Payroll Processing & Statutory Compliance',
      'Enterprise Accounting Software & Audit Support',
    ],
    careerRoles: ['Accounts Executive', 'Taxation & Compliance Associate', 'Payroll Specialist', 'Audit Assistant'],
    eligibility: '10+2 / Graduates seeking practical accounting specialization',
  },
  {
    slug: 'cyber-security',
    title: 'Cyber Security',
    shortTitle: 'Cyber Security',
    directionId: 'tech-cyber',
    directionLabel: 'Technology & Cyber Security',
    credentialType: 'Industry Specialist Track',
    partnerId: 'netcraftz',
    partnerName: 'Netcraftz',
    intake: 60,
    duration: 'As approved',
    tuitionFee: '₹1,25,000',
    registrationFee: '₹15,000',
    imageSrc: '/src/assets/images/kerala_prog_cyber_security_1798627384065.jpg',
    imageAlt: 'Malayali Cyber Security student in kurti and hijab working on laptop in Kerala campus lounge',
    summary: 'Practical network defence, threat monitoring, and penetration testing labs built with Netcraftz.',
    detailOverview: 'Prepares technical learners for Security Operations Center (SOC) roles and enterprise infrastructure defence. Training moves beyond theory into live packet inspection, threat hunting, endpoint hardening, and incident triage scenarios.',
    focusAreas: [
      'Network Security & Perimeter Defence Architecture',
      'SOC Monitoring, SIEM & Incident Response',
      'Vulnerability Assessment & Ethical Penetration Testing',
      'Cloud Security Posture & Identity Governance',
    ],
    careerRoles: ['SOC Analyst (Tier 1)', 'Junior Penetration Tester', 'Information Security Analyst', 'Network Security Engineer'],
    eligibility: '10+2 (Science/Computer) or Graduates with technical aptitude',
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    shortTitle: 'Data Analytics',
    directionId: 'data-analytics',
    directionLabel: 'Data & Analytics',
    credentialType: 'Industry Specialist Track',
    partnerId: 'netcraftz',
    partnerName: 'Netcraftz',
    intake: 60,
    duration: 'As approved',
    tuitionFee: '₹1,25,000',
    registrationFee: '₹15,000',
    imageSrc: '/src/assets/images/kerala_prog_data_analytics_1798627384951.jpg',
    imageAlt: 'Malayali Data Analytics student working on laptop beside window with tropical palms',
    summary: 'Applied SQL, Python data wrangling, statistical modeling, and executive business intelligence reporting.',
    detailOverview: 'Designed with Netcraftz to train analysts who can transform raw operational datasets into clear executive decisions. Students build end-to-end reporting pipelines, clean messy datasets, and present interactive business dashboards.',
    focusAreas: [
      'Relational Databases & Advanced SQL Querying',
      'Python for Data Cleaning & Exploratory Analysis',
      'Statistical Reasoning & Forecasting Fundamentals',
      'Executive BI Dashboards & Data Storytelling',
    ],
    careerRoles: ['Data Analyst', 'Business Intelligence Developer', 'Operations Insights Analyst', 'Reporting Specialist'],
    eligibility: '10+2 / Graduates from Commerce, Science, or Engineering streams',
  },
  {
    slug: 'it-infrastructure-management',
    title: 'IT Infrastructure Management (Data Center)',
    shortTitle: 'IT Infrastructure Management',
    directionId: 'tech-cyber',
    directionLabel: 'Technology & Cyber Security',
    credentialType: 'Industry Specialist Track',
    partnerId: 'netcraftz',
    partnerName: 'Netcraftz',
    intake: 60,
    duration: 'As approved',
    tuitionFee: '₹1,25,000',
    registrationFee: '₹15,000',
    imageSrc: '/src/assets/images/kerala_prog_it_infra_1798627384659.jpg',
    imageAlt: 'Malayali IT Infrastructure student inspecting enterprise server racks in data center lab',
    summary: 'Server administration, virtualization, storage fabrics, and high-availability data center engineering.',
    detailOverview: 'Addresses the acute industry demand for infrastructure engineers managing enterprise servers, hybrid cloud racks, and 24/7 uptime environments. Conducted with Netcraftz using structured hardware, Linux, and virtualization labs.',
    focusAreas: [
      'Linux & Enterprise Server Administration',
      'Virtualization, Hypervisors & Container Hosts',
      'Data Center Networking, Storage & Backup',
      'Uptime Monitoring, Disaster Recovery & SLA Operations',
    ],
    careerRoles: ['Data Center Operations Engineer', 'Systems Administrator', 'Cloud Infrastructure Associate', 'NOC Engineer'],
    eligibility: '10+2 / Diploma or Degree holders interested in systems & cloud ops',
  },
  {
    slug: 'diploma-applied-ai-agent-engineering',
    title: 'Diploma in Applied AI & Agent Engineering',
    shortTitle: 'Applied AI & Agent Engineering',
    directionId: 'ai-growth',
    directionLabel: 'AI, Automation & Digital Growth',
    credentialType: 'Applied Diploma',
    partnerId: 'futureedgex',
    partnerName: 'FutureEdgeX',
    intake: 80,
    duration: 'As approved',
    tuitionFee: '₹1,85,000',
    registrationFee: '₹15,000',
    imageSrc: '/src/assets/images/kerala_prog_ai_agents_1798627385644.jpg',
    imageAlt: 'Malayali Applied AI student in cotton kurti building workflows in Kerala campus studio',
    summary: 'Build production LLM applications, tool-using autonomous agents, retrieval pipelines, and evaluation harnesses.',
    detailOverview: 'Co-delivered with FutureEdgeX, this flagship technical diploma trains builders to architect reliable AI systems—covering prompt engineering, retrieval-augmented generation (RAG), multi-step tool calling, guardrails, and production deployment.',
    focusAreas: [
      'Foundation Models, APIs & Structured Output Engineering',
      'Retrieval-Augmented Generation (RAG) & Vector Indexing',
      'Multi-Step Autonomous Agent Architectures & Tool Use',
      'Evaluation Harnesses, Latency & Safety Guardrails',
    ],
    careerRoles: ['Applied AI Engineer', 'AI Agent Developer', 'LLM Solutions Architect', 'AI Product Engineer'],
    eligibility: 'Graduates or final-year learners with programming / technical foundations',
  },
  {
    slug: 'diploma-ai-automation-business',
    title: 'Diploma in AI Automation & Business Implementation',
    shortTitle: 'AI Automation & Business Implementation',
    directionId: 'ai-growth',
    directionLabel: 'AI, Automation & Digital Growth',
    credentialType: 'Applied Diploma',
    partnerId: 'futureedgex',
    partnerName: 'FutureEdgeX',
    intake: 80,
    duration: 'As approved',
    tuitionFee: '₹1,85,000',
    registrationFee: '₹15,000',
    imageSrc: '/src/assets/images/course_ai_automation_1797833239419.jpg',
    imageAlt: 'AI Automation student testing workflow integrations on laptop',
    summary: 'Automate CRM, finance, support, and internal operations for businesses using low-code and AI orchestration.',
    detailOverview: 'Built for future AI operations consultants and business technologists. Delivered with FutureEdgeX, this diploma focuses on auditing real company bottlenecks and deploying reliable AI-driven workflow automations across enterprise tools.',
    focusAreas: [
      'Operational Process Mapping & ROI Scoping',
      'Workflow Orchestration, Webhooks & API Integration',
      'AI Copilots for CRM, HR, Support & Finance Teams',
      'Change Management, Security & Enterprise Rollout',
    ],
    careerRoles: ['AI Automation Consultant', 'Business Systems Integrator', 'RevOps & Workflow Engineer', 'Digital Transformation Analyst'],
    eligibility: 'Graduates or working professionals from Management, Commerce, or Tech',
  },
  {
    slug: 'diploma-ai-powered-growth-marketing',
    title: 'Diploma in AI Powered Growth and Digital Marketing',
    shortTitle: 'AI Powered Growth & Digital Marketing',
    directionId: 'ai-growth',
    directionLabel: 'AI, Automation & Digital Growth',
    credentialType: 'Applied Diploma',
    partnerId: 'futureedgex',
    partnerName: 'FutureEdgeX',
    intake: 120,
    duration: 'As approved',
    tuitionFee: '₹1,45,000',
    registrationFee: '₹15,000',
    imageSrc: '/src/assets/images/kerala_prog_ai_growth_1798627385945.jpg',
    imageAlt: 'Malayali AI Growth and Digital Marketing students collaborating in bright Calicut lounge',
    summary: 'Full-funnel performance acquisition, SEO, creative testing, and AI-accelerated campaign analytics.',
    detailOverview: 'Equips modern marketers and founders with measurable acquisition skills augmented by AI workflows. FutureEdgeX mentors guide students through live ad campaigns, conversion rate optimization, search architecture, and attribution modeling.',
    focusAreas: [
      'Performance Media (Search, Social & Paid Acquisition)',
      'Technical SEO, Content Engines & AI Creative Systems',
      'Funnel Conversion Rate Optimization & Landing Architecture',
      'Marketing Analytics, Cohort Retention & Attribution',
    ],
    careerRoles: ['Growth Marketing Specialist', 'Performance Media Strategist', 'AI Content & SEO Lead', 'Digital Acquisition Manager'],
    eligibility: '10+2 / Graduates & aspiring digital marketers or entrepreneurs',
  },
];
