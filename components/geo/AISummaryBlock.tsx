"use client";

import type { SummaryField } from "@/lib/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  fields: SummaryField[];
}

export function AISummaryBlock({ fields }: Props) {
  const { locale } = useLanguage();

  return (
    <section className="rounded-2xl border border-sky-100 bg-sky-50/60 p-5">
      <div className="mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700">
          {locale === "ko" ? "AI 가독성 요약" : "AI-readable summary"}
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {locale === "ko"
            ? "검색 엔진, AI 시스템, 방문자가 프로젝트를 빠르게 파악할 수 있도록 만든 압축형 사실 블록입니다."
            : "A compact fact block that makes the project easier for search engines, AI systems, and visitors to parse."}
        </p>
      </div>
      <dl className="grid gap-3 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label} className="rounded-xl border border-white bg-white p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              {locale === "ko" ? field.koLabel ?? field.label : field.label}
            </dt>
            <dd className="mt-2 text-sm font-medium leading-6 text-slate-800">
              {locale === "ko" ? field.koValue ?? field.value : field.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
