"use client";

import Link from "next/link";
import { ArrowUpRight, Clock, ExternalLink } from "lucide-react";
import type { ProjectMeta } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { cn, formatDate } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  project: ProjectMeta;
}

export function ProjectCard({ project }: Props) {
  const { t } = useLanguage();

  const categoryColor: Record<string, string> = {
    "ai-service": "bg-violet-50 text-violet-700 border-violet-200",
    martech: "bg-blue-50 text-blue-700 border-blue-200",
    saas: "bg-emerald-50 text-emerald-700 border-emerald-200",
    infrastructure: "bg-amber-50 text-amber-700 border-amber-200",
    sns: "bg-pink-50 text-pink-700 border-pink-200",
  };

  const statusLabel =
    t.status[project.status as keyof typeof t.status] ?? project.status;
  const statusColor: Record<string, string> = {
    production: "text-emerald-600",
    archived: "text-gray-400",
    wip: "text-amber-600",
  };
  const categoryLabel =
    t.categories[project.category as keyof typeof t.categories] ??
    project.category;

  return (
    <article
      className={cn(
        "group relative flex flex-col p-5 rounded-xl border border-gray-200",
        "bg-white hover:border-gray-300 hover:shadow-sm",
        "transition-all duration-200"
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Open project ${project.title}`}
        className="absolute inset-0 rounded-xl"
      />

      <div className="relative z-10 pointer-events-none flex items-start justify-between gap-3 mb-3">
        <Badge
          variant="default"
          className={categoryColor[project.category] ?? ""}
        >
          {categoryLabel}
        </Badge>
        <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
      </div>

      <h3 className="relative z-10 pointer-events-none font-semibold text-gray-900 text-base mb-1.5 group-hover:text-primary-600 transition-colors leading-snug">
        {project.title}
      </h3>
      <p className="relative z-10 pointer-events-none text-gray-500 text-sm leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {project.impact && (
        <p className="relative z-10 pointer-events-none text-xs text-primary-600 font-medium mb-4 border-l-2 border-primary-200 pl-3 leading-relaxed">
          {project.impact}
        </p>
      )}

      <div className="relative z-10 pointer-events-none flex flex-wrap gap-1.5 mb-4">
        {project.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-mono"
          >
            {tech}
          </span>
        ))}
        {project.techStack.length > 4 && (
          <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-400">
            +{project.techStack.length - 4}
          </span>
        )}
      </div>

      <div className="relative z-10 pointer-events-none flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3 h-3" />
          <span>{project.readingTime}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("font-medium", statusColor[project.status] ?? "text-gray-400")}>
            {statusLabel}
          </span>
          <span>·</span>
          <span>{formatDate(project.date)}</span>
        </div>
      </div>

      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-20 mt-4 pt-4 border-t border-gray-100 inline-flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors pointer-events-auto"
        >
          <ExternalLink className="w-3 h-3" />
          Live Site
        </a>
      )}
    </article>
  );
}
