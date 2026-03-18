"use client";

import { useState } from "react";
import type { ProjectMeta } from "@/lib/types";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  projects: ProjectMeta[];
}

export function ProjectGrid({ projects }: Props) {
  const [activeFilter, setActiveFilter] = useState("all");
  const { t } = useLanguage();

  const filterOptions = [
    { value: "all", label: t.projects.filterAll },
    { value: "ai-service", label: t.categories["ai-service"] },
    { value: "martech", label: t.categories.martech },
    { value: "saas", label: t.categories.saas },
    { value: "infrastructure", label: t.categories.infrastructure },
    { value: "sns", label: t.categories.sns },
  ];

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border",
              activeFilter === opt.value
                ? "bg-primary-600 text-white border-primary-600"
                : "border-gray-200 text-gray-500 bg-white hover:text-gray-900 hover:border-gray-300"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-gray-400 text-center py-16 text-sm">{t.projects.empty}</p>
      )}
    </div>
  );
}
