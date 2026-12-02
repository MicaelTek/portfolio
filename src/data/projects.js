/**
 * Configuração dos slots de projetos do Hub Portfólio.
 *
 * Para publicar um projeto hospedado:
 * 1. Altere `status` de "coming_soon" para "live"
 * 2. Importe a imagem da homepage (ex: import demo1Img from "../assets/demo1.png") e atribua em `image`
 * 3. Preencha `demoUrl` e `repoUrl` (ou deixe null se for repositório privado)
 * 4. Atualize `pt` e `en` com título, categoria e descrição reais
 */

export const projectsData = [
  {
    id: "demo-01",
    slot: "SLOT_01",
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
    slot: "SLOT_02",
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
  {
    id: "demo-03",
    slot: "SLOT_03",
    port: ":3003",
    status: "coming_soon",
    image: null,
    demoUrl: null,
    repoUrl: null,
    stack: ["n8n", "Google APIs", "Bitrix24", "Webhooks"],
    pt: {
      title: "Hub de Automação & APIs",
      category: "AUTOMATION // INTEGRATIONS",
      description:
        "Pipeline de integração entre ecossistemas corporativos, webhooks e disparo automatizado de fluxos. Em preparação para deploy.",
    },
    en: {
      title: "Automation & APIs Hub",
      category: "AUTOMATION // INTEGRATIONS",
      description:
        "Integration pipeline connecting corporate ecosystems, webhooks, and automated workflow triggers. Preparing for deployment.",
    },
  },
];
