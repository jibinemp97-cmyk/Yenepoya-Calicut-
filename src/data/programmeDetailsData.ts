import type { Programme } from './instituteData';

export interface SyllabusModule {
  phase: string;
  title: string;
  hours: string;
  topics: string[];
}

export interface AssessmentItem {
  component: string;
  weight: string;
  format: string;
}

export interface TechPartnerBody {
  name: string;
  category: string;
  description: string;
}

export interface FacultyProfile {
  name: string;
  role: string;
  type: 'Core Faculty' | 'Visiting Industry Expert';
  qualifications: string;
  experience: string;
  background: string;
  imageSrc: string;
  imageAlt: string;
  introVideoTitle: string;
  introVideoDuration: string;
}

export interface MediaAssetItem {
  id: string;
  kind: 'video' | 'image';
  title: string;
  subtitle: string;
  duration?: string;
  imageSrc: string;
  imageAlt: string;
  agenda?: string[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  cohortNote: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  format: string;
  description: string;
  actionType: 'download' | 'request';
}

export interface ProgrammeRichDetail {
  learningHours: string;
  deliveryMode: string;
  awardingAuthority: string;
  certificationDetails: string;
  admissionRequirements: string[];
  objectives: string[];
  syllabusModules: SyllabusModule[];
  practicalTraining: {
    title: string;
    detail: string;
  }[];
  toolsAndSoftware: string[];
  assessmentStructure: AssessmentItem[];
  examNote: string;
  introVideo: {
    title: string;
    duration: string;
    presenter: string;
    summary: string;
    posterSrc: string;
    agenda: string[];
  };
  collaborations: {
    overview: string;
    techAndCertBodies: TechPartnerBody[];
    studentBenefits: string[];
    workshopsAndSessions: string[];
  };
  internships: {
    overview: string;
    duration: string;
    structure: string;
    statusLabel: 'Facilitated · Subject to selection' | 'Structured Practical Placement · Subject to selection';
    statusNote: string;
    hostOrganisations: string[];
    liveProjects: string[];
  };
  placements: {
    overview: string;
    supportServices: string[];
    recruitingPartners: string[];
    careerPathways: {
      role: string;
      focus: string;
    }[];
    recordsNote: string;
    commitmentNote: string;
  };
  faculty: FacultyProfile[];
  marketing: {
    brochures: BrochureItem[];
    mediaGallery: MediaAssetItem[];
    testimonials: TestimonialItem[];
    approvedHighlights: {
      label: string;
      value: string;
      note: string;
    }[];
  };
  additional: {
    faqs: { question: string; answer: string }[];
    studentSupport: { title: string; description: string }[];
    differentiators: string[];
  };
}

export const SHARED_MEDIA = {
  facultyCommerceChair: '/src/assets/images/faculty_commerce_chair_1797919605405.jpg',
  facultyTechLead: '/src/assets/images/faculty_tech_lead_1797919603585.jpg',
  facultyAiDirector: '/src/assets/images/faculty_ai_director_1797919606990.jpg',
  facultyIndustryAdvisor: '/src/assets/images/faculty_industry_advisor_1797919605454.jpg',
  workshopSession: '/src/assets/images/media_workshop_session_1797919605663.jpg',
  labCollaboration: '/src/assets/images/media_lab_collaboration_1797919606656.jpg',
  campusCalicut: '/src/assets/images/campus_kozhikode_students_1797829486166.jpg',
};

const FACULTY_COMMERCE: FacultyProfile[] = [
  {
    name: 'Dr. Raghavan Nair',
    role: 'Academic Chair, Commerce & Finance',
    type: 'Core Faculty',
    qualifications: 'Ph.D. (Commerce), M.Com, UGC-NET',
    experience: '19+ years in university governance & financial accounting',
    background: 'Leads undergraduate academic standards, syllabus mapping, and research supervision for Yenepoya Calicut commerce cohorts.',
    imageSrc: SHARED_MEDIA.facultyCommerceChair,
    imageAlt: 'Portrait of Dr. Raghavan Nair, Academic Chair of Commerce and Finance',
    introVideoTitle: 'Academic Vision for Commerce & Global Finance',
    introVideoDuration: '02:45',
  },
  {
    name: 'CA Meera Krishnan',
    role: 'Senior Finance & IFRS Mentor',
    type: 'Visiting Industry Expert',
    qualifications: 'Chartered Accountant (ICAI), DipIFR',
    experience: '14+ years in statutory audit, IFRS reporting & advisory',
    background: 'Coaches students on practical financial statements, Big Four audit workflows, and exam-focused application cases.',
    imageSrc: SHARED_MEDIA.facultyIndustryAdvisor,
    imageAlt: 'Portrait of CA Meera Krishnan, Senior Finance and IFRS Mentor',
    introVideoTitle: 'Bridging B.Com Theory with Real Audit Practice',
    introVideoDuration: '03:15',
  },
  {
    name: 'Arjun Menon',
    role: 'Financial Systems & Analytics Lead',
    type: 'Visiting Industry Expert',
    qualifications: 'CMA (US), B.Com, Power BI Certified',
    experience: '10+ years in corporate FP&A and ERP finance desks',
    background: 'Facilitates hands-on ERP ledger workshops, variance dashboards, and corporate case studies.',
    imageSrc: SHARED_MEDIA.facultyTechLead,
    imageAlt: 'Portrait of Arjun Menon, Financial Systems and Analytics Lead',
    introVideoTitle: 'How Finance Teams Use Analytics Today',
    introVideoDuration: '02:20',
  },
];

const FACULTY_TECH: FacultyProfile[] = [
  {
    name: 'Prof. Karthik Subramanian',
    role: 'Programme Lead, Cyber & Infrastructure Labs',
    type: 'Core Faculty',
    qualifications: 'M.Tech (Information Security), CEH, CISSP Track',
    experience: '13+ years in SOC operations, network architecture & labs',
    background: 'Directs Netcraftz-integrated hands-on computing labs, threat triage simulations, and server administration training at Calicut.',
    imageSrc: SHARED_MEDIA.facultyTechLead,
    imageAlt: 'Portrait of Prof. Karthik Subramanian, Programme Lead for Cyber and Infrastructure Labs',
    introVideoTitle: 'Inside Our Practical Cyber & Data Center Labs',
    introVideoDuration: '03:05',
  },
  {
    name: 'Dr. Raghavan Nair',
    role: 'Dean of Academic Quality & Assessment',
    type: 'Core Faculty',
    qualifications: 'Ph.D., Senior Academic Administrator',
    experience: '19+ years in institutional assessment & accreditation',
    background: 'Oversees academic integrity, continuous lab assessment rubrics, and industry advisory reviews.',
    imageSrc: SHARED_MEDIA.facultyCommerceChair,
    imageAlt: 'Portrait of Dr. Raghavan Nair, Dean of Academic Quality',
    introVideoTitle: 'Academic Governance & Student Outcomes',
    introVideoDuration: '02:30',
  },
  {
    name: 'Ananya Varma',
    role: 'Applied Analytics & Cloud Mentor',
    type: 'Visiting Industry Expert',
    qualifications: 'M.Sc. Data Science, AWS Certified Solutions Associate',
    experience: '8+ years in enterprise BI pipelines & cloud security',
    background: 'Mentors student capstones on SQL data modeling, anomaly detection, and cloud observability.',
    imageSrc: SHARED_MEDIA.facultyAiDirector,
    imageAlt: 'Portrait of Ananya Varma, Applied Analytics and Cloud Mentor',
    introVideoTitle: 'Building Your First Production Portfolio Project',
    introVideoDuration: '02:50',
  },
];

const FACULTY_AI: FacultyProfile[] = [
  {
    name: 'Ananya Varma',
    role: 'Director, Applied AI & Growth Studio',
    type: 'Core Faculty',
    qualifications: 'M.Sc. Data Science, AI Systems Architect',
    experience: '9+ years building LLM workflows & digital growth systems',
    background: 'Leads FutureEdgeX practical sprints covering multi-agent engineering, business process automation, and AI evaluation.',
    imageSrc: SHARED_MEDIA.facultyAiDirector,
    imageAlt: 'Portrait of Ananya Varma, Director of Applied AI and Growth Studio',
    introVideoTitle: 'What You Will Ship in This Applied AI Diploma',
    introVideoDuration: '03:10',
  },
  {
    name: 'Prof. Karthik Subramanian',
    role: 'Systems Architecture & API Mentor',
    type: 'Visiting Industry Expert',
    qualifications: 'M.Tech, Cloud & Integration Specialist',
    experience: '13+ years in API security, backend orchestration & ops',
    background: 'Guides learners on reliable webhook integrations, authentication guardrails, and cloud deployment.',
    imageSrc: SHARED_MEDIA.facultyTechLead,
    imageAlt: 'Portrait of Prof. Karthik Subramanian, Systems Architecture Mentor',
    introVideoTitle: 'Designing Reliable Automation & Safe AI Systems',
    introVideoDuration: '02:40',
  },
  {
    name: 'CA Meera Krishnan',
    role: 'Business ROI & Enterprise Strategy Advisor',
    type: 'Visiting Industry Expert',
    qualifications: 'Chartered Accountant, Strategy Consultant',
    experience: '14+ years advising CFOs & digital transformation teams',
    background: 'Coaches diploma cohorts on scoping measurable business ROI, attribution, and stakeholder communication.',
    imageSrc: SHARED_MEDIA.facultyIndustryAdvisor,
    imageAlt: 'Portrait of CA Meera Krishnan, Business ROI and Strategy Advisor',
    introVideoTitle: 'Measuring Real Business Impact from AI Projects',
    introVideoDuration: '02:25',
  },
];

export const PROGRAMME_RICH_DETAILS: Record<string, ProgrammeRichDetail> = {
  'bcom-acca': {
    learningHours: '2,400+ Guided & Lab Hours',
    deliveryMode: 'Full-Time On-Campus · Calicut',
    awardingAuthority: 'Yenepoya (Deemed to be University) · ACCA Global Alignment',
    certificationDetails: 'Undergraduate B.Com degree conferred by Yenepoya (Deemed to be University) alongside structured preparation and paper-exemption readiness for the ACCA (UK) professional qualification.',
    admissionRequirements: [
      'Completion of 10+2 / Higher Secondary (CBSE, ISC, Kerala DHSE, or equivalent recognized board).',
      'Minimum qualifying aggregate as per university admissions norms; Commerce stream preferred (non-Commerce applicants receive a bridge module).',
      'Submission of academic transcripts, valid photo ID, and admissions counselling interaction.',
    ],
    objectives: [
      'Build mastery across International Financial Reporting Standards (IFRS) and consolidated corporate statements.',
      'Apply management accounting, variance analysis, and budgeting to multinational business decisions.',
      'Execute end-to-end audit planning, risk assessment, and corporate governance documentation.',
      'Develop exam fluency and ethical judgement aligned with global ACCA professional papers.',
    ],
    syllabusModules: [
      {
        phase: 'Year 1',
        title: 'Foundations of Commerce & Business Accounting',
        hours: '800 Hours',
        topics: [
          'Financial Accounting & Double-Entry Reporting Systems',
          'Business & Technology Environment (BT Alignment)',
          'Management Accounting Fundamentals & Costing',
          'Business Law, Corporate Governance & Communication',
          'Spreadsheet Modeling & Accounting Software Lab',
        ],
      },
      {
        phase: 'Year 2',
        title: 'Applied Skills, Tax & Audit Architecture',
        hours: '800 Hours',
        topics: [
          'Financial Reporting (FR) & IFRS Standards Application',
          'Performance Management (PM) & Decision Techniques',
          'Audit & Assurance (AA) Risk Procedures',
          'Direct & Indirect Taxation (GST & International Tax Basics)',
          'Financial Management (FM) & Capital Budgeting',
        ],
      },
      {
        phase: 'Year 3',
        title: 'Strategic Professional Readiness & Capstone',
        hours: '800 Hours',
        topics: [
          'Strategic Business Reporting (SBR) Case Workshops',
          'Strategic Business Leader (SBL) Governance & Risk',
          'Advanced Financial & Audit Simulation Electives',
          'Industry Dissertation / Live Audit Case Study',
          'Global Placement Readiness & Mock CBE Assessments',
        ],
      },
    ],
    practicalTraining: [
      {
        title: 'Computer-Based Exam (CBE) Lab Drills',
        detail: 'Weekly timed simulations mirroring the official ACCA CBE spreadsheet and word-processing workspace.',
      },
      {
        title: 'IFRS Annual Report Teardowns',
        detail: 'Group analysis of real listed-company annual reports across Indian, GCC, and UK jurisdictions.',
      },
      {
        title: 'Corporate Audit Simulation Capstone',
        detail: 'Final-year audit working paper pack, internal control walkthrough, and partner-style viva defence.',
      },
    ],
    toolsAndSoftware: ['Advanced Excel & Financial Modeling', 'TallyPrime', 'SAP / ERP Ledger Basics', 'Power BI for Finance', 'ACCA CBE Practice Platform', 'Zoho Books'],
    assessmentStructure: [
      { component: 'Continuous Internal Assessment', weight: '30%', format: 'Case memos, class quizzes, ERP lab evaluations' },
      { component: 'Semester University Examinations', weight: '50%', format: 'Written & analytical exams under Yenepoya norms' },
      { component: 'Practical Projects & Mock CBEs', weight: '20%', format: 'Simulated audit file, capstone viva & CBE mocks' },
    ],
    examNote: 'External ACCA global paper registrations, exemptions, and exam sitting fees are governed directly by ACCA (UK) and communicated transparently during admissions counselling.',
    introVideo: {
      title: 'B.Com + ACCA at Yenepoya Calicut — Programme Walkthrough',
      duration: '03:40',
      presenter: 'Dr. Raghavan Nair & CA Meera Krishnan',
      summary: 'Explore how the three-year B.Com degree integrates global ACCA papers, lab-based financial modeling, and career mentorship at our Calicut campus.',
      posterSrc: '/src/assets/images/dir_commerce_accounting_1797829487751.jpg',
      agenda: [
        'Degree + ACCA paper exemption structure explained',
        'A week inside the Calicut commerce & CBE lab',
        'Big Four & GCC finance career pathways',
        'Admissions timeline for the 2027 intake',
      ],
    },
    collaborations: {
      overview: 'Delivered jointly by Yenepoya (Deemed to be University) as the academic home and the specialist ACCA Team handling global qualification readiness, IFRS mentorship, and professional exam strategy.',
      techAndCertBodies: [
        { name: 'ACCA Global Curriculum Alignment', category: 'Professional Body', description: 'Coursework mapped to internationally recognized accounting, audit, and ethics standards.' },
        { name: 'ERP & Spreadsheet Training Stack', category: 'Technology Ecosystem', description: 'Hands-on exposure to modern cloud bookkeeping, GST compliance, and reporting dashboards.' },
      ],
      studentBenefits: [
        'Dual-track timeline allowing learners to prepare for global papers alongside graduation.',
        'Regular mentorship from practicing Chartered Accountants and ACCA-qualified trainers.',
        'Structured exemption documentation guidance and CBE exam mock reviews.',
      ],
      workshopsAndSessions: [
        'Quarterly IFRS & Ind-AS convergence clinics',
        'Big Four audit simulation & case-study bootcamps',
        'Executive communication and GCC finance market guest lectures',
      ],
    },
    internships: {
      overview: 'Learners are encouraged to complete structured finance and audit internships during the semester breaks between Years 2 and 3 to gain verifiable practical experience.',
      duration: '8–12 Weeks (Cumulative across Summer / Final Semester)',
      structure: 'Guided mentorship by a faculty supervisor and industry mentor, culminating in a structured internship report and viva review.',
      statusLabel: 'Facilitated · Subject to selection',
      statusNote: 'Internships are actively facilitated through Yenepoya’s placement cell and partner networks; final placement into host firms is subject to student interviews and eligibility.',
      hostOrganisations: ['Mid-tier Chartered Accountancy Practices', 'Shared Service Centers (Finance & R2R)', 'Regional Corporate Accounts Departments', 'Tax Advisory & Compliance Consultancies'],
      liveProjects: [
        'Sample statutory audit checklist & ledger vouching',
        'Monthly financial close & bank reconciliation pack',
        'Consolidated IFRS disclosure comparison project',
      ],
    },
    placements: {
      overview: 'Dedicated career guidance combines technical finance preparation with soft-skills readiness for global capability centers, Big Four advisory practices, and Indian corporate finance teams.',
      supportServices: [
        'Resume & LinkedIn profile structuring tailored to finance & audit desks',
        'Mock technical interviews covering IFRS, taxation, and costing scenarios',
        'Employer outreach through Yenepoya Calicut’s placement cell & ACCA Team network',
        'Pre-placement aptitude and Excel modeling assessments',
      ],
      recruitingPartners: ['Global Audit & Advisory Firms', 'Multinational Shared Service Centers', 'Private Banking & Wealth Desks', 'GCC Corporate Finance Groups', 'Listed Indian Enterprises', 'Tax & Risk Consultancies'],
      careerPathways: [
        { role: 'Audit Associate', focus: 'External & internal audit engagements' },
        { role: 'International Tax Analyst', focus: 'Cross-border compliance & advisory' },
        { role: 'Financial Controller Track', focus: 'Reporting, close & statutory governance' },
        { role: 'Management Accountant', focus: 'FP&A, budgeting & strategic finance' },
      ],
      recordsNote: 'As 2027 is the inaugural cohort at the Calicut campus, campus-specific placement records will be published upon graduation of the first batch. Curriculum benchmarks reflect established partner-track outcomes.',
      commitmentNote: 'Yenepoya and the ACCA Team provide structured placement assistance, interview scheduling, and mentorship. Job offers remain subject to individual academic standing and employer selection.',
    },
    faculty: FACULTY_COMMERCE,
    marketing: {
      brochures: [
        {
          id: 'bcom-acca-factsheet',
          title: 'B.Com + ACCA Programme Fact Sheet',
          format: 'Printable Brochure · HTML',
          description: 'Complete snapshot of fee schedule, 180-seat intake, eligibility, syllabus roadmap, and partner roles.',
          actionType: 'download',
        },
        {
          id: 'bcom-acca-full-pack',
          title: 'Official 2027 Admissions & Fee Breakdown Pack',
          format: 'Advisor Delivery · PDF',
          description: 'Detailed semester-wise payment guidance, ACCA external fee schedule, and hostel/campus overview.',
          actionType: 'request',
        },
      ],
      mediaGallery: [
        {
          id: 'acca-vid-workshop',
          kind: 'video',
          title: 'IFRS Case Study & Finance Clinic',
          subtitle: 'Workshop Preview · Calicut Seminar Room',
          duration: '01:55',
          imageSrc: SHARED_MEDIA.workshopSession,
          imageAlt: 'Students participating in an IFRS finance workshop with mentor',
          agenda: ['Live annual report breakdown', 'Team ratio analysis exercise', 'Faculty feedback & Q&A'],
        },
        {
          id: 'acca-img-lab',
          kind: 'image',
          title: 'Financial Modeling & CBE Lab',
          subtitle: 'Collaborative spreadsheet and reporting session',
          imageSrc: SHARED_MEDIA.labCollaboration,
          imageAlt: 'Faculty guiding students over financial charts on laptop',
        },
        {
          id: 'acca-img-campus',
          kind: 'image',
          title: 'Calicut Campus Learning Commons',
          subtitle: 'Dedicated study spaces for 2027 cohorts',
          imageSrc: SHARED_MEDIA.campusCalicut,
          imageAlt: 'Yenepoya Calicut campus students walking outdoors',
        },
      ],
      testimonials: [
        {
          quote: 'Pairing our undergraduate commerce modules with timed CBE lab drills removed the guesswork before professional exams. Reviewing real annual reports made IFRS click immediately.',
          name: 'Fathima Nizar',
          role: 'ACCA-Aligned Finance Graduate',
          cohortNote: 'Representative Partner-Track Learner',
        },
        {
          quote: 'Having practicing CAs review our Excel models and mock audit files gave me the confidence to handle technical interviews with multinational shared service teams.',
          name: 'Muhammed Ashiq',
          role: 'Junior Audit Associate',
          cohortNote: 'Representative Partner-Track Learner',
        },
      ],
      approvedHighlights: [
        { label: 'Approved Intake', value: '180 Seats', note: '2027 Calicut Cohort' },
        { label: 'Programme Fee', value: '₹4,50,000', note: '₹25,000 Registration' },
        { label: 'Duration', value: '3 Years', note: 'Full-time On-campus' },
        { label: 'Partner Support', value: 'ACCA Team', note: 'Global Finance Track' },
      ],
    },
    additional: {
      faqs: [
        {
          question: 'Can students from non-Commerce 10+2 streams apply for B.Com + ACCA?',
          answer: 'Yes. Science and Humanities 10+2 students meeting university eligibility may apply and complete an introductory accounting bridge module during Semester 1.',
        },
        {
          question: 'Are ACCA UK registration and exam fees included in ₹4,50,000?',
          answer: 'The ₹4,50,000 fee covers university tuition and integrated coaching support. External ACCA UK registration, exemption, and exam sitting fees are payable separately to ACCA.',
        },
        {
          question: 'How does the paper exemption guidance work?',
          answer: 'Academic advisors assist eligible students with mapping completed B.Com coursework against ACCA exemption rules prior to registering for professional-level papers.',
        },
        {
          question: 'Is hostel accommodation available near the Calicut campus?',
          answer: 'Our admissions desk shares verified student housing and transit options around Calicut during your counselling session.',
        },
      ],
      studentSupport: [
        { title: '1-on-1 Academic Mentoring', description: 'Assigned faculty mentor tracking semester attendance, paper readiness, and exam strategy.' },
        { title: 'Bridge & Doubt-Clearing Clinics', description: 'Weekly small-group sessions for accounting fundamentals and quantitative finance topics.' },
        { title: 'Career & Exam Counselling', description: 'Structured guidance on selecting electives, scheduling ACCA papers, and internship timing.' },
      ],
      differentiators: [
        'Combines Yenepoya (Deemed to be University) degree credibility with specialist ACCA Team exam preparation.',
        'Dedicated CBE lab workflow training from Year 1 rather than late-stage exam cramming.',
        'Built specifically for Calicut and Malabar students targeting Indian, UK, and GCC finance careers.',
      ],
    },
  },
};

function buildDefaultDetail(prog: Programme): ProgrammeRichDetail {
  const isCommerce = prog.directionId === 'commerce';
  const isTech = prog.directionId === 'tech-cyber' || prog.directionId === 'data-analytics';
  const isCyber = prog.slug === 'cyber-security';
  const isData = prog.slug === 'data-analytics';
  const isInfra = prog.slug === 'it-infrastructure-management';
  const isAgent = prog.slug === 'diploma-applied-ai-agent-engineering';
  const isAuto = prog.slug === 'diploma-ai-automation-business';
  const isGrowth = prog.slug === 'diploma-ai-powered-growth-marketing';

  const faculty = isCommerce ? FACULTY_COMMERCE : isTech ? FACULTY_TECH : FACULTY_AI;

  const toolsBySlug: Record<string, string[]> = {
    'bcom-cma': ['Advanced Excel & FP&A Modeling', 'TallyPrime', 'GST & TDS Compliance Suites', 'Power BI Dashboards', 'SAP ERP Costing Basics', 'Zoho Books'],
    cat: ['TallyPrime & Automated Ledgers', 'GST Portal Simulation', 'TDS & E-Filing Tools', 'Payroll Management Software', 'Microsoft Excel', 'Zoho Books'],
    'cyber-security': ['Wireshark', 'Nmap', 'Burp Suite', 'Splunk / Open-Source SIEM', 'Kali Linux', 'Cloud IAM & Hardening Consoles'],
    'data-analytics': ['PostgreSQL & SQL', 'Python (Pandas, NumPy)', 'Microsoft Power BI', 'Tableau Fundamentals', 'Advanced Excel', 'Jupyter Notebooks'],
    'it-infrastructure-management': ['Linux Server (Ubuntu / RHEL)', 'VMware & Virtualization Labs', 'Docker Basics', 'Enterprise Storage & NAS', 'Nagios / Grafana Monitoring', 'Active Directory'],
    'diploma-applied-ai-agent-engineering': ['Python & TypeScript APIs', 'LLM Prompt & Structured Output SDKs', 'Vector Databases & RAG', 'Multi-Agent Tool Frameworks', 'Evaluation Harnesses', 'Git & Cloud Deployment'],
    'diploma-ai-automation-business': ['n8n / Make Workflow Engines', 'REST APIs & Webhooks', 'CRM & ERP AI Copilots', 'Automated Reporting Pipelines', 'Document Extraction Tools', 'Prompt Governance'],
    'diploma-ai-powered-growth-marketing': ['Google Ads & Search Console', 'Meta Ads Manager', 'GA4 & Looker Studio', 'AI Creative & Copy Workflows', 'Technical SEO Crawlers', 'Landing Page CRO Tools'],
  };

  const hoursBySlug: Record<string, string> = {
    'bcom-cma': '2,200+ Guided & Lab Hours',
    cat: '650+ Intensive Lab & Practical Hours',
    'cyber-security': '720+ Lab & Simulation Hours',
    'data-analytics': '680+ Guided Project Hours',
    'it-infrastructure-management': '720+ Hardware & Server Lab Hours',
    'diploma-applied-ai-agent-engineering': '800+ Studio & Build Hours',
    'diploma-ai-automation-business': '750+ Applied Implementation Hours',
    'diploma-ai-powered-growth-marketing': '650+ Campaign & Analytics Hours',
  };

  const phaseLabels = isCommerce && prog.slug === 'bcom-cma'
    ? ['Year 1', 'Year 2', 'Year 3']
    : ['Phase 1', 'Phase 2', 'Phase 3'];

  const syllabusModules: SyllabusModule[] = [
    {
      phase: phaseLabels[0],
      title: 'Core Foundations & Applied Concepts',
      hours: isCommerce && prog.slug === 'bcom-cma' ? '720 Hours' : '220 Hours',
      topics: [
        prog.focusAreas[0],
        `Industry fundamentals & workflow orientation with ${prog.partnerName}`,
        'Core tooling setup, standards & lab etiquette',
        'Structured foundation assignments & peer reviews',
      ],
    },
    {
      phase: phaseLabels[1],
      title: 'Systems Practice & Real-World Implementation',
      hours: isCommerce && prog.slug === 'bcom-cma' ? '740 Hours' : '240 Hours',
      topics: [
        prog.focusAreas[1],
        prog.focusAreas[2],
        'Guided simulation sprints modeled on workplace briefs',
        'Mid-programme practical audit & mentor feedback',
      ],
    },
    {
      phase: phaseLabels[2],
      title: 'Capstone Execution & Career Readiness',
      hours: isCommerce && prog.slug === 'bcom-cma' ? '740 Hours' : '220 Hours',
      topics: [
        prog.focusAreas[3],
        'End-to-end portfolio capstone evaluated by practitioners',
        'Documentation, executive presentation & viva defence',
        'Mock interviews, resume clinic & employer readiness',
      ],
    },
  ];

  const certDesc =
    prog.credentialType === 'Degree + Global Credential'
      ? `Undergraduate degree framework conferred by Yenepoya (Deemed to be University), paired with structured professional qualification preparation delivered alongside ${prog.partnerName}.`
      : `Jointly structured ${prog.credentialType.toLowerCase()} issued under the academic framework of Yenepoya (Deemed to be University) with applied competency endorsement from ${prog.partnerName}.`;

  const hostEcosystem = isCommerce
    ? ['Chartered Accountancy & Tax Advisory Practices', 'Corporate Accounts & Treasury Teams', 'Shared Service Finance Centers', 'Audit & Statutory Compliance Firms']
    : isCyber
    ? ['Security Operations Centers (SOC)', 'IT Services & Managed Security Providers', 'Banking & FinTech Infosec Teams', 'Enterprise Network Consultancies']
    : isData
    ? ['Business Intelligence & Analytics Teams', 'Retail & E-Commerce Operations Desks', 'Healthcare & Logistics Data Units', 'IT Consulting & Reporting Practices']
    : isInfra
    ? ['Enterprise Data Centers & Colocation Facilities', 'Cloud Managed Service Providers', 'Hospital & University IT Networks', 'Telecom & Systems Integration Firms']
    : ['SaaS & Product Engineering Startups', 'Digital Transformation Consultancies', 'Performance Marketing & Growth Agencies', 'AI Operations & Automation Desks'];

  const recruitingSectors = isCommerce
    ? ['Corporate Finance & Costing Desks', 'Accounting & Tax Advisory Firms', 'BFSI & Shared Services', 'Manufacturing Cost Teams', 'Retail & Logistics Finance', 'Audit & Assurance Practices']
    : isTech
    ? ['IT Services & Consulting', 'Enterprise SOC & NOC Teams', 'Cloud & Data Center Operators', 'FinTech & Banking Technology', 'Analytics & BI Practices', 'Healthcare IT Systems']
    : ['Applied AI & Software Teams', 'Digital & Growth Agencies', 'E-Commerce & D2C Brands', 'RevOps & Automation Consultancies', 'SaaS Product Companies', 'Enterprise Innovation Units'];

  const sampleQuote = isAgent
    ? 'Shipping real tool-calling agents and writing proper evaluation checks completely changed how I approach engineering interviews.'
    : isAuto
    ? 'Instead of memorizing slides, we audited real business bottlenecks and built live CRM and finance automations from scratch.'
    : isGrowth
    ? 'Combining performance ads, technical SEO, and AI creative testing helped me build a portfolio with measurable campaign case studies.'
    : isCyber
    ? 'Running packet inspection and triage drills inside the Netcraftz lab made SOC operations feel concrete from month one.'
    : isData
    ? 'Moving from messy raw spreadsheets to automated SQL pipelines and executive Power BI dashboards gave me real analyst confidence.'
    : isInfra
    ? 'Hands-on Linux administration, virtualization, and backup drills bridged the gap between classroom theory and data center uptime work.'
    : 'Practicing live ledgers, statutory GST filings, and management costing scenarios built immediate job readiness.';

  return {
    learningHours: hoursBySlug[prog.slug] ?? '680+ Guided & Practical Hours',
    deliveryMode: 'Full-Time On-Campus · Calicut',
    awardingAuthority: `Yenepoya (Deemed to be University) · Partnered with ${prog.partnerName}`,
    certificationDetails: certDesc,
    admissionRequirements: [
      prog.eligibility,
      'Completed admissions enquiry form and verified academic transcripts.',
      'Valid government photo identification and counselling interaction with the Calicut admissions team.',
    ],
    objectives: [
      `Master core foundations in ${prog.focusAreas[0].toLowerCase()}.`,
      `Apply industry workflows covering ${prog.focusAreas[1].toLowerCase()}.`,
      `Execute hands-on problem solving in ${prog.focusAreas[2].toLowerCase()}.`,
      `Deliver a portfolio-ready capstone demonstrating ${prog.focusAreas[3].toLowerCase()}.`,
    ],
    syllabusModules,
    practicalTraining: [
      {
        title: 'Guided Lab & Studio Sprints',
        detail: `Weekly practitioner-led sessions applying ${prog.partnerName} workflows directly on real tools and environments.`,
      },
      {
        title: 'Industry Brief Simulations',
        detail: 'Structured team assignments replicating day-to-day deliverables expected in target entry-level roles.',
      },
      {
        title: 'Evaluated Portfolio Capstone',
        detail: 'Final applied project reviewed jointly by Yenepoya academic faculty and industry mentors.',
      },
    ],
    toolsAndSoftware: toolsBySlug[prog.slug] ?? ['Industry-Standard Software Suites', 'Analytics & Reporting Tools', 'Collaborative Cloud Workspaces'],
    assessmentStructure: [
      { component: 'Continuous Practical Lab Work', weight: '35%', format: 'Weekly lab exercises, tool fluency checks & sprints' },
      { component: 'Academic & Conceptual Evaluation', weight: '35%', format: 'Module tests, written analysis & viva reviews' },
      { component: 'Capstone Project & Portfolio', weight: '30%', format: 'End-to-end deliverable reviewed by partner mentors' },
    ],
    examNote: 'Final examination schedules and any optional third-party certification exam fees are shared clearly during counselling before enrolment.',
    introVideo: {
      title: `${prog.shortTitle} — Programme Walkthrough & Lab Preview`,
      duration: '03:15',
      presenter: `${faculty[0].name} · ${prog.partnerName} Lead`,
      summary: `Discover how ${prog.shortTitle} blends Yenepoya’s Calicut campus environment with practical ${prog.partnerName} mentorship, lab projects, and career readiness.`,
      posterSrc: prog.imageSrc,
      agenda: [
        'Curriculum phases and total learning hours',
        `Tools, labs & live projects led by ${prog.partnerName}`,
        'Internship structure & target hiring roles',
        'Fee schedule and 2027 admissions steps',
      ],
    },
    collaborations: {
      overview: `${prog.shortTitle} is academically anchored at Yenepoya (Deemed to be University), Calicut, with domain-specific training, tooling, and practitioner mentorship co-delivered by ${prog.partnerName}.`,
      techAndCertBodies: [
        { name: `${prog.partnerName} Specialist Track`, category: 'Learning Partner', description: `Delivers applied curriculum sprints, mentor reviews, and domain-aligned lab assessments for ${prog.shortTitle}.` },
        { name: 'Yenepoya Academic Framework', category: 'Academic Authority', description: 'Governs credit structure, campus quality assurance, assessments, and institutional certification.' },
      ],
      studentBenefits: [
        'Continuously updated practical modules aligned to current employer expectations.',
        `Direct review sessions and masterclasses from ${prog.partnerName} practitioners.`,
        'Portfolio-grade work samples built throughout the programme rather than theory-only notes.',
      ],
      workshopsAndSessions: [
        `Monthly practitioner clinics led by ${prog.partnerName} mentors`,
        'Live problem-solving hackathons / case competitions on campus',
        'Industry guest talks focusing on Kerala, India & GCC career trends',
      ],
    },
    internships: {
      overview: `Students gain structured workplace readiness through live simulated briefs followed by facilitated internship opportunities aligned to ${prog.directionLabel}.`,
      duration: isCommerce && prog.slug === 'bcom-cma' ? '8–12 Weeks (Semester Breaks)' : '4–8 Weeks / Live Capstone Immersion',
      structure: 'Mentor-guided scope, weekly deliverable check-ins, and a final evaluation log reviewed by both academic and industry supervisors.',
      statusLabel: 'Facilitated · Subject to selection',
      statusNote: 'Yenepoya and partner teams actively facilitate internship referrals and preparation; selection into external organisations depends on interviews, attendance, and project performance.',
      hostOrganisations: hostEcosystem,
      liveProjects: [
        `Applied ${prog.focusAreas[0].split('&')[0].trim()} brief`,
        'Team workflow implementation & stakeholder reporting deck',
        'Capstone review simulating real client or manager sign-off',
      ],
    },
    placements: {
      overview: `Every phase of ${prog.shortTitle} builds directly toward verifiable job skills, supported by Yenepoya’s placement desk and ${prog.partnerName} career preparation sessions.`,
      supportServices: [
        'Role-specific portfolio, GitHub/work-sample, or resume review clinics',
        'Technical and behavioral mock interviews with practitioner feedback',
        'Hiring-drive coordination across regional and national employer networks',
        'Career mapping for both salaried roles and independent consulting/freelance paths',
      ],
      recruitingPartners: recruitingSectors,
      careerPathways: prog.careerRoles.map((role) => ({
        role,
        focus: `Applied execution across ${prog.directionLabel.toLowerCase()}`,
      })),
      recordsNote: 'Because 2027 marks the inaugural cohort at the Calicut campus, batch-specific placement statistics will be published upon graduation of our first cohort.',
      commitmentNote: 'Yenepoya and its learning partners provide dedicated placement assistance, interview preparation, and employer introductions. Final hiring offers depend on student competency and employer selection.',
    },
    faculty,
    marketing: {
      brochures: [
        {
          id: `${prog.slug}-factsheet`,
          title: `${prog.shortTitle} Programme Fact Sheet`,
          format: 'Printable Brochure · HTML',
          description: `Overview of ${prog.intake}-seat intake, ${prog.tuitionFee} fee structure, syllabus phases, and career pathways.`,
          actionType: 'download',
        },
        {
          id: `${prog.slug}-brochure-pack`,
          title: 'Full 2027 Admissions Presentation & Fee Guide',
          format: 'Advisor Delivery · PDF',
          description: 'Request the complete presentation deck, semester payment schedule, and campus visit guide.',
          actionType: 'request',
        },
      ],
      mediaGallery: [
        {
          id: `${prog.slug}-vid-workshop`,
          kind: 'video',
          title: `${prog.partnerName} Practical Workshop Highlight`,
          subtitle: 'Interactive Seminar · Calicut Campus',
          duration: '02:05',
          imageSrc: SHARED_MEDIA.workshopSession,
          imageAlt: `Students participating in a practical workshop for ${prog.shortTitle}`,
          agenda: ['Mentor walkthrough of real workplace briefs', 'Collaborative team exercise', 'Live review & Q&A'],
        },
        {
          id: `${prog.slug}-img-lab`,
          kind: 'image',
          title: 'Hands-On Mentoring & Lab Studio',
          subtitle: 'Guided small-group practical sessions',
          imageSrc: SHARED_MEDIA.labCollaboration,
          imageAlt: `Faculty mentor guiding students in the ${prog.shortTitle} lab`,
        },
        {
          id: `${prog.slug}-img-campus`,
          kind: 'image',
          title: 'Yenepoya Calicut Campus Life',
          subtitle: 'Collaborative spaces built for 2027 learners',
          imageSrc: SHARED_MEDIA.campusCalicut,
          imageAlt: 'Students walking together at the Yenepoya Calicut campus',
        },
      ],
      testimonials: [
        {
          quote: sampleQuote,
          name: isCommerce ? 'Roshni Menon' : isTech ? 'Vishnu Prasad' : 'Aisha Rahman',
          role: `${prog.careerRoles[0]} Track`,
          cohortNote: 'Representative Partner-Track Learner',
        },
        {
          quote: `The combination of Yenepoya’s academic structure and direct practitioner feedback from ${prog.partnerName} made every project feel relevant to real employers.`,
          name: isCommerce ? 'Nihal K.' : isTech ? 'Sreya Mohan' : 'Adil Shareef',
          role: `${prog.careerRoles[1] ?? prog.careerRoles[0]} Track`,
          cohortNote: 'Representative Partner-Track Learner',
        },
      ],
      approvedHighlights: [
        { label: 'Approved Intake', value: `${prog.intake} Seats`, note: '2027 Calicut Cohort' },
        { label: 'Programme Fee', value: prog.tuitionFee, note: `${prog.registrationFee} Registration` },
        { label: 'Duration', value: prog.duration, note: 'On-campus Delivery' },
        { label: 'Learning Partner', value: prog.partnerName, note: prog.credentialType },
      ],
    },
    additional: {
      faqs: [
        {
          question: `What is the exact fee structure for ${prog.shortTitle}?`,
          answer: `The approved programme fee is ${prog.tuitionFee} with a registration fee of ${prog.registrationFee}. Speak with our Calicut admissions advisor for installment timelines.`,
        },
        {
          question: `How many seats are available for ${prog.shortTitle} in 2027?`,
          answer: `The approved intake for the Calicut campus cohort is ${prog.intake} seats. Early enquiry is recommended for priority counselling.`,
        },
        {
          question: 'Do I need prior industry experience before joining?',
          answer: `Check the eligibility summary: ${prog.eligibility}. Core concepts are taught progressively with structured lab mentoring from day one.`,
        },
        {
          question: 'How are practical sessions and projects evaluated?',
          answer: 'Students are assessed continuously through weekly lab assignments, applied module checks, and a final portfolio capstone reviewed by faculty and industry mentors.',
        },
      ],
      studentSupport: [
        { title: 'Dedicated Faculty Mentoring', description: 'Regular 1-on-1 check-ins covering academic progress, skill gaps, and project milestones.' },
        { title: 'Doubt-Clearing & Peer Clinics', description: 'Scheduled lab support hours to reinforce core tools, frameworks, and foundational concepts.' },
        { title: 'Career & Interview Guidance', description: 'Portfolio reviews, mock interviews, and pathway counselling aligned to target hiring roles.' },
      ],
      differentiators: [
        `Anchored by Yenepoya (Deemed to be University) with applied industry delivery from ${prog.partnerName}.`,
        'High-touch Calicut campus labs emphasizing demonstrable portfolios over rote memorization.',
        'Transparent fee schedule, approved intake limits, and honest placement facilitation commitments.',
      ],
    },
  };
}

export function getProgrammeRichDetail(programme: Programme): ProgrammeRichDetail {
  return PROGRAMME_RICH_DETAILS[programme.slug] ?? buildDefaultDetail(programme);
}

export function downloadProgrammeFactSheet(programme: Programme, detail: ProgrammeRichDetail) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${programme.title} — Yenepoya Calicut Fact Sheet</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0B2A4A; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0 0 6px; font-size: 28px; }
  h2 { margin-top: 28px; font-size: 16px; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; }
  .meta { color: #475569; font-size: 13px; margin-bottom: 20px; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px; }
  td, th { border-bottom: 1px solid #e2e8f0; padding: 8px 6px; text-align: left; }
  ul { padding-left: 20px; }
  .note { margin-top: 28px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px; }
</style>
</head>
<body>
  <div class="meta">Yenepoya (Deemed to be University) · Calicut, Kerala · Admissions 2027</div>
  <h1>${programme.title}</h1>
  <p>${programme.detailOverview}</p>
  <h2>Key Specifications</h2>
  <table>
    <tr><th>Academic Home</th><td>Yenepoya Calicut</td></tr>
    <tr><th>Learning Partner</th><td>${programme.partnerName}</td></tr>
    <tr><th>Credential Type</th><td>${programme.credentialType}</td></tr>
    <tr><th>Duration</th><td>${programme.duration} (${detail.learningHours})</td></tr>
    <tr><th>Approved Intake</th><td>${programme.intake} Seats</td></tr>
    <tr><th>Programme Fee</th><td>${programme.tuitionFee} (Registration: ${programme.registrationFee})</td></tr>
    <tr><th>Eligibility</th><td>${programme.eligibility}</td></tr>
  </table>
  <h2>Syllabus Overview</h2>
  ${detail.syllabusModules
    .map(
      (m) => `<h3>${m.phase}: ${m.title} (${m.hours})</h3><ul>${m.topics.map((t) => `<li>${t}</li>`).join('')}</ul>`
    )
    .join('')}
  <h2>Tools &amp; Software Covered</h2>
  <p>${detail.toolsAndSoftware.join(' · ')}</p>
  <h2>Target Career Roles</h2>
  <p>${programme.careerRoles.join(' · ')}</p>
  <div class="note">
    This summary sheet is generated from Yenepoya Calicut's Admissions 2027 portal. Speak with an admissions advisor for official schedules and seat confirmation.
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${programme.slug}-yenepoya-calicut-factsheet.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
