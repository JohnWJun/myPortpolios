"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { ProjectMeta, QuestionAnswer, SummaryField } from "@/lib/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { AISummaryBlock } from "@/components/geo/AISummaryBlock";
import { FAQSection } from "@/components/geo/FAQSection";
import { RelatedLinksSection } from "@/components/geo/RelatedLinksSection";

interface Props {
  fields: SummaryField[];
  faq: QuestionAnswer[];
  relatedProjects: ProjectMeta[];
  backstage: {
    metadata: string;
    projectJsonLd: string;
    faqJsonLd: string;
  };
  children: React.ReactNode;
}

type SectionKind = "summary" | "faq" | "links";

function HighlightedCodePanel({
  title,
  description,
  code,
  highlights,
}: {
  title: string;
  description: string;
  code: string;
  highlights: string[];
}) {
  const lines = code.split("\n");

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
      <div className="border-b border-white/10 px-4 py-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          {title}
        </div>
        <p className="mt-1 text-xs leading-5 text-slate-300">{description}</p>
      </div>
      <div className="max-h-[380px] overflow-auto px-3 py-3">
        <div className="space-y-1 font-mono text-xs leading-6">
          {lines.map((line, index) => {
            const important = highlights.some((token) => line.includes(token));

            return (
              <div
                key={`${title}-${index}`}
                className={cn(
                  "grid grid-cols-[36px_minmax(0,1fr)] gap-3 rounded-md border-l-2 px-2 py-1",
                  important
                    ? "border-l-sky-300 bg-sky-400/18 ring-1 ring-inset ring-sky-300/55 shadow-[inset_0_0_0_1px_rgba(125,211,252,0.14)]"
                    : "border-l-transparent bg-transparent"
                )}
              >
                <span
                  className={cn(
                    "select-none text-right",
                    important ? "font-semibold text-sky-200" : "text-slate-500"
                  )}
                >
                  {index + 1}
                </span>
                <code
                  className={cn(
                    "whitespace-pre-wrap break-words",
                    important ? "font-semibold text-white" : "text-slate-300"
                  )}
                >
                  {line || " "}
                </code>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function GeoDisclosure({
  kind,
  title,
  subtitle,
  reasonTitle,
  reasonBody,
  children,
}: {
  kind: SectionKind;
  title: string;
  subtitle: string;
  reasonTitle: string;
  reasonBody: string;
  children: React.ReactNode;
}) {
  return (
    <details className="rounded-2xl border border-gray-200 bg-white">
      <summary className="cursor-pointer list-none rounded-2xl bg-gradient-to-r from-primary-50 via-sky-50 to-white px-5 py-4 transition-colors hover:from-primary-100 hover:via-sky-100 hover:to-white">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <p className="mt-1 text-sm text-primary-700/80">{subtitle}</p>
          </div>
          <span className="rounded-full border border-primary-200 bg-primary-600 px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
            {kind === "summary" ? "Summary" : kind === "faq" ? "FAQ" : "Links"}
          </span>
        </div>
      </summary>
      <div className="border-t border-gray-200 px-5 py-5">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div>{children}</div>
          <aside className="rounded-xl border border-primary-100 bg-primary-50/50 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-600">
              Why this exists
            </p>
            <p className="mt-3 text-sm font-medium text-gray-900">{reasonTitle}</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">{reasonBody}</p>
          </aside>
        </div>
      </div>
    </details>
  );
}

export function ProjectGeoPanel({
  fields,
  faq,
  relatedProjects,
  backstage,
  children,
}: Props) {
  const { locale } = useLanguage();
  const [enabled, setEnabled] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setEnabled((value) => !value)}
        className={cn(
          "fixed bottom-6 right-6 z-40 overflow-hidden rounded-2xl border px-4 py-3 text-left shadow-[0_18px_45px_-16px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5",
          !enabled && "animate-[geoPulse_2.8s_ease-in-out_infinite]",
          enabled
            ? "border-primary-700 bg-gradient-to-r from-primary-600 to-sky-500 text-white hover:from-primary-700 hover:to-sky-600"
            : "border-primary-200 bg-gradient-to-r from-white via-sky-50 to-primary-50 text-primary-700 backdrop-blur hover:border-primary-300"
        )}
      >
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl border",
              enabled
                ? "border-white/30 bg-white/15 text-white"
                : "border-primary-200 bg-white text-primary-600"
            )}
          >
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">
              {locale === "ko" ? "Inspect Layer" : "Inspect Layer"}
            </div>
            <div className="mt-0.5 text-sm font-semibold">
              {enabled
                ? locale === "ko"
                  ? "GEO 최적화 숨기기"
                  : "Hide GEO Optimization"
                : locale === "ko"
                  ? "GEO 최적화 열기"
                  : "Open GEO Optimization"}
            </div>
          </div>
        </div>
      </button>

      {enabled && (
        <section className="rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)]">
          <div className="flex flex-col gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-600">
              {locale === "ko" ? "Behind The Scenes" : "Behind the scenes"}
            </p>
            <h2 className="text-xl font-semibold text-slate-950">
              {locale === "ko"
                ? "사용자에게는 보이지 않는 GEO 코드 레이어"
                : "Hidden GEO code layers applied behind the UI"}
            </h2>
            <p className="text-sm leading-6 text-slate-600">
              {locale === "ko"
                ? "이 패널은 실제로 페이지에 적용된 메타 태그와 구조화 데이터가 어떤 식으로 동작하는지 보여줍니다. 원래는 사용자에게 직접 보이지 않지만, GEO 최적화의 핵심 신호입니다."
                : "This panel reveals the metadata and structured data that normally stay invisible to users but act as core GEO signals for search engines and AI systems."}
            </p>
          </div>

          <div className="mt-5 space-y-4">
            <HighlightedCodePanel
              title={locale === "ko" ? "메타 태그" : "Meta tags"}
              description={
                locale === "ko"
                  ? "제목, 설명, canonical, Open Graph처럼 검색엔진과 AI가 먼저 읽는 기본 신호입니다."
                  : "Core page signals such as title, description, canonical, and Open Graph that search engines and AI systems read early."
              }
              code={backstage.metadata}
              highlights={[
                "<title>",
                'name="description"',
                'rel="canonical"',
                'property="og:title"',
                'property="og:description"',
              ]}
            />

            <HighlightedCodePanel
              title={locale === "ko" ? "프로젝트 JSON-LD" : "Project JSON-LD"}
              description={
                locale === "ko"
                  ? "페이지의 엔티티 타입, 주제, 저자, 메인 엔터티를 구조화해서 전달하는 레이어입니다."
                  : "This layer structures the page type, topic, author, and main entity for machine interpretation."
              }
              code={backstage.projectJsonLd}
              highlights={[
                '"@type"',
                '"headline"',
                '"description"',
                '"author"',
                '"mainEntityOfPage"',
                '"keywords"',
              ]}
            />

            <HighlightedCodePanel
              title={locale === "ko" ? "FAQ JSON-LD" : "FAQ JSON-LD"}
              description={
                locale === "ko"
                  ? "질문-답변 구조를 명시해서 AI가 바로 인용하거나 요약하기 쉬운 형태로 만듭니다."
                  : "This encodes the question-answer structure so AI systems can quote or summarize answer-ready content more easily."
              }
              code={backstage.faqJsonLd}
              highlights={[
                '"@type": "FAQPage"',
                '"name"',
                '"acceptedAnswer"',
                '"text"',
              ]}
            />
          </div>

          <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-700">
              {locale === "ko" ? "하이라이트 기준" : "Highlight logic"}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {locale === "ko"
                ? "하이라이트된 줄은 title, description, canonical, entity type, main entity, keywords, question-answer text처럼 실제로 GEO에서 중요한 의미 신호를 담는 부분입니다."
                : "Highlighted lines are the parts that carry the strongest GEO meaning signals: title, description, canonical, entity type, main entity, keywords, and question-answer text."}
            </p>
          </div>
        </section>
      )}

      {enabled && (
        <GeoDisclosure
          kind="summary"
          title={locale === "ko" ? "AI 가독성 요약" : "AI-readable summary"}
          subtitle={
            locale === "ko"
              ? "프로젝트 핵심 사실을 구조화해서 먼저 노출합니다."
              : "Expose the project's key facts in a structured format."
          }
          reasonTitle={
            locale === "ko"
              ? "핵심 정보를 먼저 고정된 라벨로 보여주기 위해"
              : "Show high-signal facts before the prose"
          }
          reasonBody={
            locale === "ko"
              ? "프로젝트, 역할, 사용자, 스택, 결과를 먼저 정리하면 검색 엔진과 AI 시스템이 페이지 목적을 빠르게 파악할 수 있습니다."
              : "Listing the project, role, users, stack, and outcome under fixed labels makes the page easier for search engines and AI systems to interpret accurately."
          }
        >
          <AISummaryBlock fields={fields} />
        </GeoDisclosure>
      )}

      {children}

      {enabled && (
        <GeoDisclosure
          kind="faq"
          title={locale === "ko" ? "FAQ 레이어" : "FAQ layer"}
          subtitle={
            locale === "ko"
              ? "질문-답변 형태로 검색/AI 질의를 미리 받습니다."
              : "Mirror likely search and AI queries in question-answer form."
          }
          reasonTitle={
            locale === "ko"
              ? "질문형 검색과 요약에 바로 대응하기 위해"
              : "Create answer-ready retrieval surfaces"
          }
          reasonBody={
            locale === "ko"
              ? "FAQ는 검색 시스템과 AI가 실제로 다룰 질문 형태를 페이지 안에 심어두는 방식이라 GEO 관점에서 매우 효율적입니다."
              : "FAQ content maps well to natural-language retrieval and gives search systems concise answer candidates to quote or summarize."
          }
        >
          <FAQSection items={faq} />
        </GeoDisclosure>
      )}

      {enabled && (
        <GeoDisclosure
          kind="links"
          title={locale === "ko" ? "내부 링크 레이어" : "Internal linking layer"}
          subtitle={
            locale === "ko"
              ? "관련 프로젝트를 연결해 주제 그래프를 강화합니다."
              : "Connect related projects to strengthen the topical graph."
          }
          reasonTitle={
            locale === "ko"
              ? "프로젝트를 고립시키지 않기 위해"
              : "Prevent this project page from being isolated"
          }
          reasonBody={
            locale === "ko"
              ? "관련 프로젝트를 문맥적으로 연결하면 crawlability와 topical authority가 함께 강화되어 AI가 기술 클러스터를 더 잘 이해합니다."
              : "Contextual internal links improve crawlability and topical authority, helping AI systems understand your technical clusters rather than isolated pages."
          }
        >
          <RelatedLinksSection projects={relatedProjects} />
        </GeoDisclosure>
      )}
    </>
  );
}
