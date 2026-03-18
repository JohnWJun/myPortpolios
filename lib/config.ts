import type { SiteConfig, NavItem } from "./types";

export const siteConfig: SiteConfig = {
  name: "Portfolio",
  title: "Woohyun Jun — AI MarTech & Full-Stack Engineer",
  description:
    "Senior full-stack engineer specializing in AI systems (RAG, multimodal), MarTech integrations, and scalable SaaS architecture.",
  url: "https://woohyunjun.dev",
  author: {
    name: "Woohyun Jun",
    email: "tbvjdngus@gmail.com",
    github: "https://github.com/JohnWJun",
    linkedin: "https://www.linkedin.com/in/john-jun-35650a21b/",
  },
  keywords: [
    "AI engineer",
    "RAG pipeline",
    "multimodal AI",
    "MarTech",
    "Salesforce",
    "HubSpot",
    "Marketo",
    "SaaS architecture",
    "Next.js",
    "TypeScript",
  ],
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export const categoryLabels: Record<string, string> = {
  "ai-service": "AI Systems",
  martech: "MarTech",
  saas: "SaaS",
  infrastructure: "Infrastructure",
  sns: "SNS",
};

export const categoryColors: Record<string, string> = {
  "ai-service": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  martech: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  saas: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  infrastructure: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  sns: "bg-pink-500/10 text-pink-400 border-pink-500/20",
};
