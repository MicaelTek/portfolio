/**
 * Configuração dos slots de projetos do Hub Portfólio.
 *
 * Para publicar um projeto hospedado:
 * 1. Altere `status` de "coming_soon" para "live"
 * 2. Importe a imagem da homepage (ex: import demo1Img from "../assets/demo1.png") e atribua em `image`
 * 3. Preencha `demoUrl` e `repoUrl` (ou deixe null se for repositório privado)
 * 4. Atualize `pt` e `en` com título, categoria e descrição reais
 */

import inconnectImg from "../assets/inconnect-preview.png";

export const projectsData = [
  {
    id: "inconnect",
    slot: "SLOT_01",
    port: "v1.1.0",
    status: "live",
    image: inconnectImg,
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
      category: "DESKTOP APP // IA LOCAL & AUTOMAÇÃO",
      description:
        "Aplicação desktop multiplataforma (Win, macOS e Linux — x64/ARM64) para networking cadenciado no LinkedIn com WebView integrado, leitura universal de planilhas (.xlsx, .ods, CSV e Sheets) e personalização 1-a-1 via CLIs de IA locais sem API keys.",
    },
    en: {
      title: "InConnect",
      category: "DESKTOP APP // LOCAL AI & AUTOMATION",
      description:
        "Cross-platform desktop app (Win, macOS & Linux — x64/ARM64) for cadenced LinkedIn networking with embedded WebView, universal spreadsheet support (.xlsx, .ods, CSV & Sheets), and zero-API-key personalization via local AI CLIs.",
    },
  },
  {
    id: "demo-01",
    slot: "SLOT_02",
    port: ":3001",
    status: "coming_soon",
    image: null,
    demoUrl: null,
    repoUrl: null,
    stack: ["TypeScript", "React", "Tailwind CSS", "PHP"],
    pt: {
      title: "Plataforma Web Full-Stack",
      category: "WEB APP // FULL-STACK",
      description:
        "Aplicação web completa com autenticação, painel operacional e integração REST. Em preparação para deploy.",
    },
    en: {
      title: "Full-Stack Web Platform",
      category: "WEB APP // FULL-STACK",
      description:
        "Complete web application with authentication, operational dashboard, and REST integration. Preparing for deployment.",
    },
  },
  {
    id: "demo-02",
    slot: "SLOT_03",
    port: ":3002",
    status: "coming_soon",
    image: null,
    demoUrl: null,
    repoUrl: null,
    stack: ["Python", "TypeScript", "LLMs", "Agentes de IA"],
    pt: {
      title: "Orquestração & Agentes de IA",
      category: "AI ENGINEERING // AGENTS",
      description:
        "Fluxo multiagente com processamento de áudio/texto e automação inteligente de tarefas. Em preparação para deploy.",
    },
    en: {
      title: "AI Agent Orchestration",
      category: "AI ENGINEERING // AGENTS",
      description:
        "Multi-agent workflow with audio/text processing and intelligent task automation. Preparing for deployment.",
    },
  },
];
