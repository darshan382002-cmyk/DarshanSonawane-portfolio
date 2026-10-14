import {
  Code2,
  BrainCircuit,
  Bot,
  BarChart3,
  Server,
  Database,
  Cloud,
  GitBranch,
  Cpu,
  Layers,
  FileSearch,
  MessageSquare,
  Workflow,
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
    icon: Code2,
    title: 'Custom Web Applications',
    description:
      'Responsive, clean web apps and websites tailored to your needs. Focused on intuitive user interfaces with React and fast, secure backends using Python & FastAPI.',
    features: ['React Frontend', 'FastAPI Backend', 'Responsive Design', 'Secure APIs'],
  },
  {
    icon: BrainCircuit,
    title: 'AI & Smart Automations',
    description:
      'Integrating intelligent capabilities into your web products — including document Q&A (RAG), custom chatbots, and automated workflows powered by modern LLMs.',
    features: ['RAG Systems', 'Custom Chatbots', 'LLM Integration', 'Workflow Automation'],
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
    title: 'Asklytix',
    subtitle: 'AI Data Analyst',
    description:
      'Converts raw tabular datasets (CSV/XLSX) into dynamic visualizations, automated data cleaning pipelines, and executive PDF reports with natural language AI queries.',
    url: 'https://asklytix.netlify.app/',
    tags: ['AI', 'Data Analytics', 'Data Viz', 'NLP', 'Reporting', 'Python'],
    accent: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    title: 'Documind',
    subtitle: 'Semantic RAG',
    description:
      'High-accuracy Retrieval-Augmented Generation platform that enables grounded, contextual natural language conversations over complex multi-page PDF documents.',
    url: '#',
    tags: ['RAG', 'FAISS', 'PDF', 'LLM', 'Machine Learning', 'Python'],
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    title: 'PLCForge AI',
    subtitle: 'Automation LLM',
    description:
      'Fine-tuned large language model engineered to synthesize industrial PLC Structured Text and safety-critical Rust controllers with automated deterministic verification.',
    url: '#',
    tags: ['Fine-tuning', 'PLC', 'Rust', 'Verification', 'Machine Learning', 'Python'],
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    title: 'Prime Video Dashboard',
    subtitle: 'Business Intelligence',
    description:
      'Interactive business intelligence dashboard analyzing 9,600 titles to discover genre patterns, release velocity, audience ratings, and platform growth opportunities.',
    url: '#',
    tags: ['BI Dashboard', 'Data Analytics', 'Analytics', 'Data', 'Visualization', 'Python'],
    accent: 'from-rose-500/20 to-pink-500/10',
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
    title: 'Requirements & Planning',
    description:
      'We discuss your idea, what pages or features you need, and any preferences. I outline the plan and choose the right tools for your requirements.',
  },
  {
    number: '02',
    title: 'Building & Live Previews',
    description:
      'I build your solution and share private preview links with you so you can test it directly in your browser and share feedback early.',
  },
  {
    number: '03',
    title: 'Testing & Refinements',
    description:
      'I verify that everything looks great on mobile, tablet, and desktop screens, check form responses, and ensure smooth loading speeds.',
  },
  {
    number: '04',
    title: 'Deployment & Handover',
    description:
      'I help you deploy your application live on the web (Vercel, Render, or custom domain) and hand over all source code and instructions.',
  },
];

export interface Advantage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const advantages: Advantage[] = [
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    description:
      'You work directly with me. Quick replies, honest feedback, and regular status check-ins.',
  },
  {
    icon: Cpu,
    title: 'AI & Web Development Skills',
    description:
      'Strong foundation in React, FastAPI, Python, and practical AI/LLM tools to build modern solutions.',
  },
  {
    icon: Code2,
    title: 'Clean Code & Full Handover',
    description:
      'All source code and assets are 100% yours with clean, understandable organization.',
  },
  {
    icon: Layers,
    title: 'Dedicated & Reliable',
    description:
      'As a motivated developer, I dedicate my full attention to making sure your project is delivered properly.',
  },
];

export interface ExperienceItem {
  type: string;
  title: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    type: 'Academic',
    title: 'MCA in Data Science',
    description:
      'Specialized in Artificial Intelligence, Deep Learning, Predictive Analytics, and High-Performance Software Systems. Achieved 9.64 CGPA.',
  },
  {
    type: 'Academic',
    title: 'BS in Computer Science',
    description:
      'Comprehensive foundation in Data Structures, Algorithms, Object-Oriented Architecture, Database Engineering, and Mathematics.',
  },
  {
    type: 'Experience',
    title: 'Data Analytics Internship',
    description:
      'Hands-on experience in data cleaning, exploratory data analysis, statistical modeling, and building interactive dashboards. Worked with Python, Pandas, and visualization tools to extract actionable insights from large datasets and present findings to stakeholders.',
  },
  {
    type: 'Experience',
    title: 'Python Trainee (Internship)',
    description:
      'Completed hands-on software development training in core Python paradigms, algorithmic efficiency, and created production-ready mini-applications applying software design patterns.',
  },
  {
    type: 'Experience',
    title: 'Full-Stack AI & GenAI Engineering',
    description:
      'Architecting end-to-end full-stack applications with FastAPI & React, evaluating LLM outputs with deterministic safety gates, and building FAISS-powered RAG systems.',
  },
];

export interface SkillCategory {
  icon: LucideIcon;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    icon: Bot,
    title: 'AI & Machine Learning',
    skills: ['LangChain', 'RAG', 'FAISS', 'OpenAI', 'HuggingFace', 'Fine-tuning', 'Machine Learning', 'Deep Learning'],
  },
  {
    icon: Server,
    title: 'Languages & Backend',
    skills: ['Python', 'FastAPI', 'TypeScript', 'React', 'Node.js', 'REST APIs'],
  },
  {
    icon: Cloud,
    title: 'Cloud, DevOps & Deployment',
    skills: ['Vercel', 'Render', 'Docker', 'Git', 'CI/CD', 'AWS'],
  },
  {
    icon: Database,
    title: 'Data Science & Databases',
    skills: ['PostgreSQL', 'Pandas', 'NumPy', 'Scikit-learn', 'Data Viz', 'ETL', 'Data Analytics', 'Statistical Analysis', 'Power BI'],
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
