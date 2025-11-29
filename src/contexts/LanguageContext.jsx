import React, { createContext, useState, useContext } from "react";

const LanguageContext = createContext();

export const translations = {
  pt: {
    layout: {
      clickMe: "CLIQUE_AQUI",
      connectVia: "CONECTAR_VIA",
      actions: "AÇÕES",
      downloadCv: "Baixar CV",
      settings: "CONFIGURAÇÕES",
      lightMode: "Modo Claro",
      darkMode: "Modo Escuro",
      language: "Idioma",
      portuguese: "Português",
      english: "Inglês",
    },
    hero: {
      role: "Analista e Desenvolvedor de Sistemas",
      scrollMobile: "ROLAR",
      scrollDesktop: "Role para Baixo",
    },
    about: {
      userProfile: "usuario@perfil",
      aboutMe: "SOBRE MIM",
      description: [
        "Sou um Analista de Sistemas apaixonado por transformar problemas complexos em interfaces funcionais. Minha formação técnica é híbrida: possuo uma base sólida em Infraestrutura e Hardware, o que me dá uma vantagem competitiva para entender o ciclo completo de uma aplicação, da configuração do servidor à experiência do usuário final.",
        "O que trago para a mesa:",
        "Autonomia Comprovada: Experiência prática atuando como único desenvolvedor em projetos corporativos, liderando implantações e tomadas de decisão técnica.",
        "Versatilidade: Atuação no desenvolvimento de sistemas web customizados, automação de processos internos e integração de plataformas de gestão.",
        "Foco em Resolução: Seja criando um sistema de logística do zero ou integrando APIs para análise de dados, meu foco é entregar a solução que o negócio precisa.",
        "Minha stack principal envolve JavaScript/React e Python, mas minha maior habilidade é a adaptabilidade. Busco parceiros e empresas que valorizem proatividade e entrega de resultados.",
      ],
      coreSkills: "Principais Habilidades",
      imgSize: "TAM_IMG: 4MB",
      status: "STATUS:",
      loaded: "CARREGADO",
    },
    experience: {
      title: "EXPERIÊNCIAS",
      userSystem: "usuario@sistema",
      status: "STATUS:",
      active: "ATIVO",
      mode: "MODO:",
      rw: "LEITURA/ESCRITA",
      jobs: [
        {
          role: "Analista de Sistemas e Infraestrutura",
          company: "Laboratório Samuel Pessoa",
          period: "Set 2025 - Atual",
          description:
            "Atuação como ponto focal de tecnologia, liderando a modernização digital do laboratório através do desenvolvimento de software e integração de sistemas. Responsável por traduzir necessidades operacionais em soluções técnicas que impactam a eficiência e a captação de clientes.",
          responsibilities: [
            "Desenvolvimento de Sistemas: Criação de ferramentas internas para gestão de estoque (Almoxarifado) e expansão comercial, utilizando Python e automação para otimizar fluxos manuais.",
            "Integração e Web: Gestão e evolução do portal institucional, focando na interoperabilidade com o sistema laboratorial (LIS) para agilizar a entrega de resultados.",
            "Implantação de Soluções Open Source: Pesquisa e implementação de ecossistemas como GLPI (gestão de ativos) e Metabase (BI/Dashboards), centralizando dados para tomada de decisão estratégica.",
            "Infraestrutura e Operações: Gerenciamento de servidores e segurança da informação, garantindo a alta disponibilidade necessária para a operação contínua dos sistemas críticos.",
          ],
        },
        {
          role: "Estagiário de TI",
          company: "Laboratório Samuel Pessoa",
          period: "Mai 2024 - Ago 2025",
          description:
            "Suporte técnico com foco em manutenção de hardware/software e sistemas laboratoriais.",
          responsibilities: [
            "Diagnósticos e reparos em estações de trabalho.",
            "Auxílio na administração do sistema interno.",
            "Suporte a colaboradores em demandas de rede.",
            "Documentação de procedimentos.",
          ],
        },
        {
          role: "Estagiário de TI",
          company: "Agencia Virtù",
          period: "Jan 2024 - Mai 2024",
          description:
            "Experiência diversificada em assistência técnica e desenvolvimento web.",
          responsibilities: [
            "Desenvolvimento de páginas em HTML, CSS e JS.",
            "Apoio na manutenção de equipamentos.",
            "Prototipagem com React e APIs.",
            "Versionamento com Git/GitHub.",
          ],
        },
      ],
    },
    certificates: {
      title: "QUALIFICAÇÕES",
      subtitle: "Formação acadêmica e certificações técnicas",
      education: "Formação",
      certificate: "Certificado",
      items: {
        ads: "Análise e Desenv. de Sistemas",
        logic: "Fundamentos de Lógica",
        nlw: "NLW IA",
        discover: "Discover",
      },
    },
    footer: {
      developedBy: "Desenvolvido por",
    },
    loading: {
      systemBoot: "INICIANDO_SISTEMA",
      initCore: "Inicializando módulos centrais...",
      loadNeural: "Carregando redes neurais...",
      establishConn: "Estabelecendo conexão segura...",
    },
  },
  en: {
    layout: {
      clickMe: "CLICK_ME",
      connectVia: "CONNECT_VIA",
      actions: "ACTIONS",
      downloadCv: "Download CV",
      settings: "SETTINGS",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      language: "Language",
      portuguese: "Portuguese",
      english: "English",
    },
    hero: {
      role: "Systems Analyst and Developer",
      scrollMobile: "SCROLL",
      scrollDesktop: "Scroll Down",
    },
    about: {
      userProfile: "user@profile",
      aboutMe: "ABOUT ME",
      description: [
        "I am a Systems Analyst passionate about transforming complex problems into functional interfaces. My technical background is hybrid: I have a solid foundation in Infrastructure and Hardware, giving me a competitive advantage in understanding the full application lifecycle, from server configuration to the end-user experience.",
        "What I bring to the table:",
        "Proven Autonomy: Practical experience acting as the sole developer in corporate projects, leading deployments and technical decision-making.",
        "Versatility: Experience in custom web system development, internal process automation, and management platform integration.",
        "Focus on Resolution: Whether building a logistics system from scratch or integrating APIs for data analysis, my focus is delivering the solution the business needs.",
        "My main stack involves JavaScript/React and Python, but my greatest skill is adaptability. I seek partners and companies that value proactivity and results delivery.",
      ],
      coreSkills: "Core Skills",
      imgSize: "IMG_SIZE: 4MB",
      status: "STATUS:",
      loaded: "LOADED",
    },
    experience: {
      title: "EXPERIENCE",
      userSystem: "user@system",
      status: "STATUS:",
      active: "ACTIVE",
      mode: "MODE:",
      rw: "RW",
      jobs: [
        {
          role: "Systems and Infrastructure Analyst",
          company: "Laboratório Samuel Pessoa",
          period: "Sep 2025 - Present",
          description:
            "Acting as a technology focal point, leading the laboratory's digital modernization through software development and systems integration. Responsible for translating operational needs into technical solutions that impact efficiency and client acquisition.",
          responsibilities: [
            "Systems Development: Creation of internal tools for inventory management and commercial expansion, using Python and automation to optimize manual flows.",
            "Integration and Web: Management and evolution of the institutional portal, focusing on interoperability with the laboratory system (LIS) to speed up result delivery.",
            "Open Source Solutions Deployment: Research and implementation of ecosystems such as GLPI (asset management) and Metabase (BI/Dashboards), centralizing data for strategic decision-making.",
            "Infrastructure and Operations: Server management and information security, ensuring the high availability necessary for the continuous operation of critical systems.",
          ],
        },
        {
          role: "IT Intern",
          company: "Laboratório Samuel Pessoa",
          period: "May 2024 - Aug 2025",
          description:
            "Technical support focused on hardware/software maintenance and laboratory systems.",
          responsibilities: [
            "Diagnostics and repairs on workstations.",
            "Assistance in internal system administration.",
            "Network support for collaborators.",
            "Procedure documentation.",
          ],
        },
        {
          role: "IT Intern",
          company: "Agencia Virtù",
          period: "Jan 2024 - May 2024",
          description:
            "Diversified experience in technical assistance and web development.",
          responsibilities: [
            "Development of pages in HTML, CSS, and JS.",
            "Support in equipment maintenance.",
            "Prototyping with React and APIs.",
            "Versioning with Git/GitHub.",
          ],
        },
      ],
    },
    certificates: {
      title: "QUALIFICATIONS",
      subtitle: "Academic background and technical certifications",
      education: "Education",
      certificate: "Certificate",
      items: {
        ads: "Systems Analysis & Dev.",
        logic: "Logic Fundamentals",
        nlw: "NLW AI",
        discover: "Discover",
      },
    },
    footer: {
      developedBy: "Developed by",
    },
    loading: {
      systemBoot: "SYSTEM_BOOT",
      initCore: "Initializing core modules...",
      loadNeural: "Loading neural networks...",
      establishConn: "Establishing secure connection...",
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
