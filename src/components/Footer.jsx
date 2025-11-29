import React from "react";

import { useLanguage } from "../contexts/LanguageContext";

// Componente de Rodapé fixo na parte inferior da tela
const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="fixed bottom-0 left-0 w-full py-4 text-center text-sm opacity-80 font-mono z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-800">
      <p>
        {t.footer.developedBy}{" "}
        <a
          href="https://portifolio-umber-ten-5bur1ovjrz.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 transition-colors duration-300"
        >
          Micael Santos
        </a>
      </p>
    </footer>
  );
};

export default Footer;
