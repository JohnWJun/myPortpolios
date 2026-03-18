"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectMeta } from "@/lib/types";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Section } from "@/components/ui/Section";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  projects: ProjectMeta[];
}

export function FeaturedProjects({ projects }: Props) {
  const { t } = useLanguage();

  return (
    <Section className="py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-mono text-gray-400 mb-1">
            {"// featured work"}
          </p>
          <h2 className="text-2xl font-bold text-gray-900">{t.featured.heading}</h2>
        </div>
        <Link
          href="/projects"
          className="hidden md:inline-flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
        >
          {t.featured.viewAll} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
