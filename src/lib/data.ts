import {
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  FileSpreadsheet,
  Gauge,
  Layers3,
  LineChart,
  type LucideIcon,
} from 'lucide-react';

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
    description:
      'Turn raw business data into clear decisions through cleaning, exploratory analysis, KPI reporting, and interactive dashboards.',
    features: ['Power BI', 'Excel', 'DAX', 'Power Query', 'Data Cleaning'],
  },
  {
    icon: Code2,
    title: 'Python Development',
    description:
      'Build practical Python tools and data workflows that are structured, reliable, and easy to maintain as requirements grow.',
    features: ['Python', 'Pandas', 'NumPy', 'SQL', 'Automation'],
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description:
      'Apply machine-learning concepts to reporting and product ideas, from pattern discovery to predictive and intelligent experiences.',
    features: ['ML Concepts', 'EDA', 'Feature Analysis', 'NLP Foundations', 'Model Thinking'],
  },
  {
    icon: Layers3,
    title: 'Web Development',
    description:
      'Create responsive web-based experiences that make insights useful, accessible, and simple to act on.',
    features: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive UI'],
  },
];

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  url: string;
  tags: string[];
  accent: string;
}

export const projects: Project[] = [
  {
    title: 'RetailPulse Analytics Dashboard',
    subtitle: 'Power BI · Excel · DAX · Power Query',
    description:
      'A retail analysis dashboard built to track sales, profit, customer KPIs, and top or bottom-performing products through a clear executive view.',
    url: '#contact',
    tags: ['Business Intelligence', 'KPI Reporting', 'Data Visualization'],
    accent: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    title: 'Global Superstore Sales & Profit',
    subtitle: 'Power BI · Excel · DAX',
    description:
      'Interactive sales and profit analysis focused on regional performance, product segments, shipping impact, and business opportunities.',
    url: '#contact',
    tags: ['Power BI', 'Sales Analysis', 'Business Reporting'],
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    title: 'Data Professionals Survey Dashboard',
    subtitle: 'Power BI · Power Query · DAX',
    description:
      'A survey dashboard exploring salaries, job roles, programming preferences, and participant patterns in the data profession.',
    url: '#contact',
    tags: ['Survey Analysis', 'Power Query', 'Data Storytelling'],
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    title: 'Blood Donor Finder & Nearby Centers',
    subtitle: 'Python · Flask · MySQL · HTML · CSS · JavaScript',
    description:
      'A web application connecting donors with nearby blood centers, with donor registration, search, and emergency request flows.',
    url: '#contact',
    tags: ['Python Web App', 'Flask', 'MySQL', 'Social Impact'],
    accent: 'from-rose-500/20 to-red-500/10',
  },
  {
    title: 'CareerGuidance · Career Calculator',
    subtitle: 'Python · Web Scraping · Data Visualization',
    description:
      'A career exploration platform that collects technology trends and presents personalized insights through practical visual tools.',
    url: '#contact',
    tags: ['Python', 'Web Scraping', 'Visualization'],
    accent: 'from-sky-500/20 to-blue-500/10',
  },
  {
    title: 'Real-Life Calculator',
    subtitle: 'JavaScript · HTML · CSS',
    description:
      'A responsive calculator experience designed around everyday financial, planning, and decision-making interactions.',
    url: '#contact',
    tags: ['JavaScript', 'Frontend', 'Responsive Design'],
    accent: 'from-lime-500/20 to-emerald-500/10',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand the question',
    description: 'Clarify the business goal, data available, audience, and the decision the final solution should support.',
  },
  {
    number: '02',
    title: 'Prepare & explore',
    description: 'Clean the data or define the application structure, then identify patterns, risks, and the most useful direction.',
  },
  {
    number: '03',
    title: 'Build the solution',
    description: 'Create the dashboard, Python workflow, model-informed feature, or responsive web experience with a practical focus.',
  },
  {
    number: '04',
    title: 'Present with clarity',
    description: 'Refine the result for real users and explain the findings, limitations, and next steps in straightforward language.',
  },
];

export interface Advantage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const advantages: Advantage[] = [
  {
    icon: LineChart,
    title: 'Insight-led thinking',
    description: 'I focus on the question behind the numbers, not just the chart or code in front of me.',
  },
  {
    icon: Gauge,
    title: 'Practical execution',
    description: 'My work is shaped around useful dashboards, working applications, and outcomes people can act on.',
  },
  {
    icon: Database,
    title: 'Strong data foundation',
    description: 'Comfortable with cleaning, transformation, SQL, structured analysis, and communicating patterns clearly.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Curious and dependable',
    description: 'I bring a consistent learning mindset, careful execution, and a willingness to understand the full problem.',
  },
];

export interface ExperienceItem {
  type: string;
  period: string;
  title: string;
  organization: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    type: 'Experience',
    period: 'Jun 2026 — Present',
    title: 'Data Analytics / AI-ML Developer',
    organization: 'Hruta Solutions Pvt. Ltd. · India',
    description: 'Clean, process, and analyze datasets with Python to identify actionable business patterns. Develop interactive Power BI dashboards and apply analytics and machine-learning concepts to reporting tasks.',
  },
  {
    type: 'Experience',
    period: 'Jan 2026 — Jun 2026',
    title: 'Junior Data Analyst / Python Developer',
    organization: 'Aptiv · India',
    description: 'Transformed raw data into structured insights with Python and SQL. Built KPI dashboards and performed data manipulation and preprocessing with Pandas and NumPy.',
  },
  {
    type: 'Education',
    period: 'Apr 2025 — Jun 2027',
    title: 'Master of Computer Applications',
    organization: 'RCPET’s Institute of Management Research and Development · Shirpur, Maharashtra',
    description: 'Currently pursuing an MCA while developing deeper skills across data analytics, Python development, AI/ML, and web-based applications.',
  },
  {
    type: 'Education',
    period: 'Aug 2022 — Apr 2025',
    title: 'Bachelor of Science in Computer Science',
    organization: 'Rani Laxmibai Mahavidyalaya · Parola, Maharashtra',
    description: 'Built a foundation in computer science and applied it through data, software, dashboard, and web application projects.',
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
    title: 'Data Analytics & BI',
    skills: ['Data Cleaning', 'EDA', 'Statistical Analysis', 'KPI Reporting', 'Power BI', 'DAX', 'Power Query', 'Excel'],
  },
  {
    icon: FileSpreadsheet,
    title: 'Python & Data Tools',
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'MySQL', 'PostgreSQL'],
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    skills: ['Machine Learning', 'Deep Learning', 'NLP Foundations', 'Predictive Analysis', 'Pattern Recognition', 'AI Concepts'],
  },
  {
    icon: Code2,
    title: 'Web & Developer Tools',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'REST APIs', 'Git', 'GitHub'],
  },
];

export const certifications = [
  'Basic to Advanced Microsoft Power BI — Microsoft',
  'Basic to Advanced Microsoft Excel — Microsoft',
  'Basic to Advanced SQL — Microsoft',
  'Python for Automation — IIT Bombay',
];

export const achievements = [
  'National-level paper presentation at AIC 2026: Personal Data Security in the Digital Age',
  'Avishkar 2025: College-level research presentation',
  'CSI Project Completion — Consolation Rank, University-Level 2025–26',
  'Best Performing Employee — Internship Award at Hruta Solutions Pvt. Ltd.',
];

export const languages = ['English', 'Hindi', 'Marathi'];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Domains', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'Approach', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
