"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/lib/config";
import { useLanguage } from "@/contexts/LanguageContext";

const expertise = [
  "Java / Spring Boot",
  "JavaScript / TypeScript",
  "React / Next.js",
  "Node.js",
  "Python / FastAPI",
  "MySQL / PostgreSQL / Redis",
  "Docker / AWS",
  "Adobe Marketo",
  "Salesforce CRM",
  "HubSpot",
  "Adobe Experience Manager (AEM)",
  "Tableau / AWS S3",
  "RAG Pipelines",
  "LLM Integration",
  "Marketing Automation",
  "Revenue Cycle Model",
  "Google Analytics",
  "Business English",
];

export function AboutContent() {
  const { t } = useLanguage();

  return (
    <Section className="py-14 max-w-3xl">
      {/* Bio */}
      <div className="mb-14 pb-14 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{t.about.heading}</h1>
        <div className="space-y-7">
          {t.about.bioSections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-2">
                {section.heading}
              </h2>
              <p className="text-gray-600 text-[15px] leading-7">{section.text}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-5 mt-8">
          {siteConfig.author.github && (
            <a
              href={siteConfig.author.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm"
            >
              <Github className="w-4 h-4" />
              <span>{t.about.links.github}</span>
            </a>
          )}
          {siteConfig.author.linkedin && (
            <a
              href={siteConfig.author.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm"
            >
              <Linkedin className="w-4 h-4" />
              <span>{t.about.links.linkedin}</span>
            </a>
          )}
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm"
          >
            <Mail className="w-4 h-4" />
            <span>{t.about.links.email}</span>
          </a>
        </div>
      </div>

      {/* Expertise */}
      <div className="mb-14 pb-14 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-5">
          {t.about.expertiseHeading}
        </h2>
        <div className="flex flex-wrap gap-2">
          {expertise.map((skill) => (
            <Badge key={skill} variant="outline">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {t.about.experienceHeading}
        </h2>
        <div className="space-y-8">
          {t.about.experience.map((item, i) => (
            <div key={i} className="border-l-2 border-gray-200 pl-5 relative">
              <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-primary-600" />
              <div className="flex items-start justify-between gap-4 mb-1.5">
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{item.role}</h3>
                  <p className="text-primary-600 text-xs font-medium">{item.company}</p>
                </div>
                <span className="text-gray-400 text-xs whitespace-nowrap">
                  {item.period}
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
