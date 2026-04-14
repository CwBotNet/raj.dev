// ── TypeScript interfaces for all portfolio content ──

export interface HeroData {
  tag: string;
  name: string;
  highlightedName: string;
  typingWords: string[];
  description: string;
  stats: StatItem[];
  ctaButtons: CTAButton[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface CTAButton {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  icon?: string;
  download?: boolean;
}

export interface AboutData {
  paragraphs: string[];
  certifications: Certification[];
  education: Education[];
  badgeNumber: string;
  badgeText: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  iconType: "medal" | "book" | "star";
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconType: "code" | "server" | "database" | "cloud" | "layers" | "sun";
  tags: string[];
}

export interface Project {
  id: string;
  thumbLabel: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ContactLink {
  type: "email" | "linkedin" | "github" | "location";
  label: string;
  href?: string;
}

export interface ContactData {
  heading: string;
  description: string;
  links: ContactLink[];
  serviceOptions: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
