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
    id: "demo-01",
    theme: "fullstack",
    slot: "SLOT_02",
    port: ":3001",
    status: "coming_soon",
    image: null,
    fullUiImage: null,
    platforms: "Web Cloud • REST API • RBAC",
    demoUrl: null,
    repoUrl: null,
    stack: ["TypeScript", "React", "Tailwind CSS", "PHP"],
    pt: {
      title: "Plataforma Web Full-Stack",
      themeLabel: "Web Full-Stack",
      category: "WEB APP // FULL-STACK",
      description:
        "Aplicação web completa com autenticação, painel operacional e integração REST. Em preparação para deploy.",
      highlights: [
        "Autenticação segura e controle de acesso por perfil",
        "Dashboard operacional responsivo em tempo real",
        "Arquitetura modular integrada via API REST",
      ],
    },
    en: {
      title: "Full-Stack Web Platform",
      themeLabel: "Full-Stack Web",
      category: "WEB APP // FULL-STACK",
      description:
        "Complete web application with authentication, operational dashboard, and REST integration. Preparing for deployment.",
      highlights: [
        "Secure authentication and role-based access control",
        "Responsive real-time operational dashboard",
        "Modular architecture powered by REST APIs",
      ],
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
