import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaAws } from 'react-icons/fa';
import { SiTypescript } from 'react-icons/si';

const About = () => {
  return (
    <section className="py-20 flex flex-col md:flex-row gap-12 items-center justify-center min-h-screen">
      {/* Profile Image Column */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative w-full max-w-md"
      >
        <div className="border-2 border-current rounded-lg p-2 bg-white dark:bg-black">
          {/* Window Header */}
          <div className="border-b-2 border-current pb-2 mb-2 flex justify-between items-center px-2 text-xs font-mono opacity-70">
            <span>&lt;pitxoooo type Yallo="mission software; erunmodeV == Bool"&gt;</span>
          </div>
          {/* Image Placeholder */}
          <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-800 w-full overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Window Footer */}
          <div className="border-t-2 border-current pt-2 mt-2 text-xs font-mono opacity-70">
            <span>&lt;/desenvolvedor["ut-lisosscb"]&gt;</span>
          </div>
        </div>
      </motion.div>

      {/* Content Column */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="max-w-xl"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-8 flex items-center gap-4">
          SOBRE MIM <span className="text-gray-400 font-mono text-3xl">&lt;/&gt;</span>
        </h2>
        
        <div className="space-y-6 text-lg md:text-xl leading-relaxed opacity-90 font-mono">
          <p>
            Especialista em arquiteturas de microsserviços escaláveis e interfaces reativas de alta performance. Foco em Clean Code, TDD e integração contínua (CI/CD) para entregar software robusto.
          </p>
          <p>
            Apaixonado por resolver problemas complexos com algoritmos eficientes e padrões de design modernos. Contribuo ativamente em projetos open-source e estou sempre atualizado com o ecossistema JS/TS.
          </p>
        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6 font-mono">Core Skills</h3>
          <div className="flex gap-4">
            {[FaReact, FaNodeJs, SiTypescript, FaAws].map((Icon, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="w-16 h-16 border-2 border-current rounded-xl flex items-center justify-center text-3xl hover:bg-current hover:text-white dark:hover:text-black transition-colors duration-300"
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
