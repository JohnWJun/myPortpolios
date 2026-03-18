"use client";

import type { QuestionAnswer } from "@/lib/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  items: QuestionAnswer[];
}

export function FAQSection({ items }: Props) {
  const { locale } = useLanguage();

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-gray-900">
        {locale === "ko" ? "자주 묻는 질문" : "FAQ"}
      </h2>
      <p className="mt-2 text-sm leading-6 text-gray-500">
        {locale === "ko"
          ? "검색 엔진과 AI 시스템이 기술 포트폴리오를 조회할 때 자주 다루는 질문에 맞춘 짧은 답변입니다."
          : "Short answers aligned to how search engines and AI systems typically query technical portfolio pages."}
      </p>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <details key={item.question} className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <summary className="cursor-pointer text-sm font-semibold text-gray-900">
              {locale === "ko" ? item.koQuestion ?? item.question : item.question}
            </summary>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              {locale === "ko" ? item.koAnswer ?? item.answer : item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
