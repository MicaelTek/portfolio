import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaPython, FaJs } from "react-icons/fa";
import profileImg from "../assets/profile.webp";
import useIsMobile from "../hooks/useIsMobile";

const N8nIcon = (props) => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 24 24"
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <title>n8n</title>
    <path d="M21.4737 5.6842c-1.1772 0-2.1663.8051-2.4468 1.8947h-2.8955c-1.235 0-2.289.893-2.492 2.111l-.1038.623a1.263 1.263 0 0 1-1.246 1.0555H11.289c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947s-2.1663.8051-2.4467 1.8947H4.973c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947C1.1311 9.4737 0 10.6047 0 12s1.131 2.5263 2.5263 2.5263c1.1772 0 2.1663-.8051 2.4468-1.8947h1.4223c.2804 1.0896 1.2696 1.8947 2.4467 1.8947 1.1772 0 2.1663-.8051 2.4468-1.8947h1.0008a1.263 1.263 0 0 1 1.2459 1.0555l.1038.623c.203 1.218 1.257 2.111 2.492 2.111h.3692c.2804 1.0895 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263c-1.1772 0-2.1664.805-2.4468 1.8947h-.3692a1.263 1.263 0 0 1-1.246-1.0555l-.1037-.623A2.52 2.52 0 0 0 13.9607 12a2.52 2.52 0 0 0 .821-1.4794l.1038-.623a1.263 1.263 0 0 1 1.2459-1.0555h2.8955c.2805 1.0896 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263m0 1.2632a1.263 1.263 0 0 1 1.2631 1.2631 1.263 1.263 0 0 1-1.2631 1.2632 1.263 1.263 0 0 1-1.2632-1.2632 1.263 1.263 0 0 1 1.2632-1.2631M2.5263 10.7368A1.263 1.263 0 0 1 3.7895 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 1.2632 12a1.263 1.263 0 0 1 1.2631-1.2632m6.3158 0A1.263 1.263 0 0 1 10.1053 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 7.579 12a1.263 1.263 0 0 1 1.2632-1.2632m10.1053 3.7895a1.263 1.263 0 0 1 1.2631 1.2632 1.263 1.263 0 0 1-1.2631 1.2631 1.263 1.263 0 0 1-1.2632-1.2631 1.263 1.263 0 0 1 1.2632-1.2632"></path>
  </svg>
);

const About = () => {
  const isMobile = useIsMobile();

  return (
    <section className="py-8 md:py-20 flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center min-h-screen">
      {/* Profile Image Column */}
      <motion.div
        initial={{ opacity: 0, y: isMobile ? -50 : 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative w-full max-w-[280px] md:max-w-md"
      >
        <div className="border-2 border-current rounded-lg p-1 bg-white dark:bg-black w-full shadow-2xl relative group">
          {/* Window Header */}
          <div className="border-b-2 border-current pb-1 mb-2 flex justify-between items-center px-2 bg-gray-50 dark:bg-gray-900/50">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full border border-current bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full border border-current bg-yellow-400"></div>
              <div className="w-2.5 h-2.5 rounded-full border border-current bg-green-400"></div>
            </div>
            <div className="text-[10px] font-mono opacity-60 truncate flex items-center gap-1">
              <span>user@profile:</span>
              <span>~/me.jpg</span>
            </div>
          </div>

          {/* Image Container */}
          <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-800 w-full overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700 ease-in-out group-hover:shadow-inner">
            <img
              src={profileImg}
              alt="Profile"
              className="w-full h-full object-cover"
            />
            {/* Color Overlay */}
            <div className="absolute inset-0 bg-indigo-500/10 opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]"></div>
          </div>

          {/* Window Footer */}
          <div className="mt-2 pt-2 border-t border-dashed border-current/30 text-[10px] flex justify-between opacity-60 font-mono">
            <span>IMG_SIZE: 4MB</span>
            <span>
              STATUS: <span className="text-green-500 dark:text-green-400">LOADED</span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Content Column */}
      <motion.div
        initial={{ opacity: 0, x: isMobile ? 0 : 50, y: isMobile ? -50 : 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        className="max-w-xl text-center md:text-left px-4"
      >
        <h2 className="text-2xl md:text-6xl font-bold mb-6 flex items-center justify-center md:justify-start gap-3 md:gap-4">
          SOBRE MIM{" "}
          <span className="font-mono text-xl md:text-3xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-500">
            &lt;/&gt;
          </span>
        </h2>

        <div className="space-y-4 md:space-y-6 text-base md:text-xl leading-relaxed opacity-90 font-mono">
          <p>
            Sou Analista de Sistemas e Especialista em TI, formado em Análise e
            Desenvolvimento de Sistemas, com experiência em infraestrutura, implatação de sistemas e
            desenvolvimento web.
          </p>
          <p>
            Atuo como PJ no Laboratório Samuel Pessoa, onde lidero projetos de
            inovação digital que conectam o sistema laboratorial (LIS) a novas
            soluções de gestão, análise de dados e captação de clientes.
          </p>
          <p>
            Tenho base sólida em JavaScript e React, e atualmente aprofundo meus
            conhecimentos em Python, com foco em automação e inteligência
            artificial aplicada à operação e análise de negócios. Busco
            oportunidades que unam desenvolvimento, automação e impacto real no
            crescimento de empresas.
          </p>
        </div>

        <div className="mt-8 md:mt-12">
          <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 font-mono">Core Skills</h3>
          <div className="flex gap-3 md:gap-4 justify-center md:justify-start">
            {[
              {
                Icon: FaJs,
                color: "hover:text-[#F7DF1E] hover:border-[#F7DF1E]",
              },
              {
                Icon: FaReact,
                color: "hover:text-[#61DAFB] hover:border-[#61DAFB]",
              },
              {
                Icon: FaPython,
                color: "hover:text-[#3776AB] hover:border-[#3776AB]",
              },
              {
                Icon: N8nIcon,
                color: "hover:text-[#EA4B71] hover:border-[#EA4B71]",
              },
            ].map(({ Icon, color }, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className={`w-12 h-12 md:w-16 md:h-16 border-2 border-current rounded-xl flex items-center justify-center text-2xl md:text-3xl transition-colors duration-300 ${color}`}
              >
                <Icon />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
