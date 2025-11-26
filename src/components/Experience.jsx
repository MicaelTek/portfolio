import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Tech Lead",
    command: "root@Radareav:~/projects/lead",
    description: "Orquestração de microsserviços, migração para Kubernetes, redução de 40% no tempo de build.",
    side: "left"
  },
  {
    role: "Tech Lead",
    command: "user@Unavra:~/frontend",
    description: "Desenvolvimento de SPA com React e Redux, implementação de design system, otimização de performance.",
    side: "right"
  },
  {
    role: "Desenvolvedor Frontend",
    command: "user@Unavra:~/frontend",
    description: "Desenvolvimento de SPA com React e Redux, implementação de design system, otimização de performance.",
    side: "left"
  }
];

const TerminalCard = ({ role, command, description }) => (
  <div className="border-2 border-current rounded-lg bg-white dark:bg-black p-0 overflow-hidden max-w-sm w-full z-10 relative">
    <div className="bg-black text-white px-3 py-1 text-xs font-mono flex items-center gap-2">
      <span>&gt;_</span>
      <span className="opacity-70 truncate">{command}</span>
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-2">{role}</h3>
      <p className="opacity-80 font-mono text-sm leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);

const Experience = () => {
  return (
    <section className="py-20 min-h-screen">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold flex items-center justify-center gap-4">
          EXPERIÊNCIAS <span className="text-gray-400 font-mono text-3xl">&lt;/&gt;</span>
        </h2>
      </div>

      <div className="relative max-w-5xl mx-auto flex flex-col items-center">
        {/* Central Line / Tree Trunk */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-current md:-translate-x-1/2 opacity-20"></div>

        {/* Connector End (Network Icon) */}
        <div className="absolute bottom-0 left-4 md:left-1/2 transform -translate-x-1/2 translate-y-full text-4xl opacity-50">
          <div className="w-8 h-8 border-2 border-current rounded flex items-center justify-center bg-white dark:bg-black">
            <div className="w-4 h-4 bg-current rounded-sm"></div>
          </div>
        </div>

        <div className="w-full space-y-12 md:space-y-24 pl-12 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center w-full ${exp.side === 'left' ? 'md:justify-start' : 'md:justify-end'} relative`}
            >
              {/* Desktop Connector Line */}
              <div className={`hidden md:block absolute top-1/2 w-1/2 h-1 bg-current opacity-20 ${exp.side === 'left' ? 'right-0' : 'left-0'}`}></div>
              <div className={`hidden md:block absolute top-1/2 w-4 h-4 border-2 border-current rounded-full bg-white dark:bg-black z-20 left-1/2 -translate-x-1/2 -translate-y-1/2`}></div>
              
              {/* Mobile Connector Dot */}
              <div className="md:hidden absolute left-[-29px] top-8 w-4 h-4 border-2 border-current rounded-full bg-white dark:bg-black z-20"></div>

              <div className={`w-full md:w-[45%] ${exp.side === 'left' ? 'md:pr-12' : 'md:pl-12'}`}>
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
