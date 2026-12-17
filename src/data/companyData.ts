export interface PlatformModule {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  capabilities: string[];
}

export interface TechArea {
  area: string;
  technologies: string[];
}

export interface TimelinePhase {
  phase: string;
  title: string;
  duration: string;
  months: string;
}

export interface BudgetItem {
  no: number;
  component: string;
  budgetCr: number;
  display: string;
}

export interface PaymentMilestone {
  milestone: string;
  percentage: number;
  amount: string;
}

export interface TeamRole {
  role: string;
  count: number;
}

export const COMPANY_INFO = {
  name: 'DJ SOFT TECH PRIVATE LIMITED',
  shortName: 'DJ Soft Tech',
  tagline: 'Innovating Today... Transforming Tomorrow...',
  type: 'Private Limited',
  city: 'Hyderabad',
  state: 'Telangana',
  country: 'India',
  address:
    'Midtown Building, Road No. 1, Opp. Jalgam Vengal Rao Park, Mothi Nagar, Dwarakapuri, Banjara Hills, Hyderabad, Telangana, India',
  targetMarket: 'United States of America',
  projectTitle: 'AI-Powered Enterprise Management & Digital Transformation Platform',
  projectValue: '₹40,00,00,000',
  projectValueShort: '₹40 Cr',
  implementationPeriod: '12 Months',
  proposalYear: '2026',
  authorisedCapital: '₹25,00,000',
  paidUpCapital: '₹1,00,000',
  directors: [
    { name: 'Muttana Nagaraju', shares: '3,334', sharePct: '33.34%' },
    { name: 'TV Anudeep', shares: '3,333', sharePct: '33.33%' },
    { name: 'S. Chandra Shekhar', shares: '3,333', sharePct: '33.33%' },
  ],
};

export const OBJECTIVES: string[] = [
  'Develop advanced enterprise management software.',
  'Integrate artificial intelligence into business operations.',
  'Provide secure cloud-based business applications.',
  'Automate financial and administrative workflows.',
  'Develop real-time business intelligence dashboards.',
  'Integrate third-party applications through APIs.',
  'Provide mobile and web-based access.',
  'Establish scalable technology infrastructure for US customers.',
];

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'erp',
    code: 'Module A',
    title: 'Enterprise Resource Planning (ERP)',
    shortTitle: 'Enterprise ERP',
    summary:
      'Unified operational backbone for US enterprises covering finance, inventory, procurement, and workforce operations.',
    capabilities: [
      'Financial management',
      'Inventory management',
      'Procurement management',
      'Employee management',
      'Business operations',
      'Automated reporting',
    ],
  },
  {
    id: 'ai',
    code: 'Module B',
    title: 'Artificial Intelligence',
    shortTitle: 'Applied AI',
    summary:
      'Production-grade AI assistants, predictive forecasting, and automated document intelligence built into core workflows.',
    capabilities: [
      'AI-powered business assistant',
      'Predictive analytics',
      'Automated document processing',
      'Intelligent workflow automation',
      'Business forecasting',
      'AI-based customer support',
    ],
  },
  {
    id: 'crm',
    code: 'Module C',
    title: 'Customer Relationship Management (CRM)',
    shortTitle: 'Enterprise CRM',
    summary:
      'End-to-end customer lifecycle management, sales pipeline visibility, and automated revenue operations.',
    capabilities: [
      'Customer database',
      'Lead management',
      'Sales pipeline',
      'Customer communication',
      'Marketing automation',
      'Customer performance analytics',
    ],
  },
  {
    id: 'cloud',
    code: 'Module D',
    title: 'Cloud Computing',
    shortTitle: 'Cloud Infrastructure',
    summary:
      'Resilient multi-region cloud hosting, automated disaster recovery, and elastic scaling on AWS and Microsoft Azure.',
    capabilities: [
      'Cloud infrastructure',
      'Data storage',
      'Application hosting',
      'Backup and recovery',
      'Server monitoring',
      'Scalable deployment',
    ],
  },
  {
    id: 'security',
    code: 'Module E',
    title: 'Cybersecurity & Compliance',
    shortTitle: 'Cybersecurity',
    summary:
      'Zero-trust access controls, end-to-end encryption, continuous vulnerability assessment, and US audit readiness.',
    capabilities: [
      'Multi-factor authentication',
      'Role-based access control',
      'Data encryption',
      'Security monitoring',
      'Vulnerability assessment',
      'Incident response procedures',
    ],
  },
  {
    id: 'mobile',
    code: 'Module F',
    title: 'Mobile Applications',
    shortTitle: 'Mobile Suite',
    summary:
      'Native-grade Android and iOS applications delivering executive, employee, and customer portals with real-time alerts.',
    capabilities: [
      'Android application',
      'iOS application',
      'Employee dashboard',
      'Management dashboard',
      'Customer portal',
      'Real-time notifications',
    ],
  },
];

export const TECH_STACK: TechArea[] = [
  { area: 'Frontend', technologies: ['React.js', 'Next.js'] },
  { area: 'Backend', technologies: ['Python', 'Java', 'Node.js'] },
  { area: 'AI / ML', technologies: ['OpenAI APIs', 'PyTorch'] },
  { area: 'Database', technologies: ['PostgreSQL', 'MongoDB'] },
  { area: 'Cloud', technologies: ['AWS', 'Microsoft Azure'] },
  { area: 'Mobile', technologies: ['Flutter', 'React Native'] },
  { area: 'DevOps', technologies: ['Docker', 'Kubernetes'] },
  { area: 'Analytics', technologies: ['Power BI', 'Tableau'] },
  { area: 'Security', technologies: ['OAuth 2.0', 'MFA', 'Encryption'] },
  { area: 'Testing', technologies: ['Selenium', 'Jest', 'Playwright'] },
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  { phase: 'Phase 1', title: 'Requirements & Feasibility', duration: '1 Month', months: 'Month 1' },
  { phase: 'Phase 2', title: 'Architecture & UI/UX Design', duration: '1 Month', months: 'Month 2' },
  { phase: 'Phase 3', title: 'Core ERP Development', duration: '2 Months', months: 'Months 3–4' },
  { phase: 'Phase 4', title: 'AI & CRM Development', duration: '2 Months', months: 'Months 5–6' },
  { phase: 'Phase 5', title: 'Cloud & API Integration', duration: '2 Months', months: 'Months 7–8' },
  { phase: 'Phase 6', title: 'Mobile Application Development', duration: '1 Month', months: 'Month 9' },
  { phase: 'Phase 7', title: 'Security & Quality Testing', duration: '1 Month', months: 'Month 10' },
  { phase: 'Phase 8', title: 'US Customer Pilot Deployment', duration: '1 Month', months: 'Month 11' },
  { phase: 'Phase 9', title: 'Production Launch & Handover', duration: '1 Month', months: 'Month 12' },
];

export const BUDGET_ITEMS: BudgetItem[] = [
  { no: 1, component: 'Research and system architecture', budgetCr: 2.4, display: '₹2.40 Cr' },
  { no: 2, component: 'Core enterprise software development', budgetCr: 8.0, display: '₹8.00 Cr' },
  { no: 3, component: 'AI and machine learning development', budgetCr: 6.0, display: '₹6.00 Cr' },
  { no: 4, component: 'API and third-party integrations', budgetCr: 4.5, display: '₹4.50 Cr' },
  { no: 5, component: 'Cloud infrastructure and DevOps', budgetCr: 4.0, display: '₹4.00 Cr' },
  { no: 6, component: 'Cybersecurity and compliance', budgetCr: 3.5, display: '₹3.50 Cr' },
  { no: 7, component: 'Quality assurance and testing', budgetCr: 3.0, display: '₹3.00 Cr' },
  { no: 8, component: 'UI/UX and mobile applications', budgetCr: 2.5, display: '₹2.50 Cr' },
  { no: 9, component: 'Project management and business analysis', budgetCr: 2.5, display: '₹2.50 Cr' },
  { no: 10, component: 'Deployment, training and support', budgetCr: 1.6, display: '₹1.60 Cr' },
  { no: 11, component: 'Contingency reserve', budgetCr: 2.0, display: '₹2.00 Cr' },
];

export const PAYMENT_MILESTONES: PaymentMilestone[] = [
  { milestone: 'Contract signing and mobilization', percentage: 10, amount: '₹4 Cr' },
  { milestone: 'Architecture approval', percentage: 15, amount: '₹6 Cr' },
  { milestone: 'Core software completion', percentage: 20, amount: '₹8 Cr' },
  { milestone: 'AI and CRM integration', percentage: 20, amount: '₹8 Cr' },
  { milestone: 'Testing and security approval', percentage: 20, amount: '₹8 Cr' },
  { milestone: 'Production deployment', percentage: 10, amount: '₹4 Cr' },
  { milestone: 'Final handover', percentage: 5, amount: '₹2 Cr' },
];

export const TEAM_ROLES: TeamRole[] = [
  { role: 'Project Director', count: 1 },
  { role: 'Project Managers', count: 3 },
  { role: 'Software Architects', count: 3 },
  { role: 'Senior Software Developers', count: 10 },
  { role: 'AI/ML Engineers', count: 6 },
  { role: 'Cloud Engineers', count: 4 },
  { role: 'UI/UX Designers', count: 3 },
  { role: 'QA Engineers', count: 6 },
  { role: 'Cybersecurity Engineers', count: 3 },
  { role: 'Business Analysts', count: 3 },
  { role: 'Technical Support', count: 5 },
];

export const COMPLIANCE_ITEMS = [
  {
    code: 'SOC 2',
    title: 'SOC 2 Audit Readiness',
    desc: 'Security, availability, and confidentiality controls aligned for independent audit.',
  },
  {
    code: 'CCPA / CPRA',
    title: 'US State Privacy Laws',
    desc: 'Data governance and consumer privacy workflows for US jurisdictions.',
  },
  {
    code: 'HIPAA',
    title: 'Healthcare Data Safeguards',
    desc: 'Applicable safeguards when protected health information is processed.',
  },
  {
    code: 'GDPR & WCAG',
    title: 'Cross-Border & Accessibility',
    desc: 'International data protection standards and accessible enterprise interfaces.',
  },
];

export const SUPPORT_SERVICES = [
  'Technical maintenance & bug fixes',
  'Security updates & patch management',
  '24/7 performance & cloud infrastructure monitoring',
  'Dedicated enterprise customer support',
  'Scheduled software upgrades under SLA',
];

export const DELIVERABLES = [
  'Enterprise ERP software',
  'AI-powered management platform',
  'CRM application',
  'Android and iOS applications',
  'Cloud infrastructure',
  'Cybersecurity implementation',
  'API integration framework',
  'Analytics and reporting dashboard',
  'Technical documentation',
  'User and administrator manuals',
  'Deployment and training',
  'Warranty and post-launch support',
];
