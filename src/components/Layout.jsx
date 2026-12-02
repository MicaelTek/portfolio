import React, { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Terminal,
  Github,
  Linkedin,
  Download,
  Instagram,
  Mail,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import CircuitBackground from "./CircuitBackground";
import { useLanguage } from "../contexts/LanguageContext";
import cvPdf from "../assets/cv.pdf";

const Layout = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { t, language, toggleLanguage } = useLanguage();
  const dropdownRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsContactOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll-spy com IntersectionObserver
  useEffect(() => {
    const ids = ["hero", "about", "projects", "experience", "qualifications"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const navLinks = [
    { id: "about", href: "#about", label: t.nav.about },
    { id: "projects", href: "#projects", label: t.nav.projects },
    { id: "experience", href: "#experience", label: t.nav.experience },
    { id: "qualifications", href: "#qualifications", label: t.nav.qualifications },
  ];

  const socialLinks = [
    {
      href: "mailto:micaelsantosTI@outlook.com",
      label: "Email",
      icon: Mail,
      external: false,
    },
    {
      href: "https://github.com/MicaelTek",
      label: "GitHub",
      icon: Github,
      external: true,
    },
    {
      href: "https://www.linkedin.com/in/micael-santos-7660821bb/",
      label: "LinkedIn",
      icon: Linkedin,
      external: true,
    },
    {
      href: "https://www.instagram.com/_micaeltek/",
      label: "Instagram",
      icon: Instagram,
      external: true,
    },
  ];

  return (
    <div className="min-h-screen text-zinc-900 dark:text-zinc-100 relative">
      <CircuitBackground />

      {/* Barra de progresso de leitura */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 origin-left z-[60]"
      />

      {/* Navbar flutuante em pílula */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl">
        <div className="h-14 px-3 sm:px-4 rounded-full bg-white/80 dark:bg-[#0c0c10]/75 backdrop-blur-xl border border-zinc-200/90 dark:border-white/[0.08] shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-between gap-2">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-cyan-600 dark:hover:text-cyan-400 pl-1"
          >
            <span className="w-7 h-7 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <Terminal size={14} />
            </span>
            <span>~/micael</span>
          </a>

          {/* Links Desktop com indicador deslizante layoutId */}
          <nav className="hidden md:flex items-center gap-0.5 bg-zinc-100/70 dark:bg-white/[0.03] p-1 rounded-full border border-zinc-200/70 dark:border-white/[0.06]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? "text-zinc-900 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white dark:bg-white/[0.1] shadow-sm border border-zinc-200/80 dark:border-white/[0.08] -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Ações à direita */}
          <div className="flex items-center gap-1.5">
            {/* Dropdown Contato Desktop */}
            <div className="relative hidden md:block" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsContactOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200 hover:border-cyan-500/50"
              >
                <span>{t.nav.contact}</span>
                <ChevronDown
                  size={13}
                  className={isContactOpen ? "rotate-180" : ""}
                />
              </button>

              <AnimatePresence>
                {isContactOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-52 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-[#0c0c10]/95 backdrop-blur-xl shadow-2xl p-1.5 z-50"
                  >
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      {t.nav.connectVia}
                    </div>
                    {socialLinks.map(({ href, label, icon: Icon, external }) => (
                      <a
                        key={label}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        onClick={() => setIsContactOpen(false)}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-mono text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-cyan-600 dark:hover:text-cyan-400"
                      >
                        <Icon size={15} />
                        <span>{label}</span>
                      </a>
                    ))}
                    <div className="my-1 border-t border-zinc-200 dark:border-white/10" />
                    <a
                      href={cvPdf}
                      download="Micael_Santos_CV.pdf"
                      onClick={() => setIsContactOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-mono text-cyan-600 dark:text-cyan-400 hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
                    >
                      <Download size={15} />
                      <span>{t.nav.downloadCv}</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Idioma */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="h-8 px-2.5 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-[11px] font-mono font-semibold text-zinc-800 dark:text-zinc-200 hover:border-cyan-500/50"
            >
              {language === "pt" ? "PT" : "EN"}
            </button>

            {/* Tema */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t.nav.lightMode : t.nav.darkMode}
              className="w-8 h-8 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:border-cyan-500/50"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Menu Mobile */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
              className="md:hidden w-8 h-8 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] flex items-center justify-center text-zinc-800 dark:text-zinc-200"
            >
              {isMobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>

        {/* Gaveta Mobile flutuante */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="md:hidden mt-2 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-[#0c0c10]/95 backdrop-blur-xl shadow-2xl p-3 overflow-hidden"
            >
              <nav className="flex flex-col gap-1 mb-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium ${
                      activeSection === link.id
                        ? "bg-zinc-100 dark:bg-white/[0.08] text-cyan-600 dark:text-cyan-400"
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="pt-2.5 border-t border-zinc-200 dark:border-white/10 flex flex-wrap gap-2">
                {socialLinks.map(({ href, label, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                  >
                    <Icon size={13} />
                    <span>{label}</span>
                  </a>
                ))}
                <a
                  href={cvPdf}
                  download="Micael_Santos_CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-600 text-white text-xs font-mono font-medium"
                >
                  <Download size={13} />
                  <span>{t.nav.downloadCv}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Conteúdo Principal */}
      <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
        {children}
      </main>
    </div>
  );
};

export default Layout;
