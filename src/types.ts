export interface Project {
  id: string;
  name: string;
  category: string;
  purposeHook: string;
  bullets: string[];
  techStack: string[];
  cybersecurityNote?: string;
  securityImplementation?: string[];
  features?: string[];
  link?: string;
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
  domains: ('web' | 'cybersecurity' | 'iot' | 'mobile')[];
  images?: string[];
  role?: string;
}

export interface EducationItem {
  id: string;
  source: string;
  duration: string;
  degree: string;
  gpa?: string;
  highlights: string[];
  themeColor: string; // e.g. pink, blue, yellow, teal
}

export interface CertificationItem {
  id: string;
  title: string;
  source: string;
  duration: string;
  subtitle?: string;
  cardTitle: string;
  cardSubtitle: string;
  accent: 'emerald' | 'pink';
  highlights: string[];
  extraInfo?: string;
  images?: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  engagement: 'SOLO' | 'TEAM';
  teamName?: string; // e.g. "SKIBIDITOILET TEAM"
  category: string;
  timeline: string;
  context: string;
  steps: {
    title: string;
    description: string;
  }[];
}
