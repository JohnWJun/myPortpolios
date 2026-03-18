"use client";

import type { ProjectMeta } from "@/lib/types";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Section } from "@/components/ui/Section";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  projects: ProjectMeta[];
}

export function ProjectsPageContent({ projects }: Props) {
  const { t } = useLanguage();
  return (
    <Section className="py-14 min-h-screen">
      <div className="mb-10 pb-8 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {t.projects.heading}
        </h1>
        <p className="text-gray-500 text-base max-w-xl">
          {t.projects.description}
        </p>
      </div>
      <ProjectGrid projects={projects} />
    </Section>
  );
}
