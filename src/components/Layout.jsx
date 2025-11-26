import React, { useState, useEffect } from 'react';
import { Moon, Sun, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const [isDark, setIsDark] = useState(true); // Default to dark as per "Black" version request usually being preferred or just start with one. The user sent light first, but "Black" version is cool. Let's default to Dark for "Premium" feel, or check user preference. I'll default to Dark.

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0a0a0a]' : 'bg-[#f8f9fa]'}`}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-mono flex items-center gap-2"
        >
          <div className="border-2 border-current p-1 rounded-md">
            <span className="text-xl">&gt;_</span>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={toggleTheme}
          className={`w-16 h-8 rounded-full p-1 flex items-center transition-colors duration-300 ${isDark ? 'bg-white' : 'bg-black'}`}
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 700, damping: 30 }}
            className={`w-6 h-6 rounded-full shadow-md flex items-center justify-center ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}
            style={{ marginLeft: isDark ? 'auto' : '0' }}
          >
            {isDark ? <Moon size={14} /> : <Sun size={14} />}
          </motion.div>
        </motion.button>
      </header>

      {/* Main Content */}
      <main className="pt-24 px-6 md:px-12 max-w-7xl mx-auto">
        {children}
      </main>

      {/* Footer / Navigation Arrows */}
      <footer className="fixed bottom-8 left-0 right-0 flex justify-center pointer-events-none">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-2xl opacity-50 pointer-events-auto cursor-pointer"
        >
          &lt; &darr; &gt;
        </motion.div>
      </footer>
    </div>
  );
};

export default Layout;
