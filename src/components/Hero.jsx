import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center relative overflow-hidden">
      <div className="z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-9xl font-black tracking-tighter mb-4 font-sans bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400"
        >
          MICAEL SANTOS<span className="text-current">_</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-3xl font-mono text-gray-600 dark:text-gray-400"
        >
          Analista de Sistemas
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
