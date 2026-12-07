import React, { createContext, useState, useContext } from "react";

const LanguageContext = createContext();

export const translations = {
  pt: {
    nav: {
      about: "Sobre",
      projects: "Projetos",
      experience: "Experiência",
      qualifications: "Qualificações",
      contact: "Contato",
      connectVia: "CONECTAR_VIA",
      downloadCv: "Baixar CV",
      lightMode: "Modo Claro",
      darkMode: "Modo Escuro",
    },
    hero: {
      statusBadge: "online • Fortaleza, CE",
      role: "Engenharia de Software Full-Stack & IA Aplicada",
      subtitle:
        "Arquitetura de sistemas web, automação de processos e orquestração de agentes de IA — da infraestrutura à interface.",
      ctaProjects: "Ver Projetos",
      ctaCv: "Baixar CV",
      ctaContact: "Contato",
      scroll: "Rolar",
      metrics: [
        {
          badge: "MULTI-ESCALA",
          title: "Orquestração de Agentes de IA",
          description:
            "Fluxos autônomos e multiagentes aplicados a operações reais.",
        },
        {
          badge: "+60 USUÁRIOS ATIVOS",
          title: "Criador & Mantenedor de Projetos",
          description:
            "Sistemas corporativos em produção com sustentação contínua.",
        },
        {
          badge: "END-TO-END",
          title: "Arquitetura Full-Stack & APIs",
          description:
            "Do servidor e integrações à interface web de alta performance.",
        },
      ],
    },
    about: {
      cmd: "$ cat ./sobre-mim.md",
      tag: "01 // SOBRE MIM",
      title: "Engenharia da infra ao produto",
      profilePath: "micael@profile:~/avatar",
      status: "STATUS",
      loaded: "ONLINE",
      intro:
        "Sou Analista de TI e Desenvolvedor Full-Stack em formação contínua em Engenharia de Software com IA Aplicada. Minha base sólida em infraestrutura e servidores me permite projetar aplicações resilientes, entendendo o ciclo completo do sistema — do deploy e integrações de API à experiência final do usuário.",
      pillars: [
        {
          title: "Autonomia Comprovada",
          text: "Liderança técnica em projetos corporativos completos, atuando da arquitetura e tomada de decisão à implantação em produção.",
        },
        {
          title: "Versatilidade Full-Stack",
          text: "Desenvolvimento de plataformas customizadas em TypeScript, React e PHP, integrando ecossistemas como Bitrix24 e Google Workspace.",
        },
        {
          title: "Foco em Resolução & IA",
          text: "Automação de fluxos operacionais, RPA e orquestração de agentes de IA para resolver gargalos reais de negócio.",
        },
      ],
      closing:
        "Hoje foco na convergência entre engenharia web moderna e inteligência artificial aplicada para construir ferramentas rápidas, confiáveis e escaláveis.",
      coreSkills: "Stack Principal",
    },
    projects: {
      cmd: "$ ls ./projetos --all",
      tag: "02 // HUB DE PROJETOS",
      title: "Projetos & Demos",
      subtitle:
        "Aplicações open-source, automações e sistemas de Engenharia Full-Stack e IA Aplicada.",
      comingSoon: "EM BREVE",
      live: "NO AR",
      lockedStatus: "BLOQUEADO",
      lockedLabel: "ACESSO RESTRITO // AGUARDANDO DEPLOY",
      previewPlaceholder: "homepage_preview.png — aguardando deploy",
      viewDemo: "Ver Demo",
      viewCode: "Código",
      visitApp: "Acessar Aplicação",
      expandPreview: "Ver interface completa",
      tabCover: "Destaques",
      tabFullUi: "Interface Completa",
      tabCase: "Ficha Técnica",
      caseFeaturesTitle: "Funcionalidades Implementadas",
      caseDiffTitle: "Diferenciais de Engenharia",
      closePreview: "Fechar visualização",
      allThemes: "Todos",
      prevSlide: "Projeto anterior",
      nextSlide: "Próximo projeto",
      pauseAuto: "Pausar rotação automática",
      resumeAuto: "Retomar rotação automática",
      awaitingDeployBtn: "Deploy em preparação",
      inProgressNote: "2 projetos no ar • 1 demo em preparação",
    },
    experience: {
      cmd: "$ trace ./trajetoria.sys",
      tag: "03 // TRAJETÓRIA",
      title: "Experiência Profissional",
      subtitle:
        "Evolução técnica conectando infraestrutura, desenvolvimento web full-stack e IA aplicada.",
      coreLabel: "NEURAL_CLOUD // AI_CORE",
      statusLabel: "STATUS",
      active: "ATIVO",
      completed: "CONCLUÍDO",
      modeLabel: "AMBIENTE",
      production: "PRODUÇÃO",
      readonly: "READ-ONLY",
      jobs: [
        {
          isCurrent: true,
          command: "micael@samuelpessoa:~/ai-arch",
          role: "Analista de TI",
          company: "Laboratório Samuel Pessoa",
          period: "Set 2026 - Atual",
          location: "Presencial",
          description:
            "Liderança técnica na arquitetura, desenvolvimento e sustentação do ecossistema digital interno, atendendo diretamente a uma operação de 60 a 80 colaboradores.",
          responsibilities: [
            "Plataforma Full-Stack: Arquitetura e desenvolvimento customizado integrado ao Bitrix24 com PHP no back-end e TypeScript + Tailwind CSS 4 no front-end.",
            "IA Aplicada: Orquestração de fluxos inteligentes com 6 agentes de IA (via Maestri), incorporando transcrição de áudio e assistência automatizada.",
            "Integrações & Produto: Conexão via API com o ecossistema Google Workspace (Agenda, Drive e Gmail) e módulo corporativo de registro de ponto.",
          ],
        },
        {
          isCurrent: false,
          command: "micael@samuelpessoa:~/systems-rpa",
          role: "Analista de Sistemas e Suporte A1/A2",
          company: "Laboratório Samuel Pessoa",
          period: "Set 2025 - Ago 2026",
          location: "Híbrido",
          description:
            "Desenvolvimento de automações internas, integrações laboratoriais e sustentação de sistemas web e suporte técnico N1/N2.",
          responsibilities: [
            "Automação & RPA: Criação de sistema interno de chamados automatizado e RPA de aprovações de compras conectando solicitantes, supervisores e financeiro.",
            "Interoperabilidade & Web: Integração com sistema laboratorial LIS (Softlab) e migração da pesquisa de satisfação para WordPress/Elementor com QR Code.",
            "Operações: Gerenciamento de hospedagem, portais institucionais e atendimento técnico A1/A2.",
          ],
        },
        {
          isCurrent: false,
          command: "micael@samuelpessoa:~/it-intern",
          role: "Estagiário de TI",
          company: "Laboratório Samuel Pessoa",
          period: "Mai 2024 - Ago 2025",
          location: "Presencial",
          description:
            "Suporte técnico com foco em manutenção de hardware/software, redes e administração de sistemas laboratoriais.",
          responsibilities: [
            "Diagnósticos e reparos em estações de trabalho e impressoras.",
            "Auxílio na administração do sistema interno, fundamentos de banco de dados e integração.",
            "Suporte a colaboradores em demandas de rede, acesso e documentação de procedimentos.",
          ],
        },
        {
          isCurrent: false,
          command: "micael@virtu:~/dev-intern",
          role: "Estagiário de TI",
          company: "Agência Virtù",
          period: "Jan 2024 - Mai 2024",
          location: "Belém, PA",
          description:
            "Experiência prática combinando assistência técnica e fundamentos de desenvolvimento web front-end.",
          responsibilities: [
            "Desenvolvimento de páginas em HTML5, CSS3 e JavaScript para projetos internos.",
            "Prototipagem com React, consumo de APIs e versionamento com Git/GitHub.",
            "Apoio ao time técnico na manutenção de equipamentos e instalação de softwares.",
          ],
        },
      ],
    },
    certificates: {
      cmd: "$ cat ./qualificacoes.json",
      tag: "04 // QUALIFICAÇÕES",
      title: "Formação & Certificações",
      subtitle: "Base acadêmica em andamento e certificações técnicas.",
      academicTitle: "Formação Acadêmica",
      certsTitle: "Certificações Técnicas",
      inProgress: "Em andamento",
      completed: "Concluído",
      copyId: "Copiar ID",
      copied: "Copiado!",
      consoleCmd: "credentials --list --verified",
      verifiedBadge: "VERIFICADO",
      academic: [
        {
          title: "Engenharia de Software em IA Aplicada",
          issuer: "UNIPDS",
          period: "Em andamento",
          badge: "Pós / Especialização",
          isActive: true,
        },
        {
          title: "Análise e Desenvolvimento de Sistemas",
          issuer: "UNIASSELVI",
          period: "Ago 2022 - Ago 2025",
          badge: "CST • Concluído",
          isActive: false,
        },
      ],
      certs: [
        {
          title: "Fundamentos de Lógica de Programação",
          issuer: "Fundação Bradesco",
          date: "Nov 2023",
          cred: "5B0181AB-21C2-4DA9-8344-C9F3FBD7569D",
          badge: "Certificado",
        },
        {
          title: "NLW IA",
          issuer: "Rocketseat",
          date: "Set 2023",
          cred: "1f1e4cf8-8602-4f3c-94fb-5a06ebd5eebc",
          badge: "Certificado",
        },
        {
          title: "Discover",
          issuer: "Rocketseat",
          date: "Ago 2023",
          cred: "bb789a32-1b7c-4261-a5a1-1df9723613e0",
          badge: "Certificado",
        },
      ],
    },
    footer: {
      cmd: "$ ping micael@contato",
      ctaTitle: "Vamos construir algo juntos?",
      ctaButton: "Enviar mensagem",
      tagline: "Disponível para projetos Full-Stack, automação e IA aplicada.",
      developedBy: "Desenvolvido por",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      qualifications: "Qualifications",
      contact: "Contact",
      connectVia: "CONNECT_VIA",
      downloadCv: "Download CV",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
    },
    hero: {
      statusBadge: "online • Fortaleza, Brazil",
      role: "Full-Stack Software Engineering & Applied AI",
      subtitle:
        "Web systems architecture, process automation, and AI agent orchestration — from infrastructure to user interface.",
      ctaProjects: "View Projects",
      ctaCv: "Download CV",
      ctaContact: "Contact",
      scroll: "Scroll",
      metrics: [
        {
          badge: "MULTI-SCALE",
          title: "AI Agent Orchestration",
          description:
            "Autonomous multi-agent workflows built for real operations.",
        },
        {
          badge: "60+ ACTIVE USERS",
          title: "Project Creator & Maintainer",
          description:
            "Production corporate systems with continuous evolution.",
        },
        {
          badge: "END-TO-END",
          title: "Full-Stack & API Architecture",
          description:
            "From server and integrations to high-craft web interfaces.",
        },
      ],
    },
    about: {
      cmd: "$ cat ./about-me.md",
      tag: "01 // ABOUT ME",
      title: "Engineering from infra to product",
      profilePath: "micael@profile:~/avatar",
      status: "STATUS",
      loaded: "ONLINE",
      intro:
        "I am an IT Analyst and Full-Stack Developer currently advancing in Software Engineering with Applied AI. My solid background in infrastructure and servers lets me design resilient applications across the entire lifecycle — from deployment and API integrations to the end-user experience.",
      pillars: [
        {
          title: "Proven Autonomy",
          text: "Technical leadership in end-to-end corporate projects, handling architecture, technical decisions, and production rollouts.",
        },
        {
          title: "Full-Stack Versatility",
          text: "Building custom platforms with TypeScript, React, and PHP, integrating ecosystems such as Bitrix24 and Google Workspace.",
        },
        {
          title: "Resolution & Applied AI",
          text: "Operational workflow automation, RPA, and AI agent orchestration focused on solving real business bottlenecks.",
        },
      ],
      closing:
        "Currently focused on combining modern web engineering with applied artificial intelligence to deliver fast, reliable, and scalable tools.",
      coreSkills: "Core Stack",
    },
    projects: {
      cmd: "$ ls ./projects --all",
      tag: "02 // PROJECTS HUB",
      title: "Projects & Demos",
      subtitle:
        "Open-source applications, automations, and Full-Stack & Applied AI engineering projects.",
      comingSoon: "COMING SOON",
      live: "LIVE",
      lockedStatus: "LOCKED",
      lockedLabel: "RESTRICTED // AWAITING DEPLOY",
      previewPlaceholder: "homepage_preview.png — awaiting deploy",
      viewDemo: "Live Demo",
      viewCode: "Source",
      visitApp: "Open Application",
      expandPreview: "Inspect full UI",
      tabCover: "Highlights",
      tabFullUi: "Full App UI",
      tabCase: "Case & Architecture",
      caseFeaturesTitle: "Implemented Capabilities",
      caseDiffTitle: "Engineering Highlights",
      closePreview: "Close preview",
      allThemes: "All",
      prevSlide: "Previous project",
      nextSlide: "Next project",
      pauseAuto: "Pause autoplay",
      resumeAuto: "Resume autoplay",
      awaitingDeployBtn: "Deployment in progress",
      inProgressNote: "2 live projects • 1 demo in preparation",
    },
    experience: {
      cmd: "$ trace ./experience.sys",
      tag: "03 // EXPERIENCE",
      title: "Work Experience",
      subtitle:
        "Technical progression connecting infrastructure, full-stack web development, and applied AI.",
      coreLabel: "NEURAL_CLOUD // AI_CORE",
      statusLabel: "STATUS",
      active: "ACTIVE",
      completed: "COMPLETED",
      modeLabel: "ENV",
      production: "PRODUCTION",
      readonly: "READ-ONLY",
      jobs: [
        {
          isCurrent: true,
          command: "micael@samuelpessoa:~/ai-arch",
          role: "IT Analyst",
          company: "Laboratório Samuel Pessoa",
          period: "Sep 2026 - Present",
          location: "On-site",
          description:
            "Technical leadership in architecture, development, and maintenance of the internal digital ecosystem serving 60 to 80 employees.",
          responsibilities: [
            "Full-Stack Platform: Custom architecture integrated with Bitrix24 using PHP on the back-end and TypeScript + Tailwind CSS 4 on the front-end.",
            "Applied AI: Intelligent workflow orchestration with 6 AI agents (via Maestri), incorporating audio transcription and automated assistance.",
            "Integrations & Product: API integrations with Google Workspace (Calendar, Drive, Gmail) and a corporate time-tracking module.",
          ],
        },
        {
          isCurrent: false,
          command: "micael@samuelpessoa:~/systems-rpa",
          role: "Systems Analyst & A1/A2 Support",
          company: "Laboratório Samuel Pessoa",
          period: "Sep 2025 - Aug 2026",
          location: "Hybrid",
          description:
            "Internal automation engineering, laboratory system integrations, web maintenance, and L1/L2 technical support.",
          responsibilities: [
            "Automation & RPA: Built an automated internal ticketing flow and purchasing approval RPA connecting requesters, supervisors, and finance.",
            "Interoperability & Web: LIS (Softlab) integration and migration of satisfaction surveys to WordPress/Elementor with QR Codes.",
            "Operations: Hosting and institutional website management alongside A1/A2 technical support.",
          ],
        },
        {
          isCurrent: false,
          command: "micael@samuelpessoa:~/it-intern",
          role: "IT Intern",
          company: "Laboratório Samuel Pessoa",
          period: "May 2024 - Aug 2025",
          location: "On-site",
          description:
            "Technical support focused on hardware/software maintenance, networking, and laboratory system administration.",
          responsibilities: [
            "Workstation and printer diagnostics and repairs.",
            "Assisted in internal system administration, database fundamentals, and integrations.",
            "Network and access support for staff, plus operational procedure documentation.",
          ],
        },
        {
          isCurrent: false,
          command: "micael@virtu:~/dev-intern",
          role: "IT Intern",
          company: "Agência Virtù",
          period: "Jan 2024 - May 2024",
          location: "Belém, Brazil",
          description:
            "Hands-on experience combining technical support and front-end web development fundamentals.",
          responsibilities: [
            "Built pages using HTML5, CSS3, and JavaScript for internal projects.",
            "Prototyped interfaces with React, API integrations, and Git/GitHub version control.",
            "Supported the technical team with hardware maintenance and software provisioning.",
          ],
        },
      ],
    },
    certificates: {
      cmd: "$ cat ./qualifications.json",
      tag: "04 // QUALIFICATIONS",
      title: "Education & Certifications",
      subtitle: "Ongoing academic specialization and technical credentials.",
      academicTitle: "Academic Background",
      certsTitle: "Technical Certifications",
      inProgress: "In progress",
      completed: "Completed",
      copyId: "Copy ID",
      copied: "Copied!",
      consoleCmd: "credentials --list --verified",
      verifiedBadge: "VERIFIED",
      academic: [
        {
          title: "Software Engineering in Applied AI",
          issuer: "UNIPDS",
          period: "In progress",
          badge: "Postgrad / Specialization",
          isActive: true,
        },
        {
          title: "Systems Analysis and Development",
          issuer: "UNIASSELVI",
          period: "Aug 2022 - Aug 2025",
          badge: "CST • Completed",
          isActive: false,
        },
      ],
      certs: [
        {
          title: "Programming Logic Fundamentals",
          issuer: "Fundação Bradesco",
          date: "Nov 2023",
          cred: "5B0181AB-21C2-4DA9-8344-C9F3FBD7569D",
          badge: "Certificate",
        },
        {
          title: "NLW AI",
          issuer: "Rocketseat",
          date: "Sep 2023",
          cred: "1f1e4cf8-8602-4f3c-94fb-5a06ebd5eebc",
          badge: "Certificate",
        },
        {
          title: "Discover",
          issuer: "Rocketseat",
          date: "Aug 2023",
          cred: "bb789a32-1b7c-4261-a5a1-1df9723613e0",
          badge: "Certificate",
        },
      ],
    },
    footer: {
      cmd: "$ ping micael@contact",
      ctaTitle: "Let's build something together?",
      ctaButton: "Get in touch",
      tagline: "Open to Full-Stack engineering, automation, and applied AI projects.",
      developedBy: "Built by",
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("pt");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "pt" ? "en" : "pt"));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
