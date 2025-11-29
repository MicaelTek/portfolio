import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Pequeno atraso antes de desmontar
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-cyan-500 font-mono"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-64">
        <div className="flex justify-between mb-2 text-sm">
          <span>{t.loading.systemBoot}</span>
          <span>{Math.min(progress, 100)}%</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
          <motion.div
            className="h-full bg-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 text-xs text-gray-500 text-center">
          {progress < 30 && t.loading.initCore}
          {progress >= 30 && progress < 70 && t.loading.loadNeural}
          {progress >= 70 && t.loading.establishConn}
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
