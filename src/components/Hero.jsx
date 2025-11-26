import React from 'react';
import { motion } from 'framer-motion';

const CircuitLines = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-30" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
    <path d="M0,300 L100,300 L150,350 L300,350" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M1000,100 L900,100 L850,150 L700,150" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M50,550 L150,550 L200,500 L300,500" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="300" cy="350" r="4" fill="currentColor" />
    <circle cx="700" cy="150" r="4" fill="currentColor" />
    <circle cx="300" cy="500" r="4" fill="currentColor" />
    {/* Add more complex paths as needed to mimic the design */}
    <path d="M400,0 L400,100 L450,150 L600,150" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
  </svg>
);

const Hero = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center relative overflow-hidden">
      <CircuitLines />
      
      <div className="z-10 text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-9xl font-black tracking-tighter mb-4 font-sans"
        >
          JOÃO SILVA<span className="text-accent">_</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-3xl font-mono text-gray-600 dark:text-gray-400"
        >
          Desenvolvedor Fullstack Sênior
        </motion.div>
      </div>

      {/* Decorative elements from design */}
      <div className="absolute left-10 bottom-20 hidden md:block opacity-20">
        <div className="flex gap-2 items-end">
          <div className="w-4 h-12 bg-current rounded-sm"></div>
          <div className="w-4 h-8 bg-current rounded-sm"></div>
          <div className="w-4 h-16 bg-current rounded-sm"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
