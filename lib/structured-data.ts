import { siteConfig } from "./config";
import type { ProjectMeta, QuestionAnswer } from "./types";

export function personStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.url,
    email: `mailto:${siteConfig.author.email}`,
    jobTitle: "AI & Marketing Technology Engineer",
    sameAs: [siteConfig.author.github, siteConfig.author.linkedin].filter(Boolean),
    knowsAbout: [
      "AI systems",
      "RAG architecture",
      "Marketing automation",
      "SaaS architecture",
      "Spring Boot",
      "FastAPI",
      "Next.js",
      "Salesforce",
      "Marketo",
      "Adobe Experience Manager",
      "Data pipelines",
      "Enterprise integrations",
    ],
  };
}

export function websiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

export function breadcrumbStructuredData(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.url).toString(),
    })),
  };
}

export function projectStructuredData(
  project: ProjectMeta,
  faq: QuestionAnswer[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: project.title,
    description: project.description,
    datePublished: project.date,
    dateModified: project.date,
    author: personStructuredData(),
    mainEntityOfPage: new URL(`/projects/${project.slug}`, siteConfig.url).toString(),
    keywords: project.tags,
    about: project.techStack.map((tech) => ({
      "@type": "Thing",
      name: tech,
    })),
    mentions: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function faqStructuredData(faq: QuestionAnswer[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
