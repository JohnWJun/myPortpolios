"use client";

import Link from "next/link";
import type { ProjectMeta } from "@/lib/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  projects: ProjectMeta[];
}

export function RelatedLinksSection({ projects }: Props) {
  const { locale } = useLanguage();
  if (projects.length === 0) return null;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-gray-900">
        {locale === "ko" ? "관련 프로젝트" : "Related Projects"}
      </h2>
      <p className="mt-2 text-sm leading-6 text-gray-500">
        {locale === "ko"
          ? "유사한 시스템, 아키텍처 패턴, 기술 도메인을 연결하는 문맥형 내부 링크입니다."
          : "Contextual internal links that connect similar systems, architecture patterns, and technical domains."}
      </p>
      <div className="mt-5 space-y-4">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="block rounded-xl border border-gray-200 bg-gray-50 p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/40"
          >
            <h3 className="text-sm font-semibold text-gray-900">{project.title}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">{project.description}</p>
          </Link>
        ))}
      </div>
      <div className="mt-4">
        <Link
          href="/about"
          className="text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          {locale === "ko"
            ? "이 시스템들을 만든 엔지니어에 대해 더 보기"
            : "Learn more about the engineer behind these systems"}
        </Link>
      </div>
    </section>
  );
}
