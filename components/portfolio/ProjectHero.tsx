"use client";

import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Clock, Calendar } from "lucide-react";
import type { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

const categoryColors: Record<string, string> = {
  "ai-service": "bg-violet-50 text-violet-700 border-violet-200",
  martech: "bg-blue-50 text-blue-700 border-blue-200",
  saas: "bg-emerald-50 text-emerald-700 border-emerald-200",
  infrastructure: "bg-amber-50 text-amber-700 border-amber-200",
  sns: "bg-pink-50 text-pink-700 border-pink-200",
};

interface Props {
  enProject: Project;
  koProject: Project | null;
}

export function ProjectHero({ enProject, koProject }: Props) {
  const { locale, t } = useLanguage();
  const project = locale === "ko" && koProject ? koProject : enProject;
  const categoryLabel =
    t.categories[project.category as keyof typeof t.categories] ??
    project.category;

  return (
    <div className="border-b border-gray-200 bg-white pt-10 pb-10 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-7"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.project.backToProjects}
        </Link>

        <div className="mb-3">
          <Badge
            variant="default"
            className={categoryColors[project.category] ?? ""}
          >
            {categoryLabel}
          </Badge>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
          {project.title}
        </h1>

        <p className="text-base text-gray-500 mb-5 leading-relaxed max-w-2xl">
          {project.description}
        </p>

        {project.impact && (
          <div className="bg-primary-50 border border-primary-100 rounded-lg px-4 py-3 mb-5 inline-block">
            <p className="text-primary-700 font-medium text-sm">
              {t.project.impact}: {project.impact}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(project.date, locale === "ko" ? "ko-KR" : "en-US")}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {project.readingTime}
          </span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gray-700 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Source
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gray-700 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Site
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
