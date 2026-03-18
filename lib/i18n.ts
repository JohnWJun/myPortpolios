export type Locale = "en" | "ko";

export const translations = {
  en: {
    nav: {
      home: "Home",
      projects: "Personal Projects",
      about: "About",
    },
    hero: {
      badge: "Available for opportunities",
      headline1: "AI MarTech &",
      headlineAccent: "Full-Stack",
      headline2: "Engineer",
      description:
        "I build production AI infrastructure, MarTech integration layers, and scalable SaaS systems. From RAG pipelines to Salesforce sync architectures.",
      viewProjects: "View Personal Projects",
      aboutMe: "About Me",
      stats: [
        { value: "50k+", label: "Daily AI queries" },
        { value: "2M+", label: "CRM records/day" },
        { value: "$10M", label: "ARR systems built" },
      ],
    },
    featured: {
      eyebrow: '{"// featured work"}',
      heading: "Selected Personal Projects",
      viewAll: "View all",
    },
    skills: {
      eyebrow: '{"// capabilities"}',
      heading: "What I Build",
      domains: [
        {
          title: "AI Systems",
          skills: [
            "RAG Pipelines",
            "Multimodal LLMs",
            "Vector Databases",
            "Async ML Inference",
            "LangChain / LlamaIndex",
          ],
        },
        {
          title: "MarTech",
          skills: [
            "Marketo API",
            "Salesforce CRM",
            "HubSpot",
            "CDP Architecture",
            "Marketing Automation",
          ],
        },
        {
          title: "SaaS Architecture",
          skills: [
            "Multi-tenant Systems",
            "Stripe Billing",
            "Usage-based Pricing",
            "Event-driven Design",
            "PostgreSQL",
          ],
        },
        {
          title: "Infrastructure",
          skills: ["Docker/Kubernetes", "AWS", "Redis", "Render", "Vercel"],
        },
      ],
    },
    cta: {
      heading: "Let\u2019s build something great",
      description:
        "Looking for an engineer who can ship AI systems, integrate complex data pipelines, and architect for scale.",
      button: "Get in touch",
    },
    projects: {
      heading: "Personal Projects",
      description:
        "A collection of personal production systems spanning AI, marketing automation, and SaaS infrastructure.",
      filterAll: "All",
      empty: "No projects in this category yet.",
    },
    categories: {
      "ai-service": "AI Service",
      martech: "MarTech",
      saas: "SaaS",
      infrastructure: "Infrastructure",
      sns: "SNS",
    },
    status: {
      production: "Production",
      archived: "Archived",
      wip: "WIP",
    },
    about: {
      heading: "About",
      bioSections: [
        {
          heading: "Developer",
          text: "Full-stack engineer with a Java/Spring Boot backend foundation and hands-on experience across React/Next.js, Node.js, Python/FastAPI, MySQL, Redis, and Docker. I approach software from the backend out — designing APIs, data pipelines, and system architecture before wiring up the frontend. Outside of work, I build production-grade personal SaaS and AI projects: a multimodal RAG platform (Cortexa) and a multi-tenant billing infrastructure, both built end-to-end from scratch.",
        },
        {
          heading: "AI MarTech Specialist",
          text: "At Park Systems, I own the marketing technology stack end-to-end. I designed the Marketo-Salesforce real-time integration architecture that cut data error rates from 40% to under 1%, built an automated lead scoring system (Demographic / Firmographic / Behavioral) that syncs nurtured leads directly to Salesforce Opportunities, and implemented the Marketo → PMM → AWS S3 → Tableau BI pipeline used for global KPI reporting. I also built the in-house PMM platform (Java/Spring Boot) and developed AEM-based web pages with Marketo API integrations, including the Smart Simulator product feature.",
        },
        {
          heading: "Communication",
          text: "Business English fluent. I trained overseas branch marketers across multiple countries on the full PMM-Marketo-Salesforce Revenue Cycle Model (MAL→MQL→SAL→SQL→WIN) in English, and provided on-site support for NANOscientific Symposium events in Germany, Thailand, and India. Comfortable leading cross-functional discussions with global sales, marketing, and engineering stakeholders.",
        },
      ],
      links: { github: "GitHub", linkedin: "LinkedIn", email: "Email" },
      expertiseHeading: "Expertise",
      experienceHeading: "Experience",
      experience: [
        {
          role: "Marketo-CRM Integration Lead",
          company: "Park Systems Co., Ltd.",
          period: "Jan 2025 — Present",
          description:
            "Designed Marketo-Salesforce real-time integration architecture; reduced data error rate from 40% to under 1%. Built automated lead scoring system (Demographic / Firmographic / Behavioral) with Salesforce Opportunity sync. Established company-wide Revenue Cycle Model (MAL→MQL→SAL→SQL→WIN) and data conventions.",
        },
        {
          role: "Marketing Platform Engineer",
          company: "Park Systems Co., Ltd.",
          period: "Nov 2023 — Present",
          description:
            "Built Java/Spring-based in-house marketing platform (PMM) with Marketo template management, UTM standardization, QR/badge scan, and lead automation. Designed Marketo → PMM → AWS S3 → Tableau BI pipeline for global KPI reporting. Developed AEM web pages and Marketo API integrations; launched Smart Simulator product feature. Trained overseas branch marketers on the full system in English.",
        },
        {
          role: "Backend Engineering Bootcamp",
          company: "Software Engineering Program",
          period: "Oct 2023",
          description:
            "Completed enterprise-level Java/Spring backend development bootcamp covering system design, REST APIs, database modeling, and cloud deployment.",
        },
      ],
    },
    footer: {
      builtWith: "Built with Next.js + MDX.",
    },
    notFound: {
      code: "404",
      heading: "Page not found",
      description: "The page you\u2019re looking for doesn\u2019t exist.",
      goHome: "Go home",
    },
    project: {
      backToProjects: "All Personal Projects",
      impact: "Impact",
      techStackLabel: "Tech Stack",
    },
  },
  ko: {
    nav: {
      home: "홈",
      projects: "개인 프로젝트",
      about: "소개",
    },
    hero: {
      badge: "새로운 기회를 찾고 있습니다",
      headline1: "AI MarTech &",
      headlineAccent: "풀스택",
      headline2: "엔지니어",
      description:
        "프로덕션 AI 인프라, MarTech 통합 레이어, 확장 가능한 SaaS 시스템을 구축합니다. RAG 파이프라인부터 Salesforce 동기화 아키텍처까지.",
      viewProjects: "개인 프로젝트 보기",
      aboutMe: "소개 보기",
      stats: [
        { value: "50k+", label: "일일 AI 쿼리" },
        { value: "2M+", label: "CRM 레코드/일" },
        { value: "$10M", label: "구축한 ARR 시스템" },
      ],
    },
    featured: {
      eyebrow: '{"// 주요 작업"}',
      heading: "선택된 개인 프로젝트",
      viewAll: "전체 보기",
    },
    skills: {
      eyebrow: '{"// 역량"}',
      heading: "제가 만드는 것",
      domains: [
        {
          title: "AI 시스템",
          skills: [
            "RAG 파이프라인",
            "멀티모달 LLM",
            "벡터 데이터베이스",
            "비동기 ML 추론",
            "LangChain / LlamaIndex",
          ],
        },
        {
          title: "MarTech",
          skills: [
            "Marketo API",
            "Salesforce CRM",
            "HubSpot",
            "CDP 아키텍처",
            "마케팅 자동화",
          ],
        },
        {
          title: "SaaS 아키텍처",
          skills: [
            "멀티테넌트 시스템",
            "Stripe 결제",
            "사용량 기반 가격",
            "이벤트 기반 설계",
            "PostgreSQL",
          ],
        },
        {
          title: "인프라",
          skills: ["Kubernetes", "AWS EKS", "Redis", "Kafka", "Terraform"],
        },
      ],
    },
    cta: {
      heading: "함께 멋진 것을 만들어요",
      description:
        "AI 시스템을 구축하고, 복잡한 데이터 파이프라인을 통합하며, 확장성을 고려한 아키텍처를 설계할 수 있는 엔지니어를 찾고 계신다면 연락주세요.",
      button: "연락하기",
    },
    projects: {
      heading: "개인 프로젝트",
      description:
        "AI, 마케팅 자동화, SaaS 인프라를 아우르는 개인 프로덕션 시스템 모음입니다.",
      filterAll: "전체",
      empty: "이 카테고리에 프로젝트가 아직 없습니다.",
    },
    categories: {
      "ai-service": "AI 서비스",
      martech: "MarTech",
      saas: "SaaS",
      infrastructure: "인프라",
      sns: "SNS",
    },
    status: {
      production: "프로덕션",
      archived: "보관됨",
      wip: "개발 중",
    },
    about: {
      heading: "소개",
      bioSections: [
        {
          heading: "개발자",
          text: "Java/Spring Boot 백엔드를 기반으로 React/Next.js, Node.js, Python/FastAPI, MySQL, Redis, Docker 등 다양한 풀스택 경험을 보유한 엔지니어입니다. API 설계, 데이터 파이프라인, 시스템 아키텍처를 먼저 구성한 후 프론트엔드를 연결하는 백엔드 중심 접근 방식을 취합니다. 업무 외적으로 멀티모달 RAG 플랫폼(Cortexa)과 멀티테넌트 빌링 인프라 등 프로덕션 수준의 개인 SaaS·AI 프로젝트를 처음부터 직접 구축하고 있습니다.",
        },
        {
          heading: "AI MarTech 전문가",
          text: "파크시스템스에서 마케팅 기술 스택 전반을 설계하고 운영합니다. 데이터 오류율을 40%에서 1% 미만으로 개선한 Marketo-Salesforce 실시간 연동 아키텍처를 설계하고, Demographic/Firmographic/Behavioral 기반 리드 스코어링 자동화 시스템(Salesforce Opportunity 자동 동기화)을 구축했습니다. 또한 Marketo → PMM → AWS S3 → Tableau BI 파이프라인을 구현하여 글로벌 KPI 대시보드를 운영하고, Java/Spring Boot 기반 사내 PMM 플랫폼과 Marketo API가 연동된 AEM 웹페이지(Smart Simulator 포함)를 직접 개발했습니다.",
        },
        {
          heading: "커뮤니케이션",
          text: "비즈니스 영어 유창. 해외 지사 마케터를 대상으로 PMM-Marketo-Salesforce Revenue Cycle Model(MAL→MQL→SAL→SQL→WIN) 전체 시스템을 영어로 교육하였으며, 독일·태국·인도 NANOscientific Symposium 현장을 직접 지원했습니다. 글로벌 영업·마케팅·엔지니어링 이해관계자들과의 교차 기능적 논의를 주도한 경험이 있습니다.",
        },
      ],
      links: { github: "GitHub", linkedin: "LinkedIn", email: "이메일" },
      expertiseHeading: "전문 기술",
      experienceHeading: "경력",
      experience: [
        {
          role: "Marketo-CRM 연동 설계 담당",
          company: "파크시스템스 주식회사",
          period: "2025.01 — 현재",
          description:
            "Marketo-Salesforce 실시간 연동 아키텍처 설계 및 구현으로 데이터 오류율 40% → 1% 미만으로 개선. 리드 스코어링 자동화 시스템(Demographic/Firmographic/Behavioral) 구축 및 Salesforce Opportunity 자동 동기화. 전사 공통 Revenue Cycle Model(MAL→MQL→SAL→SQL→WIN) 및 데이터 컨벤션 수립.",
        },
        {
          role: "마케팅 플랫폼 개발 담당",
          company: "파크시스템스 주식회사",
          period: "2023.11 — 현재",
          description:
            "Java/Spring 기반 사내 마케팅 관리 플랫폼(PMM) 개발 — Marketo 템플릿 관리, UTM 표준화, QR/명함 스캔, 리드 자동화 기능 포함. Marketo → PMM → AWS S3 → Tableau BI 파이프라인 설계로 글로벌 KPI 대시보드 운영. AEM 기반 웹페이지 및 Marketo API 연동 개발, Smart Simulator 런칭. 해외 지사 마케터 대상 전체 시스템 영어 교육 진행.",
        },
        {
          role: "백엔드 소프트웨어 엔지니어링 부트캠프",
          company: "소프트웨어 엔지니어링 교육",
          period: "2023.10",
          description:
            "엔터프라이즈 레벨의 Java/Spring 백엔드 개발 부트캠프 수료. 시스템 설계, REST API, 데이터베이스 모델링, 클라우드 배포 과정 포함.",
        },
      ],
    },
    footer: {
      builtWith: "Next.js + MDX로 제작되었습니다.",
    },
    notFound: {
      code: "404",
      heading: "페이지를 찾을 수 없습니다",
      description: "찾으시는 페이지가 존재하지 않습니다.",
      goHome: "홈으로 가기",
    },
    project: {
      backToProjects: "모든 개인 프로젝트",
      impact: "임팩트",
      techStackLabel: "기술 스택",
    },
  },
} as const;

export type Translations = typeof translations.en;
