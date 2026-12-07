/**
 * Configuração dos slides temáticos do Hub Portfólio.
 *
 * Escalável para infinitos projetos sem aumentar a altura da página:
 * - Adicione novos itens em `projectsData` usando um `theme` existente
 *   ("automation", "fullstack", "agents") ou crie um novo tema.
 * - Para publicar um projeto: altere `status` para "live", informe `image`,
 *   `fullUiImage` (opcional para o Lightbox), `demoUrl` e `repoUrl`.
 */

import inconnectCoverImg from "../assets/inconnect-card-cover.png";
import inconnectFullUiImg from "../assets/inconnect-preview.png";
import finazCoverImg from "../assets/finaz-card-cover.png";
import finazFullUiImg from "../assets/finaz-preview.png";

export const projectsData = [
  {
    id: "inconnect",
    theme: "automation",
    slot: "SLOT_01",
    port: "v1.1.0",
    status: "live",
    image: inconnectCoverImg,
    fullUiImage: inconnectFullUiImg,
    platforms: "Win • macOS • Linux (x64/ARM64)",
    demoUrl: "https://micaeltek.github.io/InConnect/demo/",
    repoUrl: "https://github.com/MicaelTek/InConnect",
    stack: [
      "Python",
      "PySide6",
      "QtWebEngine",
      "Local AI CLIs",
      "GitHub Actions",
    ],
    pt: {
      title: "InConnect",
      themeLabel: "IA & Automação",
      category: "DESKTOP APP // IA LOCAL & AUTOMAÇÃO",
      description:
        "Aplicação desktop multiplataforma para networking cadenciado no LinkedIn, unindo sessão real embarcada e personalização de convites 1-a-1 com IA local.",
      highlights: [
        "WebView integrado com controle seguro de cadência diária",
        "Leitura universal de planilhas (.xlsx, .ods, CSV e Google Sheets)",
        "Notas 1-a-1 via CLIs locais (Agy, Claude, Codex) sem API keys",
      ],
    },
    en: {
      title: "InConnect",
      themeLabel: "AI & Automation",
      category: "DESKTOP APP // LOCAL AI & AUTOMATION",
      description:
        "Cross-platform desktop application for cadenced LinkedIn networking, combining an embedded live session with 1-to-1 invite personalization powered by local AI.",
      highlights: [
        "Embedded WebView with safe daily cadence controls",
        "Universal spreadsheet ingestion (.xlsx, .ods, CSV & Google Sheets)",
        "Zero-API-key 1-to-1 notes via local AI CLIs (Agy, Claude, Codex)",
      ],
    },
  },
  {
    id: "finaz",
    theme: "fullstack",
    slot: "SLOT_02",
    port: "Beta Pública",
    status: "live",
    image: finazCoverImg,
    fullUiImage: finazFullUiImg,
    platforms: "Finaz • Full-Stack & Finanças",
    demoUrl: "https://finaz.micaelsantos.com.br/demo",
    liveUrl: "https://finaz.micaelsantos.com.br",
    repoUrl: null,
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Node.js 22",
      "Express",
      "Prisma",
      "PostgreSQL 16",
      "Docker",
      "GitHub Actions",
      "Playwright E2E",
    ],
    pt: {
      title: "Finaz",
      themeLabel: "Full-Stack",
      stageTag: "Beta Pública",
      statusBadge: "BETA PÚBLICA • NO AR",
      subtitleLine: "Finaz • Full-Stack & Finanças",
      category: "FULL-STACK // FINANCIAL EMERALD",
      demoLabel: "Explorar Demo em 1 Clique",
      liveLabel: "Acessar Aplicação",
      description:
        "Plataforma full-stack de finanças pessoais multiusuário com fluxo de caixa anual, planejamento 50/30/20, importação de extratos (OFX/CSV/PDF), renda fixa CDI/SELIC com taxas BACEN e demonstração interativa em 1 clique isolada em banco próprio.",
      highlights: [
        "Cálculos monetários em centavos (@finaz/shared), fluxo de caixa 12M, planejamento 50/30/20 e importação OFX/CSV/PDF",
        "Demo em 1 clique (/demo) em PostgreSQL fisicamente isolado com Prisma Proxy read-only e 12 meses sintéticos",
        "Auth multiusuário (HttpOnly, CSRF, 2FA TOTP, Google OAuth), investimentos CDI/SELIC (BACEN) e IA opcional BYOK",
      ],
      caseStudy: {
        summary:
          "O Finaz é uma aplicação web full-stack projetada para controle financeiro pessoal transparente, com todos os cálculos monetários executados em centavos e composições próprias para desktop e smartphone sob a identidade Financial Emerald. Oferece autenticação multiusuário completa (verificação de e-mail, TOTP 2FA, recuperação de conta e Google OAuth opcional), gestão de transações e parcelamentos, fluxo de caixa diário/mensal/comparativo de 12 meses, planejamento 50/30/20, importação idempotente de extratos OFX/CSV/PDF com deduplicação, projeção diária de investimentos CDI/SELIC via séries públicas do Banco Central e assistente de IA opcional exclusivamente no modelo BYOK (chave própria do usuário). A demonstração pública em /demo roda em um banco PostgreSQL fisicamente isolado, pré-populado com 12 meses de dados sintéticos e bloqueio de mutações imposto no servidor (403 DEMO_READ_ONLY).",
        features: [
          "Visão geral com saldo líquido, receitas, despesas, patrimônio estimado e experiência desktop + mobile próprias",
          "Transações com busca, filtros avançados, compras parceladas e categorização",
          "Fluxo de caixa diário, mensal e comparativo de 12 meses",
          "Planejamento financeiro 50/30/20 por categoria",
          "Importação de extratos bancários OFX, CSV e PDF com revisão e deduplicação",
          "Investimentos pós-fixados (CDI/SELIC) com aportes, resgates e projeção diária BACEN",
          "Assistente de IA opcional exclusivamente via BYOK (OpenAI ou Gemini), desativado na demonstração",
          "Autenticação multiusuário com cookies HttpOnly, CSRF, verificação de e-mail, 2FA (TOTP) e Google OAuth opcional",
          "Demonstração interativa em 1 clique (/demo) em banco isolado somente leitura",
        ],
        differentiators: [
          "Monorepo pnpm com contratos e cálculos monetários em centavos compartilhados (@finaz/shared).",
          "Ambiente /demo fisicamente isolado em container postgres-demo dedicado com AsyncLocalStorage + Prisma Proxy somente leitura e chaves de sessão derivadas via HKDF.",
          "Proteções de produção na beta pública: rate limiting por IP, honeypot, filtro de e-mails descartáveis, anti-enumeração, teto diário de envio de e-mails e política estrita BYOK-only para IA.",
          "CI/CD reproduzível com imagens imutáveis por SHA no GHCR, backup pré-deploy com teste automático de restauração isolada (--network none) e suítes Playwright E2E multi-navegador em containers.",
        ],
      },
    },
    en: {
      title: "Finaz",
      themeLabel: "Full-Stack",
      stageTag: "Public Beta",
      statusBadge: "PUBLIC BETA • LIVE",
      subtitleLine: "Finaz • Full-Stack & Personal Finance",
      category: "FULL-STACK // FINANCIAL EMERALD",
      demoLabel: "1-Click Live Demo",
      liveLabel: "Open Application",
      description:
        "Multi-user full-stack personal finance platform with 12-month cash flow, 50/30/20 budgeting, bank statement import (OFX/CSV/PDF), CDI/SELIC fixed-income tracking via Central Bank rates, and a 1-click live demo on an isolated database.",
      highlights: [
        "Integer-cent monetary engine (@finaz/shared), 12M cash flow, 50/30/20 planning & OFX/CSV/PDF import",
        "1-click /demo isolated on a dedicated PostgreSQL container with read-only Prisma Proxy",
        "Multi-user auth (HttpOnly, CSRF, TOTP 2FA, Google OAuth), CDI/SELIC projections & strict BYOK AI",
      ],
      caseStudy: {
        summary:
          "Finaz is a full-stack web application engineered for transparent personal finance management, executing all monetary math in integer cents with dedicated desktop and mobile compositions under the Financial Emerald identity. It provides complete multi-user authentication (email verification, TOTP 2FA, account recovery, and optional Google OAuth), transaction and installment tracking, daily/monthly/12-month comparative cash flow, 50/30/20 budgeting, idempotent OFX/CSV/PDF statement import with deduplication, daily CDI/SELIC yield projections powered by Brazilian Central Bank series, and an optional strict BYOK AI assistant. The public /demo runs on a physically isolated PostgreSQL instance pre-populated with 12 months of synthetic data and server-enforced read-only mutation blocking (403 DEMO_READ_ONLY).",
        features: [
          "Overview with net balance, income, expenses, estimated net worth, and dedicated desktop + mobile views",
          "Transactions with search, advanced filters, installments, and categorization",
          "Daily, monthly, and 12-month comparative cash flow",
          "50/30/20 financial planning by category",
          "OFX, CSV, and PDF bank statement import with review and deduplication",
          "Fixed-income investments (CDI/SELIC) with contributions, redemptions, and daily Central Bank projection",
          "Optional strict BYOK AI assistant (OpenAI or Gemini), disabled in the public demo",
          "Multi-user authentication with HttpOnly cookies, CSRF, email verification, TOTP 2FA, and optional Google OAuth",
          "1-click interactive demo (/demo) on a physically isolated read-only database",
        ],
        differentiators: [
          "pnpm monorepo with shared contracts and integer-cent monetary calculations (@finaz/shared).",
          "Physically isolated /demo environment on a dedicated postgres-demo container using AsyncLocalStorage + read-only Prisma Proxy and HKDF-derived session keys.",
          "Public beta production protections: IP rate limiting, honeypot, disposable email filtering, anti-enumeration, daily email cap, and strict BYOK-only AI policy.",
          "Reproducible CI/CD with immutable SHA-tagged GHCR images, pre-deploy backup with isolated restore verification (--network none), and containerized multi-browser Playwright E2E suites.",
        ],
      },
    },
  },
  {
    id: "demo-02",
    theme: "agents",
    slot: "SLOT_03",
    port: ":3002",
    status: "coming_soon",
    image: null,
    fullUiImage: null,
    platforms: "Multi-Agent Runtime • Áudio & Texto",
    demoUrl: null,
    repoUrl: null,
    stack: ["Python", "TypeScript", "LLMs", "Agentes de IA"],
    pt: {
      title: "Orquestração & Agentes de IA",
      themeLabel: "Agentes de IA",
      category: "AI ENGINEERING // AGENTS",
      description:
        "Fluxo multiagente com processamento de áudio/texto e automação inteligente de tarefas. Em preparação para deploy.",
      highlights: [
        "Orquestração coordenada de múltiplos agentes especializados",
        "Pipeline multimodal de transcrição de áudio e análise textual",
        "Execução autônoma de rotinas com validação humana",
      ],
    },
    en: {
      title: "AI Agent Orchestration",
      themeLabel: "AI Agents",
      category: "AI ENGINEERING // AGENTS",
      description:
        "Multi-agent workflow with audio/text processing and intelligent task automation. Preparing for deployment.",
      highlights: [
        "Coordinated orchestration of specialized AI agents",
        "Multimodal audio transcription and text analysis pipeline",
        "Autonomous task execution with human-in-the-loop checkpoints",
      ],
    },
  },
];
