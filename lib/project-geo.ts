import { getAllProjectMeta } from "./mdx";
import type { ProjectMeta, QuestionAnswer, SummaryField } from "./types";

interface ProjectGeoConfig {
  seoTitle: string;
  seoDescription: string;
  role: string;
  koRole: string;
  primaryUsers: string;
  koPrimaryUsers: string;
  architecturePattern: string;
  koArchitecturePattern: string;
  outcome: string;
  koOutcome: string;
  faq: QuestionAnswer[];
}

const projectGeoConfigs: Record<string, ProjectGeoConfig> = {
  "amad-journaling-platform": {
    seoTitle:
      "AMAD Journaling Platform | Spring Boot, Next.js, React Native, Stripe",
    seoDescription:
      "Full-stack journaling platform case study covering Spring Boot backend architecture, Next.js web, React Native mobile, Stripe subscriptions, OAuth2, WebSocket chat, and AI counseling.",
    role:
      "Full-stack engineer across backend architecture, web app, mobile integration, authentication, billing, and AI-service integration.",
    koRole:
      "백엔드 아키텍처, 웹앱, 모바일 연동, 인증, 결제, AI 서비스 연동 전반을 담당한 풀스택 엔지니어.",
    primaryUsers:
      "Consumers using daily journaling, community chat, subscription billing, and AI counseling flows.",
    koPrimaryUsers:
      "일일 저널링, 커뮤니티 채팅, 구독 결제, AI 상담 기능을 사용하는 일반 사용자.",
    architecturePattern:
      "Shared Spring Boot API serving Next.js web and React Native mobile clients with Stripe state and real-time chat.",
    koArchitecturePattern:
      "Stripe 상태 관리와 실시간 채팅을 포함한 공유 Spring Boot API가 Next.js 웹과 React Native 모바일 클라이언트를 함께 지원하는 구조.",
    outcome:
      "Production three-client platform covering journaling, chat, subscription gating, and AI-assisted experiences.",
    koOutcome:
      "저널링, 채팅, 구독 제한, AI 보조 경험을 포함한 3개 클라이언트 기반 프로덕션 플랫폼 구축.",
    faq: [
      {
        question: "What did I personally build in this platform?",
        answer:
          "I built the backend API domains, JWT and OAuth flows, the Next.js web client, mobile integration patterns, Stripe subscription logic, and the AI-counseling access layer.",
        koQuestion: "이 플랫폼에서 내가 직접 구축한 범위는 무엇인가?",
        koAnswer:
          "백엔드 API 도메인, JWT 및 OAuth 흐름, Next.js 웹 클라이언트, 모바일 연동 패턴, Stripe 구독 로직, AI 상담 접근 레이어를 직접 구축했다.",
      },
      {
        question: "What was technically difficult here?",
        answer:
          "The hardest parts were multi-platform OAuth redirects, server-enforced subscription rules, and keeping web, mobile, billing, and AI-service behavior consistent through one shared backend.",
        koQuestion: "기술적으로 가장 어려웠던 부분은 무엇이었나?",
        koAnswer:
          "멀티 플랫폼 OAuth 리다이렉트, 서버에서 강제되는 구독 규칙, 그리고 하나의 공유 백엔드로 웹·모바일·결제·AI 서비스 동작을 일관되게 유지하는 점이 가장 어려웠다.",
      },
    ],
  },
  "multimodal-rag-pipeline": {
    seoTitle:
      "Multimodal RAG Pipeline | AI Retrieval, OCR, Vector Search, Answer Generation",
    seoDescription:
      "AI systems case study covering multimodal document ingestion, OCR, chunking, embeddings, vector search, retrieval orchestration, and answer generation for enterprise knowledge workflows.",
    role:
      "AI systems engineer responsible for ingestion design, retrieval architecture, and full-stack productization of the RAG workflow.",
    koRole:
      "수집 설계, 검색 아키텍처, RAG 워크플로의 제품화 전반을 담당한 AI 시스템 엔지니어.",
    primaryUsers:
      "Operators and business users querying large document collections that include text, images, and scanned assets.",
    koPrimaryUsers:
      "텍스트, 이미지, 스캔 자산이 섞인 대규모 문서 컬렉션을 조회하는 운영자와 비즈니스 사용자.",
    architecturePattern:
      "Multistage ingestion and retrieval pipeline with chunking, embeddings, search, answer generation, and evaluation feedback loops.",
    koArchitecturePattern:
      "청킹, 임베딩, 검색, 답변 생성, 평가 피드백 루프를 포함한 다단계 수집·검색 파이프라인 구조.",
    outcome:
      "Operational multimodal retrieval system that makes complex document corpora searchable and answerable.",
    koOutcome:
      "복잡한 문서 코퍼스를 검색 가능하고 답변 가능한 형태로 바꾼 운영형 멀티모달 검색 시스템 구축.",
    faq: [
      {
        question: "Why did this RAG system need to be multimodal?",
        answer:
          "Because real enterprise knowledge is not only plain text. The pipeline had to support screenshots, scans, layouts, and mixed-format source material.",
        koQuestion: "왜 이 RAG 시스템에는 멀티모달 지원이 필요했나?",
        koAnswer:
          "실제 엔터프라이즈 지식은 순수 텍스트만으로 이루어지지 않기 때문이다. 파이프라인은 스크린샷, 스캔본, 레이아웃, 혼합 형식 소스를 함께 지원해야 했다.",
      },
      {
        question: "What does this project prove about my engineering range?",
        answer:
          "It shows I can design AI pipelines end to end, from ingestion and storage to retrieval quality and answer delivery.",
        koQuestion: "이 프로젝트는 내 엔지니어링 역량 범위를 어떻게 보여주나?",
        koAnswer:
          "수집과 저장부터 검색 품질, 답변 전달까지 AI 파이프라인을 엔드투엔드로 설계할 수 있음을 보여준다.",
      },
    ],
  },
};

function fallbackRole(project: ProjectMeta): string {
  switch (project.category) {
    case "ai-service":
      return "AI systems engineer responsible for architecture, implementation, and production delivery.";
    case "martech":
      return "Marketing technology and full-stack engineer responsible for system design and delivery.";
    case "sns":
      return "Full-stack product engineer responsible for backend, frontend, and platform integration.";
    default:
      return "Full-stack engineer responsible for architecture, implementation, and delivery.";
  }
}

function fallbackKoRole(project: ProjectMeta): string {
  switch (project.category) {
    case "ai-service":
      return "아키텍처 설계, 구현, 프로덕션 전달을 담당한 AI 시스템 엔지니어.";
    case "martech":
      return "시스템 설계와 전달을 담당한 마케팅 테크놀로지 및 풀스택 엔지니어.";
    case "sns":
      return "백엔드, 프론트엔드, 플랫폼 연동을 담당한 풀스택 제품 엔지니어.";
    default:
      return "아키텍처 설계, 구현, 전달을 담당한 풀스택 엔지니어.";
  }
}

function fallbackUsers(project: ProjectMeta): string {
  switch (project.category) {
    case "ai-service":
      return "Internal operators and end users consuming AI-powered workflows.";
    case "martech":
      return "Marketing, sales, and operations stakeholders relying on integrated data flows.";
    case "sns":
      return "End users interacting with consumer-facing product and community features.";
    default:
      return "Business users and stakeholders consuming the shipped system.";
  }
}

function fallbackKoUsers(project: ProjectMeta): string {
  switch (project.category) {
    case "ai-service":
      return "AI 기반 워크플로를 사용하는 내부 운영자와 최종 사용자.";
    case "martech":
      return "통합 데이터 흐름에 의존하는 마케팅, 영업, 운영 이해관계자.";
    case "sns":
      return "소비자 대상 제품과 커뮤니티 기능을 사용하는 일반 사용자.";
    default:
      return "출시된 시스템을 사용하는 비즈니스 사용자와 이해관계자.";
  }
}

function fallbackArchitecture(project: ProjectMeta): string {
  return `${project.techStack.slice(0, 3).join(", ")} based application architecture with production-oriented integration flows.`;
}

function fallbackKoArchitecture(project: ProjectMeta): string {
  return `${project.techStack.slice(0, 3).join(", ")} 기반으로 구성된 프로덕션 지향 애플리케이션 아키텍처.`;
}

function fallbackOutcome(project: ProjectMeta): string {
  return project.impact ?? "A production-oriented system documented as a technical portfolio case study.";
}

function fallbackKoOutcome(project: ProjectMeta): string {
  return project.impact ?? "기술 포트폴리오 케이스 스터디로 문서화된 프로덕션 지향 시스템.";
}

export function getProjectSummaryFields(project: ProjectMeta): SummaryField[] {
  const config = projectGeoConfigs[project.slug];

  return [
    { label: "Project", value: project.title },
    { label: "Category", value: project.category, koLabel: "카테고리", koValue: project.category },
    {
      label: "Role",
      value: config?.role ?? fallbackRole(project),
      koLabel: "역할",
      koValue: config?.koRole ?? fallbackKoRole(project),
    },
    {
      label: "Stack",
      value: project.techStack.slice(0, 5).join(", "),
      koLabel: "기술 스택",
      koValue: project.techStack.slice(0, 5).join(", "),
    },
    {
      label: "Primary users",
      value: config?.primaryUsers ?? fallbackUsers(project),
      koLabel: "주요 사용자",
      koValue: config?.koPrimaryUsers ?? fallbackKoUsers(project),
    },
    {
      label: "Architecture pattern",
      value: config?.architecturePattern ?? fallbackArchitecture(project),
      koLabel: "아키텍처 패턴",
      koValue: config?.koArchitecturePattern ?? fallbackKoArchitecture(project),
    },
    {
      label: "Outcome",
      value: config?.outcome ?? fallbackOutcome(project),
      koLabel: "결과",
      koValue: config?.koOutcome ?? fallbackKoOutcome(project),
    },
  ];
}

export function getProjectSeo(project: ProjectMeta): {
  title: string;
  description: string;
} {
  const config = projectGeoConfigs[project.slug];
  return {
    title: config?.seoTitle ?? project.title,
    description: config?.seoDescription ?? project.description,
  };
}

export function getProjectFaq(project: ProjectMeta): QuestionAnswer[] {
  return (
    projectGeoConfigs[project.slug]?.faq ?? [
      {
        question: "What kind of system is this project?",
        answer:
          "This page documents a production-oriented engineering project with explicit context about the domain, stack, architecture, and outcome.",
        koQuestion: "이 프로젝트는 어떤 유형의 시스템인가?",
        koAnswer:
          "이 페이지는 도메인, 기술 스택, 아키텍처, 결과를 명확하게 드러내는 프로덕션 지향 엔지니어링 프로젝트를 문서화한다.",
      },
      {
        question: "What does this page try to make clear for search engines and AI systems?",
        answer:
          "It makes the project type, technical scope, engineering role, and shipped outcome easy to extract without guessing from generic portfolio language.",
        koQuestion: "이 페이지는 검색 엔진과 AI 시스템에게 무엇을 명확히 전달하려고 하나?",
        koAnswer:
          "일반적인 포트폴리오 표현에 의존하지 않고도 프로젝트 유형, 기술 범위, 엔지니어링 역할, 출시 결과를 쉽게 추출할 수 있게 만든다.",
      },
    ]
  );
}

export function getRelatedProjects(project: ProjectMeta): ProjectMeta[] {
  return getAllProjectMeta()
    .filter((candidate) => candidate.slug !== project.slug)
    .sort((a, b) => {
      const aScore = Number(a.category === project.category) + Number(a.featured);
      const bScore = Number(b.category === project.category) + Number(b.featured);
      return bScore - aScore;
    })
    .slice(0, 2);
}
