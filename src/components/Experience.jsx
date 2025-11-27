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
  <div className="border-2 border-current rounded-lg bg-white dark:bg-black p-1 w-full h-full z-10 relative shadow-lg group md:hover:scale-[1.02] transition-transform duration-300 flex flex-col">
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
    <div className="p-4 font-mono relative overflow-hidden flex-grow flex flex-col">
      {/* Scanline effect overlay */}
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
      <div className="mt-auto pt-2 border-t border-dashed border-current/30 text-[10px] flex justify-between opacity-60 flex-shrink-0">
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

const NetworkCableTree = () => {
  // RJ45 Connector SVG Shape (Wireframe Style)
  const RJ45Connector = ({ x, y, rotation, color }) => (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Connector Body Outline */}
      <path
        d="M-15,-10 L15,-10 L15,14 L-15,14 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {/* Tab Outline */}
      <path
        d="M-8,-14 L8,-14 L8,-10 L-8,-10 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {/* Pins Area Outline */}
      <path
        d="M-12,14 L12,14 L12,22 L-12,22 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      {/* Pins Lines */}
      <line x1="-9" y1="14" x2="-9" y2="22" stroke={color} strokeWidth="1" />
      <line x1="-6" y1="14" x2="-6" y2="22" stroke={color} strokeWidth="1" />
      <line x1="-3" y1="14" x2="-3" y2="22" stroke={color} strokeWidth="1" />
      <line x1="0" y1="14" x2="0" y2="22" stroke={color} strokeWidth="1" />
      <line x1="3" y1="14" x2="3" y2="22" stroke={color} strokeWidth="1" />
      <line x1="6" y1="14" x2="6" y2="22" stroke={color} strokeWidth="1" />
      <line x1="9" y1="14" x2="9" y2="22" stroke={color} strokeWidth="1" />
    </g>
  );

  // Cable Paths
  // Adjusted start points to align with the new Title Box position (approx y=80-100)
  
  // Cable 1 (Cyan): Top to Left 1
  const path1 = "M 480,80 L 480,150 C 480,200 450,220 230,220";
  // Cable 2 (Blue): Top to Right
  const path2 = "M 520,80 L 520,500 C 520,550 550,570 770,570";
  // Cable 3 (Green): Top to Left 2 (Middle trunk position)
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
          {/* Mask for Wireframe Effect (Hollow Cables) */}
          <mask id="wireframe-mask">
            {/* 1. Draw thick white lines (the cable body) */}
            <path d={path1} stroke="white" strokeWidth="14" fill="none" />
            <path d={path2} stroke="white" strokeWidth="14" fill="none" />
            <path d={path3} stroke="white" strokeWidth="14" fill="none" />
            
            {/* 2. Draw thinner black lines (the hollow center) */}
            {/* This cuts out the middle, creating the outline effect */}
            <path d={path1} stroke="black" strokeWidth="8" fill="none" />
            <path d={path2} stroke="black" strokeWidth="8" fill="none" />
            <path d={path3} stroke="black" strokeWidth="8" fill="none" />
          </mask>
        </defs>

        {/* Apply Mask to Colored Cables */}
        <g mask="url(#wireframe-mask)">
          {/* Base Cables */}
          <path d={path1} stroke="#06b6d4" strokeWidth="14" fill="none" />
          <path d={path2} stroke="#3b82f6" strokeWidth="14" fill="none" />
          <path d={path3} stroke="#22c55e" strokeWidth="14" fill="none" />
          
          {/* Data Flow Animation Layer */}
          {/* Dashed lines moving "up" towards the brain */}
          <path 
            d={path1} 
            stroke="rgba(255,255,255,0.5)" 
            strokeWidth="4" 
            fill="none" 
            strokeDasharray="10 20"
            style={{ animation: 'cable-flow 1s linear infinite reverse' }}
          />
          <path 
            d={path2} 
            stroke="rgba(255,255,255,0.5)" 
            strokeWidth="4" 
            fill="none" 
            strokeDasharray="10 20"
            style={{ animation: 'cable-flow 1s linear infinite reverse' }}
          />
          <path 
            d={path3} 
            stroke="rgba(255,255,255,0.5)" 
            strokeWidth="4" 
            fill="none" 
            strokeDasharray="10 20"
            style={{ animation: 'cable-flow 1s linear infinite reverse' }}
          />
        </g>

        {/* Connectors (Drawn on top) */}
        <RJ45Connector x="200" y="220" rotation="-90" color="#06b6d4" />
        <RJ45Connector x="800" y="570" rotation="90" color="#3b82f6" />
        <RJ45Connector x="200" y="920" rotation="-90" color="#22c55e" />

      </svg>
    </div>
  );
};

const MobileNetworkCables = () => {
  // Vertical cables dropping from the title box to the card area
  // Fanning out to cover more space
  
  const path1 = "M 50,0 L 50,10 C 50,40 10,50 10,80"; // Far Left
  const path2 = "M 50,0 L 50,20 C 50,50 30,60 30,80"; // Mid Left
  const path3 = "M 50,0 L 50,80"; // Center
  const path4 = "M 50,0 L 50,20 C 50,50 70,60 70,80"; // Mid Right
  const path5 = "M 50,0 L 50,10 C 50,40 90,50 90,80"; // Far Right

  return (
    <div className="absolute top-[75px] left-0 w-full h-[80px] pointer-events-none md:hidden z-0 opacity-90">
      <svg
        className="w-full h-full"
        viewBox="0 0 100 80"
        preserveAspectRatio="none"
      >
        {/* Wireframe effect for mobile cables */}
        {/* Outer White (Thick) */}
        <path d={path1} stroke="white" strokeWidth="3" fill="none" />
        <path d={path2} stroke="white" strokeWidth="3" fill="none" />
        <path d={path3} stroke="white" strokeWidth="3" fill="none" />
        <path d={path4} stroke="white" strokeWidth="3" fill="none" />
        <path d={path5} stroke="white" strokeWidth="3" fill="none" />
        
        {/* Inner Black (Hollow) */}
        <path d={path1} stroke="black" strokeWidth="1.5" fill="none" />
        <path d={path2} stroke="black" strokeWidth="1.5" fill="none" />
        <path d={path3} stroke="black" strokeWidth="1.5" fill="none" />
        <path d={path4} stroke="black" strokeWidth="1.5" fill="none" />
        <path d={path5} stroke="black" strokeWidth="1.5" fill="none" />
        
        {/* Colored Static Lines (No Animation) */}
        <path d={path1} stroke="#22c55e" strokeWidth="3" fill="none" className="opacity-80" />
        <path d={path2} stroke="#06b6d4" strokeWidth="3" fill="none" className="opacity-80" />
        <path d={path3} stroke="#3b82f6" strokeWidth="3" fill="none" className="opacity-80" />
        <path d={path4} stroke="#06b6d4" strokeWidth="3" fill="none" className="opacity-80" />
        <path d={path5} stroke="#22c55e" strokeWidth="3" fill="none" className="opacity-80" />

        {/* Connectors at the bottom */}
        <circle cx="10" cy="80" r="2.5" fill="#22c55e" stroke="white" strokeWidth="0.5" />
        <circle cx="30" cy="80" r="2.5" fill="#06b6d4" stroke="white" strokeWidth="0.5" />
        <circle cx="50" cy="80" r="2.5" fill="#3b82f6" stroke="white" strokeWidth="0.5" />
        <circle cx="70" cy="80" r="2.5" fill="#06b6d4" stroke="white" strokeWidth="0.5" />
        <circle cx="90" cy="80" r="2.5" fill="#22c55e" stroke="white" strokeWidth="0.5" />
      </svg>
    </div>
  );
};

const Experience = () => {
  return (
    <section className="py-12 md:py-20 min-h-screen relative">
      
      <div className="relative max-w-6xl mx-auto">
        {/* Network Brain Title (Moved inside relative container) */}
        <div className="flex justify-center mb-16 md:mb-24 relative z-20">
          <div className="inline-flex flex-col items-center bg-white dark:bg-gray-900 border-2 border-current rounded-lg p-4 shadow-lg relative">

            
            <h2 className="text-2xl md:text-4xl font-bold flex items-center gap-3 px-4">
              EXPERIÊNCIAS
              <span className="font-mono text-xl md:text-2xl text-cyan-500">
                &lt;/&gt;
              </span>
            </h2>
            
            {/* Port Decor - Animated Sequence */}
            <div className="flex justify-between w-full mt-2 px-2 opacity-50">
               <div className="flex gap-1">
                 {[1,2,3,4].map((i, index) => (
                   <div 
                     key={i} 
                     className="w-3 h-2 border border-current rounded-[1px]"
                     style={{
                       animation: `blink-sequence 2s infinite`,
                       animationDelay: `${index * 0.2}s`
                     }}
                   ></div>
                 ))}
               </div>
               <div className="text-[10px] font-mono">NET_MOD_V1</div>
            </div>
          </div>
        </div>

        {/* Tech Tree Background Lines - Desktop Only */}
        <NetworkCableTree />
        
        {/* Mobile Network Cables */}
        <MobileNetworkCables />

        {/* Mobile Slider Container */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-6 md:gap-32 px-6 md:px-0 pb-8 md:pb-0 scrollbar-hide touch-pan-y">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`flex-shrink-0 w-[85vw] md:w-full snap-center flex flex-col md:flex-row md:items-center ${
                exp.side === "left" ? "md:justify-start" : "md:justify-end"
              } relative touch-pan-y`}
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`w-full min-h-[600px] md:min-h-0 md:h-auto md:w-[40%] z-10 ${
                  exp.side === "left" ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <TerminalCard {...exp} />
              </motion.div>
            </div>
          ))}
        </div>
        
        {/* Mobile Scroll Indicator Hint */}
        <div className="md:hidden flex justify-center gap-2 mt-4 opacity-50">
           {experiences.map((_, i) => (
             <div key={i} className="w-2 h-2 rounded-full bg-current"></div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
// End of component
