import React, { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Terminal,
  Github,
  Linkedin,
  Download,
  Instagram,
  Mail,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CircuitBackground from "./CircuitBackground";
import { useLanguage } from "../contexts/LanguageContext";

const Layout = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-[#0a0a0a]" : "bg-[#f8f9fa]"
      } text-gray-900 dark:text-gray-100 relative`}
    >
      <CircuitBackground />

      {/* Cabeçalho */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto relative">
          <div className="flex flex-col items-center gap-1">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-2xl font-bold font-mono flex items-center gap-2 hover:scale-105 transition-transform relative z-50"
            >
              <div
                className={`border-2 border-current p-1 rounded-md transition-colors duration-300 ${
                  isMenuOpen
                    ? "bg-gray-900 text-white dark:bg-white dark:text-black"
                    : "bg-white dark:bg-black text-black dark:text-white"
                }`}
              >
                <Terminal size={24} />
              </div>
            </motion.button>

            {/* Rótulo Clique em Mim */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-[10px] font-mono font-bold tracking-widest animate-pulse"
            >
              {t.layout.clickMe}
            </motion.span>
          </div>

          {/* Menu Suspenso */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="absolute top-full left-0 mt-2 w-48 bg-white/90 dark:bg-black/90 backdrop-blur-md border-2 border-current rounded-lg overflow-hidden shadow-xl z-40"
              >
                <div className="p-2 flex flex-col gap-1">
                  <div className="px-2 py-1 text-[10px] font-mono opacity-50 border-b border-current/20 mb-1">
                    {t.layout.connectVia}
                  </div>

                  <a
                    href="mailto:micaelsantosTI@outlook.com"
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono group"
                  >
                    <Mail size={16} />
                    <span>Email</span>
                  </a>
                  <a
                    href="https://github.com/MicaelTek"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono group"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/micael-santos-7660821bb/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono group"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://www.instagram.com/_micaeltek/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono group"
                  >
                    <Instagram size={16} />
                    <span>Instagram</span>
                  </a>

                  <div className="px-2 py-1 text-[10px] font-mono opacity-50 border-b border-current/20 my-1">
                    {t.layout.actions}
                  </div>

                  <a
                    href="/src/assets/cv.pdf"
                    download="Micael_Santos_CV.pdf"
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono w-full text-left"
                  >
                    <Download size={16} />
                    <span>{t.layout.downloadCv}</span>
                  </a>
                  <div className="px-2 py-1 text-[10px] font-mono opacity-50 border-b border-current/20 my-1 md:hidden">
                    {t.layout.settings}
                  </div>

                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono w-full text-left md:hidden"
                  >
                    {isDark ? <Sun size={16} /> : <Moon size={16} />}
                    <span>
                      {isDark ? t.layout.lightMode : t.layout.darkMode}
                    </span>
                  </button>
                  <button
                    onClick={toggleLanguage}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded transition-colors text-sm font-mono w-full text-left md:hidden"
                  >
                    <span className="text-xs font-bold border border-current rounded px-1">
                      {language === "pt" ? "EN" : "PT"}
                    </span>
                    <span>
                      {language === "pt"
                        ? t.layout.english
                        : t.layout.portuguese}
                    </span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex-col gap-4 pointer-events-auto hidden md:flex">
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={toggleTheme}
            className="w-10 h-10 border-2 border-current rounded-md flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
          >
            {isDark ? <Moon size={20} /> : <Sun size={20} />}
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            onClick={toggleLanguage}
            className="w-10 h-10 border-2 border-current rounded-md flex items-center justify-center font-bold font-mono hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
          >
            {language === "pt" ? "PT" : "EN"}
          </motion.button>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="pt-20 md:pt-24 px-4 md:px-12 max-w-7xl mx-auto relative z-10 pb-20">
        {children}
      </main>
    </div>
  );
};

export default Layout;
