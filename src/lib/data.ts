import {
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  FileCode2,
  FileSpreadsheet,
  GraduationCap,
  LineChart,
  type LucideIcon,
} from 'lucide-react';

export const profile = {
  name: 'Darshan Sonawane',
  shortName: 'Darshan',
  title: 'Data Analyst | Python Developer | AI/ML Enthusiast',
  openRoles: ['Data Analyst', 'Python Developer', 'AI/ML Engineer', 'Software Engineer'],
  location: 'Parola, Maharashtra, India',
  email: 'darshan382002@gmail.com',
  phone: '+91 9356014612',
  linkedin: 'https://www.linkedin.com/in/darshan-sonawane-2000ab355',
  github: 'https://github.com/darshan382002-cmyk',
  resume: '/Final_Resume_-_Copy.pdf',
  summary:
    'MCA candidate focused on Data Analytics and Python Development, with industry experience and hands-on project work. Skilled in Python, SQL, Power BI, Excel, Power Query, data cleaning, exploratory data analysis, and dashboard development.',
};

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    icon: BarChart3,
    title: 'Data Analytics',
    description: 'Transform raw data into structured insights through cleaning, EDA, KPI reporting, and dashboard development.',
    features: ['Power BI', 'Excel', 'DAX', 'Power Query', 'KPI Reporting'],
  },
  {
    icon: Code2,
    title: 'Python Development',
    description: 'Build practical Python workflows and applications for data manipulation, automation, reporting, and web-based use cases.',
    features: ['Python', 'SQL', 'Pandas', 'NumPy', 'Flask'],
  },
  {
    icon: BrainCircuit,
    title: 'AI / ML Foundations',
    description: 'Explore machine-learning, deep-learning, and generative-AI concepts alongside real analytics and application work.',
    features: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Pattern Analysis'],
  },
  {
    icon: FileCode2,
    title: 'Software Engineering & Web Apps',
    description: 'Create responsive web-based tools that make workflows, data, and insights easier for people to use.',
    features: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Django'],
  },
];

export type ProjectCategory = 'Power BI' | 'Python' | 'Web';

export interface Project {
  title: string;
  categories: ProjectCategory[];
  tools: string[];
  description: string;
  problem: string;
  approach: string;
  keyInsights: string;
  outcome: string;
  screenshot: string;
  screenshotAlt: string;
  github: string;
  liveDemo: string;
  accent: string;
}

export const projects: Project[] = [
  {
    title: 'RetailPulse Analytics Dashboard',
    categories: ['Power BI'],
    tools: ['Power BI', 'Excel', 'DAX', 'Power Query'],
    description: 'An interactive retail dashboard for sales, customer performance, business KPIs, cohort analysis, and Top/Bottom N analysis.',
    problem: 'Create a single view of retail performance that makes sales, customer, and product patterns easier to review.',
    approach: 'Cleaned and transformed the dataset with Power Query, then built interactive visuals and DAX measures in Power BI.',
    keyInsights: '[ADD KEY INSIGHT] Add a verified finding from the dashboard here.',
    outcome: 'A structured dashboard experience for exploring retail performance and business KPIs.',
    screenshot: '/assets/images/image.png',
    screenshotAlt: 'RetailPulse Analytics Dashboard showing retail KPIs, revenue charts, regional summaries, and product performance.',
    github: '#',
    liveDemo: '#',
    accent: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    title: 'Global Superstore Sales & Profit Analysis',
    categories: ['Power BI'],
    tools: ['Power BI', 'Excel', 'DAX'],
    description: 'An interactive analysis of sales, profit, regional performance, and business KPIs using transformation, DAX measures, and cohort analysis.',
    problem: 'Understand how sales, profitability, and regional performance can be explored through one interactive report.',
    approach: 'Prepared the data, defined DAX measures, and designed interactive visuals to compare business performance across dimensions.',
    keyInsights: '[ADD KEY INSIGHT] Add a verified regional or profitability finding here.',
    outcome: 'A visual analysis experience for reviewing sales and profit performance.',
    screenshot: '/assets/images/image%20copy.png',
    screenshotAlt: 'Global Superstore Sales and Profit Analysis dashboard showing sales, profit, geography, and category visuals.',
    github: '#',
    liveDemo: '#',
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    title: 'Data Professionals Survey Dashboard',
    categories: ['Power BI'],
    tools: ['Power BI', 'Power Query'],
    description: 'A dashboard that visualizes survey responses and industry trends after cleaning and transforming survey data with Power Query.',
    problem: 'Make survey responses easier to understand by organizing participant data into useful visual views.',
    approach: 'Cleaned and transformed the survey data in Power Query, then created visuals to explore responses and industry patterns.',
    keyInsights: '[ADD KEY INSIGHT] Add a verified survey pattern here.',
    outcome: 'A clear dashboard for exploring responses and data-profession trends.',
    screenshot: '/assets/images/image%20copy%202.png',
    screenshotAlt: 'Data Professionals Survey dashboard showing locations, job titles, programming languages, and satisfaction measures.',
    github: '#',
    liveDemo: '#',
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    title: 'Blood Donor Finder & Emergency Alert System',
    categories: ['Python', 'Web'],
    tools: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description: 'A web application for donor registration, donor search, nearby blood centers, and emergency blood requests.',
    problem: 'Make it easier for people to register as donors, find relevant donor information, and raise emergency requests.',
    approach: 'Built a Flask and MySQL application with browser-based interfaces for registration, search, centers, and requests.',
    keyInsights: '[ADD KEY INSIGHT] Add a verified usability or workflow insight here.',
    outcome: 'A connected web workflow for donor discovery and emergency request management.',
    screenshot: '[ADD SCREENSHOT]',
    screenshotAlt: '',
    github: '#',
    liveDemo: '#',
    accent: 'from-rose-500/20 to-red-500/10',
  },
];

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  location: string;
  bullets: string[];
  tools: string[];
  award?: string;
}

export const experience: ExperienceItem[] = [
  {
    period: 'Jun 2026 — Present',
    title: 'Data Analytics Intern',
    organization: 'Hruta Solutions Pvt. Ltd.',
    location: 'India',
    bullets: [
      'Clean and preprocess datasets, perform exploratory data analysis, and identify patterns that support business insights.',
      'Develop interactive Power BI dashboards and visualizations; apply Python and analytics concepts to reporting tasks.',
    ],
    tools: ['Python', 'Power BI', 'Data Cleaning', 'EDA'],
    award: 'Best Performance of the Month — Internship Award, 2026',
  },
  {
    period: 'Jan 2026 — Jun 2026',
    title: 'Junior Data Analytics | Python Developer',
    organization: 'Aptiv',
    location: 'India',
    bullets: [
      'Transformed raw data into structured insights using Python and SQL.',
      'Built and maintained KPI dashboards and performed data manipulation and preprocessing using Pandas and NumPy.',
      'Applied database management principles to organize data and support analytical projects.',
    ],
    tools: ['Python', 'SQL', 'Pandas', 'NumPy', 'Dashboards'],
  },
];

export interface SkillCategory {
  icon: LucideIcon;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    icon: BarChart3,
    title: 'Analytics',
    skills: ['Data Analytics', 'Exploratory Data Analysis', 'Data Cleaning', 'Data Visualization', 'Statistical Analysis', 'Data Modeling', 'Dashboard Development', 'KPI Reporting', 'Cohort Analysis'],
  },
  {
    icon: Code2,
    title: 'Programming',
    skills: ['Python', 'SQL', 'Java', 'C', 'C++'],
  },
  {
    icon: Database,
    title: 'Libraries',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'SciPy', 'OpenPyXL'],
  },
  {
    icon: FileSpreadsheet,
    title: 'BI & Tools',
    skills: ['Power BI', 'Power Query', 'DAX', 'Microsoft Excel', 'PowerPoint', 'Jupyter Notebook', 'MySQL', 'PostgreSQL', 'Git', 'GitHub'],
  },
  {
    icon: FileCode2,
    title: 'Web',
    skills: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Django'],
  },
  {
    icon: BrainCircuit,
    title: 'Additional',
    skills: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Big Data'],
  },
];

export const certifications = [
  'Basic to Advanced Microsoft Power BI',
  'Basic to Advanced Microsoft Excel',
  'Basic to Advanced MS PowerPoint',
  'Basic to Advanced SQL',
  'Python for Automation — IIT Bombay',
  'Python for Data Science — Infosys Springboard',
];

export const achievements = [
  'ACAI 2026 — National-Level Paper Presentation, “Personal Data Security in the Digital Age” (7 Mar 2026)',
  'Avishkar 2025 — Research Presentation, KBC North Maharashtra University (8 Dec 2025)',
  'CSI Project Competition — Consolation Rank, University-Level (2025–26)',
  'Best Performance of the Month — Internship Award, Hruta Solutions Pvt. Ltd. (2026)',
];

export const education = [
  {
    icon: GraduationCap,
    period: '2025 — 2027 · Currently Pursuing',
    title: 'Master of Computer Applications (MCA)',
    organization: 'RCPET’s Institute of Management Research and Development',
    location: 'Shirpur, Maharashtra, India',
  },
  {
    icon: GraduationCap,
    period: '2022 — 2025',
    title: 'Bachelor of Science (B.Sc.) in Computer Science',
    organization: 'Rani Laxmibai Mahavidyalaya',
    location: 'Parola, Maharashtra, India',
  },
];

export const languages = ['English', 'Hindi', 'Marathi'];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const stats = [
  { value: String(experience.length), label: 'Industry roles' },
  { value: String(projects.length), label: 'Featured projects' },
  { value: String(certifications.length), label: 'Certifications' },
  { value: String(achievements.filter((achievement) => achievement.includes('Internship Award')).length), label: 'Internship award' },
];

export type KpiKind = 'stat' | 'role';

export interface KpiCard {
  id: string;
  value: string;
  label: string;
  kind: KpiKind;
}

export const kpiCards: KpiCard[] = [
  ...profile.openRoles.map((role) => ({ id: `role-${role}`, value: role, label: 'Open to work', kind: 'role' as const })),
  ...stats.map((stat) => ({ ...stat, id: `stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`, kind: 'stat' as const })),
];

export const socialLinks = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Email', href: `mailto:${profile.email}` },
];

export const quickFacts = [
  { label: 'Location', value: profile.location },
  { label: 'Education', value: 'MCA candidate · B.Sc. Computer Science' },
  { label: 'Languages', value: languages.join(' · ') },
  { label: 'Availability', value: 'Open across analytics, Python, AI/ML, and software engineering' },
];

export const aboutHighlights = [
  { icon: LineChart, title: 'Insight focused', description: 'I structure raw information into dashboards, patterns, and clear business context.' },
  { icon: BriefcaseBusiness, title: 'Industry experience', description: 'Hands-on work across analytics, KPI dashboards, Python, SQL, and data preparation.' },
  { icon: GraduationCap, title: 'Always building', description: 'Currently pursuing an MCA while expanding practical skills across analytics and applications.' },
];
