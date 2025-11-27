import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Especialista em TI",
    company: "Laboratório Samuel Pessoa",
    period: "Set 2025 - Atual",
    command: "micael@samuelpessoa:~/specialist",
    description:
      "Responsável pela infraestrutura tecnológica, desenvolvimento e modernização de sistemas do laboratório. Foco em automação, integração e inovação digital.",
    responsibilities: [
      "Gerencio e mantenho o site institucional e integrações LIS.",
      "Implemento novas centrais de trabalho e manutenções.",
      "Lidero projetos de desenvolvimento de novos sistemas.",
      "Implanto soluções open source (GLPI, Metabase).",
      "Administro servidores e segurança da informação.",
    ],
    side: "left",
  },
  {
    role: "Estagiário de TI",
    company: "Laboratório Samuel Pessoa",
    period: "Mai 2024 - Ago 2025",
    command: "micael@samuelpessoa:~/intern",
    description:
      "Suporte técnico com foco em manutenção de hardware/software e sistemas laboratoriais.",
    responsibilities: [
      "Diagnósticos e reparos em estações de trabalho.",
      "Auxílio na administração do sistema interno.",
      "Suporte a colaboradores em demandas de rede.",
      "Documentação de procedimentos.",
    ],
    side: "right",
  },
  {
    role: "Estagiário de TI",
    company: "Agencia Virtù",
    period: "Jan 2024 - Mai 2024",
    command: "micael@virtu:~/dev-intern",
    description:
      "Experiência diversificada em assistência técnica e desenvolvimento web.",
    responsibilities: [
      "Desenvolvimento de páginas em HTML, CSS e JS.",
      "Apoio na manutenção de equipamentos.",
      "Prototipagem com React e APIs.",
      "Versionamento com Git/GitHub.",
    ],
    side: "left",
  },
];

const TerminalCard = ({
  role,
  company,
  period,
  command,
  description,
  responsibilities,
}) => (
  <div className="border-2 border-current rounded-lg bg-white dark:bg-black p-1 w-full z-10 relative shadow-lg group hover:scale-[1.02] transition-transform duration-300">
    {/* Window Header */}
    <div className="border-b-2 border-current pb-1 mb-2 flex justify-between items-center px-2 bg-gray-50 dark:bg-gray-900/50">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full border border-current bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full border border-current bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full border border-current bg-green-400"></div>
      </div>
      <div className="text-[10px] font-mono opacity-60 truncate max-w-[200px] flex items-center gap-1">
        <span className="hidden sm:inline">user@system:</span>
        <span>{command}</span>
      </div>
    </div>

    {/* Content */}
    <div className="p-4 font-mono relative overflow-hidden">
      {/* Scanline effect overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]"></div>

      <div className="text-xs opacity-50 mb-3 flex items-center gap-2">
        <span className="text-green-500">➜</span>
        <span>cat role_info.json</span>
      </div>

      <div className="mb-3">
        <h3 className="text-xl font-bold text-green-600 dark:text-green-400">
          {role}
        </h3>
        <div className="flex justify-between text-xs opacity-60 font-mono mt-1 border-b border-dashed border-current/20 pb-2">
          <span className="font-bold">{company}</span>
          <span>{period}</span>
        </div>
      </div>

      <div className="pl-4 border-l-2 border-gray-200 dark:border-gray-800 mb-4">
        <p className="opacity-80 text-sm leading-relaxed mb-3">{description}</p>
        {responsibilities && (
          <ul className="list-disc list-inside text-xs opacity-70 space-y-1">
            {responsibilities.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer Status */}
      <div className="mt-2 pt-2 border-t border-dashed border-current/30 text-[10px] flex justify-between opacity-60">
        <span>
          STATUS: <span className="text-green-500">ACTIVE</span>
        </span>
        <span>
          MODE: <span className="text-blue-500">RW</span>
        </span>
      </div>
    </div>
  </div>
);

const TechTreeLines = () => {
  return (
    <div className="absolute inset-0 pointer-events-none hidden md:block">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="trunkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient
            id="branchGradient1"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient
            id="branchGradient2"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient
            id="branchGradient3"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>

        {/* Main Central Trunk */}
        <path
          d="M500,0 L500,1000"
          fill="none"
          stroke="url(#trunkGradient)"
          strokeWidth="4"
        />

        {/* Glowing Core Effect on Trunk */}
        <path
          d="M500,0 L500,1000"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="opacity-30"
        />

        {/* --- Connection 1 (Left - Blue) --- */}
        {/* Node on Trunk */}
        <circle
          cx="500"
          cy="150"
          r="12"
          fill="#1E1E1E"
          stroke="#60A5FA"
          strokeWidth="4"
        />
        <circle cx="500" cy="150" r="6" fill="#60A5FA" />

        {/* Angled Branch */}
        <path
          d="M500,150 L420,220 L200,220"
          fill="none"
          stroke="url(#branchGradient1)"
          strokeWidth="3"
        />
        {/* Terminal Connection Circle */}
        <circle
          cx="200"
          cy="220"
          r="8"
          fill="#1E1E1E"
          stroke="#60A5FA"
          strokeWidth="3"
        />

        {/* --- Connection 2 (Right - Purple) --- */}
        {/* Node on Trunk */}
        <circle
          cx="500"
          cy="500"
          r="12"
          fill="#1E1E1E"
          stroke="#A78BFA"
          strokeWidth="4"
        />
        <circle cx="500" cy="500" r="6" fill="#A78BFA" />

        {/* Angled Branch */}
        <path
          d="M500,500 L580,570 L800,570"
          fill="none"
          stroke="url(#branchGradient2)"
          strokeWidth="3"
        />
        {/* Terminal Connection Circle */}
        <circle
          cx="800"
          cy="570"
          r="8"
          fill="#1E1E1E"
          stroke="#A78BFA"
          strokeWidth="3"
        />

        {/* --- Connection 3 (Left - Pink) --- */}
        {/* Node on Trunk */}
        <circle
          cx="500"
          cy="850"
          r="12"
          fill="#1E1E1E"
          stroke="#F472B6"
          strokeWidth="4"
        />
        <circle cx="500" cy="850" r="6" fill="#F472B6" />

        {/* Angled Branch */}
        <path
          d="M500,850 L420,920 L200,920"
          fill="none"
          stroke="url(#branchGradient3)"
          strokeWidth="3"
        />
        {/* Terminal Connection Circle */}
        <circle
          cx="200"
          cy="920"
          r="8"
          fill="#1E1E1E"
          stroke="#F472B6"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
};

const Experience = () => {
  return (
    <section className="py-20 min-h-screen relative">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl font-bold flex items-center justify-center gap-4">
          EXPERIÊNCIAS{" "}
          <span className="font-mono text-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
            &lt;/&gt;
          </span>
        </h2>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Tech Tree Background Lines */}
        <TechTreeLines />

        {/* Mobile Line (Simple Vertical) */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-current opacity-20 md:hidden"></div>

        <div className="w-full flex flex-col gap-32">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center w-full ${
                exp.side === "left" ? "md:justify-start" : "md:justify-end"
              } relative px-4 md:px-0`}
            >
              {/* Mobile Connector Dot */}
              <div className="md:hidden absolute left-3 top-8 w-6 h-6 border-2 border-current rounded-full bg-white dark:bg-black z-20 flex items-center justify-center transform -translate-x-1/2">
                <div className="w-2 h-2 bg-current rounded-full"></div>
              </div>

              <div
                className={`w-full md:w-[40%] z-10 ${
                  exp.side === "left" ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <TerminalCard {...exp} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
