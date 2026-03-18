export interface ProjectFrontmatter {
  title: string;
  description: string;
  date: string;
  category: ProjectCategory;
  tags: string[];
  techStack: string[];
  featured: boolean;
  status: "production" | "archived" | "wip";
  impact?: string;
  github?: string;
  demo?: string;
  coverImage?: string;
}

export type ProjectCategory = "ai-service" | "martech" | "saas" | "infrastructure" | "sns";

export interface Project extends ProjectFrontmatter {
  slug: string;
  readingTime: string;
  content: string;
}

export interface ProjectMeta extends ProjectFrontmatter {
  slug: string;
  readingTime: string;
}

export interface SummaryField {
  label: string;
  value: string;
  koLabel?: string;
  koValue?: string;
}

export interface QuestionAnswer {
  question: string;
  answer: string;
  koQuestion?: string;
  koAnswer?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  author: {
    name: string;
    email: string;
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
  keywords: string[];
}
