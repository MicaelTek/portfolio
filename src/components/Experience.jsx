import React from "react";
import { motion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";
import { useLanguage } from "../contexts/LanguageContext";

const TerminalCard = ({
  role,
  company,
  period,
  command,
  description,
  responsibilities,
}) => {
  const { t } = useLanguage();
  return (
    <div className="border-2 border-current rounded-lg bg-white dark:bg-black p-1 w-full h-full z-10 relative shadow-lg group md:hover:scale-[1.02] transition-transform duration-300 flex flex-col">
      {/* Cabeçalho da Janela */}
      <div className="border-b-2 border-current pb-1 mb-2 flex justify-between items-center px-2 bg-gray-50 dark:bg-gray-900/50">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full border border-current bg-red-400"></div>
          <div className="w-2.5 h-2.5 rounded-full border border-current bg-yellow-400"></div>
          <div className="w-2.5 h-2.5 rounded-full border border-current bg-green-400"></div>
        </div>
        <div className="text-[10px] font-mono opacity-60 truncate max-w-[200px] flex items-center gap-1">
          <span className="hidden sm:inline">{t.experience.userSystem}:</span>
          <span>{command}</span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-4 font-mono relative overflow-hidden flex-grow flex flex-col">
        {/* Efeito de sobreposição de scanline */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]"></div>

        <div className="text-xs opacity-50 mb-3 flex items-center gap-2 flex-shrink-0">
          <span className="text-green-500">➜</span>
          <span>cat role_info.json</span>
        </div>

        <div className="mb-3 flex-shrink-0">
          <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
            {role}
          </h3>
          <div className="flex justify-between text-xs opacity-60 font-mono mt-1 border-b border-dashed border-current/20 pb-2">
            <span className="font-bold">{company}</span>
            <span>{period}</span>
          </div>
        </div>

        <div className="pl-4 border-l-2 border-gray-200 dark:border-gray-800 mb-4 flex-grow">
          <p className="opacity-80 text-sm leading-relaxed mb-3">
            {description}
          </p>
          {responsibilities && (
            <ul className="list-disc list-inside text-xs opacity-70 space-y-1">
              {responsibilities.map((item, i) => {
                const parts = item.split(":");
                const hasTitle = parts.length > 1;
                return (
                  <li key={i}>
                    {hasTitle ? (
                      <>
                        <strong className="text-cyan-600 dark:text-cyan-400">
                          {parts[0]}:
                        </strong>
                        {parts.slice(1).join(":")}
                      </>
                    ) : (
                      item
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Status do Rodapé */}
        <div className="mt-auto pt-2 border-t border-dashed border-current/30 text-[10px] flex justify-between opacity-60 flex-shrink-0">
          <span>
            {t.experience.status}{" "}
            <span className="text-green-500">{t.experience.active}</span>
          </span>
          <span>
            {t.experience.mode}{" "}
            <span className="text-blue-500">{t.experience.rw}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

const NetworkCableTree = () => {
  // Forma SVG do Conector RJ45 (Estilo Wireframe)
  const RJ45Connector = ({ x, y, rotation, color }) => (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Contorno do Corpo do Conector */}
      <path
        d="M-15,-10 L15,-10 L15,14 L-15,14 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {/* Contorno da Aba */}
      <path
        d="M-8,-14 L8,-14 L8,-10 L-8,-10 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {/* Contorno da Área dos Pinos */}
      <path
        d="M-12,14 L12,14 L12,22 L-12,22 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {/* Linhas dos Pinos */}
      <line x1="-9" y1="14" x2="-9" y2="22" stroke={color} strokeWidth="1" />
      <line x1="-6" y1="14" x2="-6" y2="22" stroke={color} strokeWidth="1" />
      <line x1="-3" y1="14" x2="-3" y2="22" stroke={color} strokeWidth="1" />
      <line x1="0" y1="14" x2="0" y2="22" stroke={color} strokeWidth="1" />
      <line x1="3" y1="14" x2="3" y2="22" stroke={color} strokeWidth="1" />
      <line x1="6" y1="14" x2="6" y2="22" stroke={color} strokeWidth="1" />
      <line x1="9" y1="14" x2="9" y2="22" stroke={color} strokeWidth="1" />
    </g>
  );

  // Caminhos dos Cabos
  // Pontos de início ajustados para alinhar com a nova posição da Caixa de Título

  // Cabo 1 (Ciano): Topo para Esquerda 1
  const path1 = "M 480,80 L 480,150 C 480,200 450,220 230,220";
  // Cabo 2 (Azul): Topo para Direita
  const path2 = "M 520,80 L 520,500 C 520,550 550,570 770,570";
  // Cabo 3 (Verde): Topo para Esquerda 2 (Posição do tronco médio)
  const path3 = "M 500,80 L 500,850 C 500,900 450,920 230,920";

  return (
    <div className="absolute inset-0 pointer-events-none hidden md:block">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Máscara para Efeito Wireframe (Cabos Ocos) */}
          <mask id="wireframe-mask">
            {/* 1. Desenha linhas brancas grossas (o corpo do cabo) */}
            <path d={path1} stroke="white" strokeWidth="14" fill="none" />
            <path d={path2} stroke="white" strokeWidth="14" fill="none" />
            <path d={path3} stroke="white" strokeWidth="14" fill="none" />

            {/* 2. Desenha linhas pretas mais finas (o centro oco) */}
            {/* Isso recorta o meio, criando o efeito de contorno */}
            <path d={path1} stroke="black" strokeWidth="8" fill="none" />
            <path d={path2} stroke="black" strokeWidth="8" fill="none" />
            <path d={path3} stroke="black" strokeWidth="8" fill="none" />
          </mask>
        </defs>

        {/* Aplica Máscara aos Cabos Coloridos */}
        <g mask="url(#wireframe-mask)">
          {/* Cabos Base */}
          <path d={path1} stroke="#06b6d4" strokeWidth="14" fill="none" />
          <path d={path2} stroke="#3b82f6" strokeWidth="14" fill="none" />
          <path d={path3} stroke="#22c55e" strokeWidth="14" fill="none" />

          {/* Camada de Animação de Fluxo de Dados */}
          {/* Linhas tracejadas movendo-se "para cima" em direção ao cérebro */}
          <path
            d={path1}
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="10 20"
            style={{ animation: "cable-flow 1s linear infinite reverse" }}
          />
          <path
            d={path2}
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="10 20"
            style={{ animation: "cable-flow 1s linear infinite reverse" }}
          />
          <path
            d={path3}
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="10 20"
            style={{ animation: "cable-flow 1s linear infinite reverse" }}
          />
        </g>

        {/* Conectores (Desenhados no topo) */}
        <RJ45Connector x="200" y="220" rotation="-90" color="#06b6d4" />
        <RJ45Connector x="800" y="570" rotation="90" color="#3b82f6" />
        <RJ45Connector x="200" y="920" rotation="-90" color="#22c55e" />
      </svg>
    </div>
  );
};

const MobileTripodCables = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 pointer-events-none md:hidden z-0"
    >
      <svg
        className="w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 1000"
      >
        <defs>
          <linearGradient id="cableGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Cabo 1 (Extrema Esquerda) */}
        <path
          d="M 50,0 C 50,50 20,50 20,100 L 20,1000"
          stroke="url(#cableGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />

        {/* Cabo 2 (Meio Esquerda) */}
        <path
          d="M 50,0 C 50,50 35,50 35,100 L 35,1000"
          stroke="url(#cableGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />

        {/* Cabo 3 (Centro) */}
        <path
          d="M 50,0 L 50,1000"
          stroke="url(#cableGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />

        {/* Cabo 4 (Meio Direita) */}
        <path
          d="M 50,0 C 50,50 65,50 65,100 L 65,1000"
          stroke="url(#cableGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />

        {/* Cabo 5 (Extrema Direita) */}
        <path
          d="M 50,0 C 50,50 80,50 80,100 L 80,1000"
          stroke="url(#cableGradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />
      </svg>
    </motion.div>
  );
};

const Experience = () => {
  const isMobile = useIsMobile();
  const { t } = useLanguage();

  const experiences = t.experience.jobs.map((job, index) => ({
    ...job,
    command:
      index === 0
        ? "micael@samuelpessoa:~/specialist"
        : index === 1
        ? "micael@samuelpessoa:~/intern"
        : "micael@virtu:~/dev-intern",
    side: index % 2 === 0 ? "left" : "right",
  }));

  return (
    <section className="py-12 md:py-20 min-h-screen relative">
      <div className="relative max-w-6xl mx-auto px-4 md:px-0">
        {/* Título do Cérebro da Rede (Movido para dentro do container relativo) */}
        <div className="flex flex-col items-center mb-12 md:mb-24 relative z-20">
          <div className="inline-flex flex-col items-center bg-white dark:bg-gray-900 border-2 border-current rounded-lg p-4 shadow-lg relative z-20">
            <h2 className="text-2xl md:text-4xl font-bold flex items-center gap-3 px-4">
              {t.experience.title}
              <span className="font-mono text-xl md:text-2xl text-cyan-500">
                &lt;/&gt;
              </span>
            </h2>

            {/* Decoração da Porta - Sequência Animada */}
            <div className="flex justify-between w-full mt-2 px-2 opacity-50">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i, index) => (
                  <div
                    key={i}
                    className="w-3 h-2 border border-current rounded-[1px]"
                    style={{
                      animation: `blink-sequence 2s infinite`,
                      animationDelay: `${index * 0.2}s`,
                    }}
                  ></div>
                ))}
              </div>
              <div className="text-[10px] font-mono">NET_MOD_V1</div>
            </div>
          </div>
        </div>

        {/* Linhas de Fundo da Árvore Tecnológica - Apenas Desktop */}
        <NetworkCableTree />

        {/* Cabos do Tripé Móvel - Camada de Fundo */}
        <div className="absolute top-[100px] left-0 w-full bottom-0 z-0">
          <MobileTripodCables />
        </div>

        {/* Container dos Cards */}
        <div className="flex flex-col gap-12 md:gap-32 pb-8 md:pb-0 relative z-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row md:items-center ${
                exp.side === "left" ? "md:justify-start" : "md:justify-end"
              } relative`}
            >
              <motion.div
                initial={{ opacity: 0, y: isMobile ? 50 : 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`w-full md:w-[40%] z-10 ${
                  exp.side === "left" ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <TerminalCard {...exp} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
