import React from "react";
import { motion } from "framer-motion";
import { FaRegHandPointer } from "react-icons/fa6";
import useIsMobile from "../hooks/useIsMobile";

const Hero = () => {
  const isMobile = useIsMobile();
  const [text, setText] = React.useState("");
  const fullText = "MICAEL SANTOS";

  React.useEffect(() => {
    let currentIndex = 0;
    let timeoutId;

    const typeChar = () => {
      if (currentIndex < fullText.length) {
        setText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
        timeoutId = setTimeout(typeChar, 150); // Typing speed
      } else {
        // Wait 10 seconds before restarting
        timeoutId = setTimeout(() => {
          currentIndex = 0;
          setText("");
          typeChar();
        }, 10000);
      }
    };

    // Start typing
    typeChar();

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section className="min-h-[100dvh] flex flex-col justify-center items-center relative overflow-hidden px-4 pb-20 md:pb-32">
      <div className="z-10 text-center flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-6xl md:text-9xl font-black tracking-tighter mb-4 font-sans bg-clip-text text-transparent text-gradient-cycle h-[1.2em] whitespace-nowrap md:whitespace-normal"
        >
          {text}<span className="text-cyan-500 animate-blink inline-block">_</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: isMobile ? -20 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-3xl font-mono text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-tight mb-12"
        >
          Analista e Desenvolvedor de Sistemas
        </motion.div>

        {/* Mobile Scroll Indicator (Hand) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="flex md:hidden flex-col items-center gap-3 opacity-60"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500 dark:text-gray-400">
            SCROLL
          </span>
          <FaRegHandPointer className="text-2xl text-cyan-500" />
        </motion.div>

        {/* Desktop Scroll Indicator (Mouse) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="hidden md:flex flex-col items-center gap-2 opacity-80 mt-8"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-gray-500 dark:text-gray-400">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-current rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
