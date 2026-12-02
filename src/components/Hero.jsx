import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail, Bot, Users, Layers } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import cvPdf from "../assets/cv.pdf";
import SpotlightCard from "./SpotlightCard";
import { TerminalTypeReveal } from "./TerminalTypeReveal";

const metricIcons = [Bot, Users, Layers];

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-14 md:py-20 relative"
    >
      <div className="z-10 text-center flex flex-col items-center max-w-4xl mx-auto w-full">
        {/* Badge glassmorphic de status */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0c0c10]/80 backdrop-blur-md text-xs font-mono text-zinc-600 dark:text-zinc-300 shadow-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t.hero.statusBadge}</span>
        </motion.div>

        {/* Título monumental com digitação única de terminal */}
        <h1 className="text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-[-0.04em] leading-[0.98] text-zinc-900 dark:text-zinc-50 mb-5">
          <TerminalTypeReveal
            text="MICAEL SANTOS"
            speed={55}
            delay={120}
            keepCursor={true}
          />
        </h1>

        {/* Especialidade */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-xl md:text-2xl font-mono font-medium bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400 mb-4"
        >
          {t.hero.role}
        </motion.p>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed mb-9"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTAs Diretos */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <a
            href="#projects"
            className="border-beam-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-medium shadow-md hover:bg-zinc-800 dark:hover:bg-white transition-transform hover:-translate-y-0.5"
          >
            <span>{t.hero.ctaProjects}</span>
            <ArrowUpRight size={16} />
          </a>

          <a
            href={cvPdf}
            download="Micael_Santos_CV.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 dark:border-white/[0.12] bg-white/85 dark:bg-[#0c0c10]/85 backdrop-blur-md text-zinc-900 dark:text-zinc-100 text-sm font-medium hover:border-cyan-500/60 transition-transform hover:-translate-y-0.5"
          >
            <Download size={16} />
            <span>{t.hero.ctaCv}</span>
          </a>

          <a
            href="#footer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-white/[0.05] transition-transform hover:-translate-y-0.5"
          >
            <Mail size={16} />
            <span>{t.hero.ctaContact}</span>
          </a>
        </motion.div>

        {/* 3 Cards de Destaque Qualificados */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3.5 w-full max-w-4xl text-left"
        >
          {t.hero.metrics.map((metric, idx) => {
            const Icon = metricIcons[idx] || Bot;
            return (
              <SpotlightCard key={idx} className="p-4 sm:p-5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2 relative z-10">
                  <span className="w-8 h-8 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.04] flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <Icon size={16} />
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                    {metric.badge}
                  </span>
                </div>
                <div className="relative z-10">
                  <h2 className="font-display font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-50 leading-snug">
                    {metric.title}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>

        {/* Indicador de rolagem discreto */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-10 inline-flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400"
        >
          <span>{t.hero.scroll}</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
