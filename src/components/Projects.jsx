import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Lock,
  Maximize2,
  Monitor,
  Pause,
  Play,
  Terminal,
  X,
} from "lucide-react";
import { projectsData } from "../data/projects";
import { useLanguage } from "../contexts/LanguageContext";
import SpotlightCard from "./SpotlightCard";
import { TerminalTypeReveal } from "./TerminalTypeReveal";

const THEME_PALETTES = {
  automation: {
    cardBorder: "hover:border-cyan-500/40",
    ambientBg:
      "radial-gradient(600px circle at 15% 0%, rgba(6, 182, 212, 0.14), transparent 60%)",
    eyebrow: "text-cyan-600 dark:text-cyan-400",
    iconText: "text-cyan-600 dark:text-cyan-400",
    checkBg:
      "bg-cyan-500/10 border-cyan-500/25 text-cyan-600 dark:text-cyan-400",
    primaryBtn:
      "from-cyan-600 to-sky-600 dark:from-cyan-500 dark:to-sky-500 text-white dark:text-zinc-950 shadow-[0_4px_20px_rgba(6,182,212,0.25)] hover:shadow-[0_6px_28px_rgba(6,182,212,0.4)]",
    lockBox:
      "border-cyan-500/35 text-cyan-600 dark:text-cyan-400 shadow-[0_0_28px_rgba(6,182,212,0.18)]",
    railActive:
      "border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    dot: "bg-cyan-500",
    progressBar: "from-cyan-400 to-sky-500",
    blueprintGlow:
      "radial-gradient(420px circle at 50% 45%, rgba(6, 182, 212, 0.16), transparent 68%)",
  },
  fullstack: {
    cardBorder: "hover:border-emerald-500/40",
    ambientBg:
      "radial-gradient(600px circle at 15% 0%, rgba(16, 185, 129, 0.14), transparent 60%)",
    eyebrow: "text-emerald-600 dark:text-emerald-400",
    iconText: "text-emerald-600 dark:text-emerald-400",
    checkBg:
      "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400",
    primaryBtn:
      "from-emerald-600 to-teal-600 dark:from-emerald-500 dark:to-teal-500 text-white dark:text-zinc-950 shadow-[0_4px_20px_rgba(16,185,129,0.25)] hover:shadow-[0_6px_28px_rgba(16,185,129,0.4)]",
    lockBox:
      "border-emerald-500/35 text-emerald-600 dark:text-emerald-400 shadow-[0_0_28px_rgba(16,185,129,0.18)]",
    railActive:
      "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
    progressBar: "from-emerald-400 to-teal-500",
    blueprintGlow:
      "radial-gradient(420px circle at 50% 45%, rgba(16, 185, 129, 0.16), transparent 68%)",
  },
  agents: {
    cardBorder: "hover:border-violet-500/40",
    ambientBg:
      "radial-gradient(600px circle at 15% 0%, rgba(139, 92, 246, 0.15), transparent 60%)",
    eyebrow: "text-violet-600 dark:text-violet-400",
    iconText: "text-violet-600 dark:text-violet-400",
    checkBg:
      "bg-violet-500/10 border-violet-500/25 text-violet-600 dark:text-violet-400",
    primaryBtn:
      "from-violet-600 to-indigo-600 dark:from-violet-500 dark:to-indigo-500 text-white shadow-[0_4px_20px_rgba(139,92,246,0.28)] hover:shadow-[0_6px_28px_rgba(139,92,246,0.42)]",
    lockBox:
      "border-violet-500/35 text-violet-600 dark:text-violet-400 shadow-[0_0_28px_rgba(139,92,246,0.2)]",
    railActive:
      "border-violet-500/50 bg-violet-500/10 text-violet-700 dark:text-violet-300",
    dot: "bg-violet-500",
    progressBar: "from-violet-400 to-indigo-500",
    blueprintGlow:
      "radial-gradient(420px circle at 50% 45%, rgba(139, 92, 246, 0.18), transparent 68%)",
  },
};

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction >= 0 ? -32 : 32,
    opacity: 0,
  }),
};

const ProjectLightbox = ({ project, initialTab = "fullUi", onClose }) => {
  const { language, t } = useLanguage();
  const content = project ? project[language] || project.pt : null;
  const hasCaseStudy = Boolean(content?.caseStudy);

  const [activeTab, setActiveTab] = useState(() => {
    if (initialTab === "case" && hasCaseStudy) return "case";
    if (initialTab === "fullUi" && project?.fullUiImage) return "fullUi";
    return "cover";
  });

  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !content || typeof document === "undefined") return null;

  const palette = THEME_PALETTES[project.theme] || THEME_PALETTES.automation;
  const stageTag = content.stageTag || project.port;
  const demoLabel = content.demoLabel || t.projects.viewDemo;
  const liveLabel = content.liveLabel || t.projects.visitApp;
  const currentImg =
    activeTab === "fullUi" && project.fullUiImage
      ? project.fullUiImage
      : project.image;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={content.title}
        className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10 flex items-center justify-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-5xl rounded-2xl border border-white/10 bg-[#0b0d13] shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col"
        >
          {/* Barra superior do Lightbox */}
          <div className="px-4 sm:px-5 py-3 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="font-display font-bold text-sm sm:text-base text-zinc-100 truncate">
                {content.title}
              </span>
              {stageTag && (
                <span className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[10px] font-mono text-emerald-300">
                  {stageTag}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(project.fullUiImage || hasCaseStudy) && (
                <div className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                  {project.fullUiImage && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("fullUi")}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                        activeTab === "fullUi"
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                          : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                      }`}
                    >
                      {t.projects.tabFullUi}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab("cover")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                      activeTab === "cover"
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                        : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                    }`}
                  >
                    {t.projects.tabCover}
                  </button>
                  {hasCaseStudy && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("case")}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                        activeTab === "case"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                      }`}
                    >
                      {t.projects.tabCase}
                    </button>
                  )}
                </div>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r text-xs font-mono font-semibold transition-colors ${palette.primaryBtn}`}
                >
                  <ExternalLink size={12} />
                  <span>{demoLabel}</span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.closePreview}
                className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white hover:border-white/25 flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Conteúdo: Imagem em alta resolução ou Ficha Técnica completa */}
          {activeTab === "case" && hasCaseStudy ? (
            <div className="p-5 sm:p-7 bg-[#06080d] max-h-[75vh] overflow-y-auto space-y-6">
              <div>
                <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${palette.eyebrow}`}>
                  {content.category}
                </span>
                <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                  {content.caseStudy.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold mb-3">
                    {t.projects.caseFeaturesTitle}
                  </h4>
                  <ul className="space-y-2">
                    {content.caseStudy.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-300 leading-snug"
                      >
                        <span className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${palette.checkBg}`}>
                          <Check size={10} strokeWidth={2.5} />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-3">
                      {t.projects.caseDiffTitle}
                    </h4>
                    <ul className="space-y-2.5">
                      {content.caseStudy.differentiators.map((diff, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed pl-3 border-l border-emerald-500/35"
                        >
                          {diff}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md border border-white/[0.09] bg-white/[0.03] text-[11px] font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`border-beam-btn flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r text-xs sm:text-sm font-mono font-semibold ${palette.primaryBtn}`}
                  >
                    <ExternalLink size={14} />
                    <span>{demoLabel}</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] text-zinc-100 text-xs sm:text-sm font-mono font-medium hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
                  >
                    <Globe size={14} />
                    <span>{liveLabel}</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="p-3 sm:p-5 bg-[#06080d] flex items-center justify-center">
              <img
                src={currentImg}
                alt={content.title}
                className="w-full max-h-[75vh] object-contain rounded-xl ring-1 ring-white/[0.08]"
              />
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

const AUTOPLAY_DURATION_MS = 6000;

const Projects = () => {
  const { language, t } = useLanguage();
  const [selectedTheme, setSelectedTheme] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxState, setLightboxState] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPaused, setIsAutoPaused] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      ? true
      : false
  );
  const [cycleKey, setCycleKey] = useState(0);

  const touchStartRef = useRef(null);
  const railRef = useRef(null);
  const chipRefs = useRef([]);

  // Abas temáticas dinâmicas (cresce automaticamente com novos temas)
  const themeTabs = useMemo(() => {
    const map = new Map();
    projectsData.forEach((project) => {
      const key = project.theme || "automation";
      const label =
        (project[language] || project.pt).themeLabel ||
        (project[language] || project.pt).category;
      if (!map.has(key)) {
        map.set(key, { key, label, count: 1 });
      } else {
        map.get(key).count += 1;
      }
    });

    return [
      { key: "all", label: t.projects.allThemes, count: projectsData.length },
      ...Array.from(map.values()),
    ];
  }, [language, t.projects.allThemes]);

  const filteredProjects = useMemo(() => {
    if (selectedTheme === "all") return projectsData;
    return projectsData.filter(
      (project) => (project.theme || "automation") === selectedTheme
    );
  }, [selectedTheme]);

  const safeIndex =
    filteredProjects.length > 0
      ? Math.min(currentIndex, filteredProjects.length - 1)
      : 0;
  const activeProject = filteredProjects[safeIndex] || projectsData[0];
  const activeContent = activeProject[language] || activeProject.pt;
  const palette =
    THEME_PALETTES[activeProject.theme] || THEME_PALETTES.automation;
  const isLive = activeProject.status === "live";
  const stageTag = activeContent.stageTag || activeProject.port;
  const statusBadge = activeContent.statusBadge || t.projects.live;
  const subtitleLine = activeContent.subtitleLine || activeProject.platforms;
  const demoLabel = activeContent.demoLabel || t.projects.viewDemo;
  const liveLabel = activeContent.liveLabel || t.projects.visitApp;
  const canAutoPlay = filteredProjects.length > 1;
  const isPlaying = canAutoPlay && !isAutoPaused && !isHovered && !lightboxState;

  const handleSelectTheme = (themeKey) => {
    if (themeKey === selectedTheme) return;
    setDirection(1);
    setSelectedTheme(themeKey);
    setCurrentIndex(0);
    setCycleKey((k) => k + 1);
  };

  const goToSlide = (nextIdx) => {
    if (filteredProjects.length <= 1) return;
    const total = filteredProjects.length;
    const normalized = ((nextIdx % total) + total) % total;
    if (normalized === safeIndex) return;
    setDirection(nextIdx > safeIndex ? 1 : -1);
    setCurrentIndex(normalized);
    setCycleKey((k) => k + 1);
  };

  const handlePrev = () => goToSlide(safeIndex - 1);
  const handleNext = () => goToSlide(safeIndex + 1);

  // Centraliza o chip ativo apenas dentro do trilho horizontal (sem rolar a janela)
  useEffect(() => {
    const rail = railRef.current;
    const chip = chipRefs.current[safeIndex];
    if (!rail || !chip) return;
    const targetLeft =
      chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [safeIndex, selectedTheme]);

  const handleKeyDown = (e) => {
    if (lightboxState) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || filteredProjects.length <= 1) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 50 && Math.abs(dy) < 40) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const formattedCurrent = String(safeIndex + 1).padStart(2, "0");
  const formattedTotal = String(filteredProjects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="font-mono text-xs tracking-wider text-cyan-600 dark:text-cyan-400">
            <TerminalTypeReveal text={t.projects.cmd} speed={20} delay={0} />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-2 text-zinc-900 dark:text-zinc-50">
            <TerminalTypeReveal text={t.projects.title} speed={24} delay={220} />
          </h2>
          <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            {t.projects.subtitle}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#0c0c10]/80 backdrop-blur-md text-xs font-mono text-zinc-600 dark:text-zinc-400 self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {t.projects.inProgressNote}
        </span>
      </div>

      {/* Barra de Filtros Temáticos + Controles de Slide */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div
          role="tablist"
          aria-label={t.projects.title}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-full bg-zinc-100/80 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] max-w-full"
        >
          {themeTabs.map((tab) => {
            const isActive = selectedTheme === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTheme(tab.key)}
                className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                  isActive
                    ? "text-zinc-900 dark:text-white font-semibold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectThemePill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white dark:bg-white/[0.1] shadow-sm border border-zinc-200/90 dark:border-white/[0.1] -z-10"
                  />
                )}
                <span>{tab.label}</span>
                <span className="ml-1.5 text-[10px] opacity-60">
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Contador + Setas */}
        <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span className={`font-semibold ${palette.eyebrow}`}>
              {formattedCurrent}
            </span>{" "}
            / {formattedTotal}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsAutoPaused((prev) => !prev)}
              disabled={!canAutoPlay}
              aria-label={
                isAutoPaused ? t.projects.resumeAuto : t.projects.pauseAuto
              }
              title={
                isAutoPaused ? t.projects.resumeAuto : t.projects.pauseAuto
              }
              className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-white/80 dark:bg-[#0c0c10]/80 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              {isAutoPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canAutoPlay}
              aria-label={t.projects.prevSlide}
              className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-white/80 dark:bg-[#0c0c10]/80 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canAutoPlay}
              aria-label={t.projects.nextSlide}
              className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-white/80 dark:bg-[#0c0c10]/80 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Palco Principal do Slide Temático (altura fixa/estável) */}
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-2xl"
      >
        <SpotlightCard
          className={`transition-colors duration-300 ${palette.cardBorder}`}
        >
          {/* Glow ambiente temático sutil */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
            style={{ background: palette.ambientBg }}
          />

          {/* Barra superior Bash do Slide ativo */}
          <div className="px-4 sm:px-5 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/90 dark:bg-white/[0.02] flex items-center justify-between gap-3 relative z-20">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              </div>
              <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                bash — ~/projects/{activeProject.id}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {stageTag && (
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.04] text-[10px] font-mono text-zinc-600 dark:text-zinc-300">
                  {stageTag}
                </span>
              )}

              {isLive ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {statusBadge}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-zinc-200/70 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-zinc-300/70 dark:border-white/[0.08]">
                  <Lock size={10} />
                  {t.projects.lockedStatus}
                </span>
              )}
            </div>

            {/* Barra hairline de progresso do autoplay sincronizada */}
            {canAutoPlay && (
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden"
              >
                <div
                  key={`${selectedTheme}-${safeIndex}-${cycleKey}`}
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget && isPlaying) {
                      handleNext();
                    }
                  }}
                  style={{
                    transformOrigin: "left",
                    animationName: "slide-progress",
                    animationDuration: `${AUTOPLAY_DURATION_MS}ms`,
                    animationTimingFunction: "linear",
                    animationFillMode: "forwards",
                    animationPlayState: isPlaying ? "running" : "paused",
                  }}
                  className={`h-full w-full bg-gradient-to-r ${palette.progressBar}`}
                />
              </div>
            )}
          </div>

          {/* Conteúdo animado do Slide */}
          <div className="relative z-10 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeProject.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[560px]"
              >
                {/* Coluna Esquerda (7/12): Palco 16:9 */}
                <div className="lg:col-span-7 p-3.5 sm:p-5 bg-zinc-100/80 dark:bg-[#07090f]/95 border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-white/[0.06] flex flex-col justify-center">
                  {isLive ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            project: activeProject,
                            tab: "fullUi",
                          })
                        }
                        className="group/img relative w-full aspect-video rounded-xl overflow-hidden ring-1 ring-zinc-300/80 dark:ring-white/[0.1] bg-[#070b12] shadow-lg dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        {activeProject.image && (
                          <img
                            src={activeProject.image}
                            alt={activeContent.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.02]"
                          />
                        )}
                      </button>

                      {/* Rodapé discreto da mídia (sem sobrepor o conteúdo da capa) */}
                      <div className="mt-2.5 px-0.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        <span className="truncate">
                          {activeProject.slot} • {stageTag}
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                          {activeContent.caseStudy && (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  project: activeProject,
                                  tab: "case",
                                })
                              }
                              className="inline-flex items-center gap-1.5 font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:underline underline-offset-4 shrink-0"
                            >
                              <FileText size={12} />
                              <span>{t.projects.tabCase}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                project: activeProject,
                                tab: "fullUi",
                              })
                            }
                            className={`inline-flex items-center gap-1.5 font-medium ${palette.eyebrow} hover:underline underline-offset-4 shrink-0`}
                          >
                            <Maximize2 size={12} />
                            <span>{t.projects.expandPreview}</span>
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Palco 16:9 Temático Bloqueado (mesma proporção exata dos projetos NO AR) */}
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden ring-1 ring-zinc-300/70 dark:ring-white/[0.08] bg-zinc-200/60 dark:bg-[#090c14] flex flex-col justify-between group">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 pointer-events-none"
                          style={{ background: palette.blueprintGlow }}
                        />

                        {/* Fundo de log bash desfocado */}
                        <div
                          aria-hidden="true"
                          className="p-5 font-mono text-xs space-y-2.5 blur-md select-none pointer-events-none opacity-45 flex-1 flex flex-col justify-between"
                        >
                          <div className="space-y-1.5 text-zinc-600 dark:text-zinc-400">
                            <p className={palette.eyebrow}>
                              $ npm run build -- --target={activeProject.id}
                            </p>
                            <p>&gt; compiling application modules...</p>
                            <p>&gt; bundling assets &amp; routes...</p>
                            <p>
                              &gt; slot: {activeProject.slot} (
                              {activeProject.port})
                            </p>
                          </div>
                          <div className="rounded-xl border border-zinc-300/40 dark:border-white/10 p-3 space-y-2 bg-zinc-300/30 dark:bg-white/[0.03]">
                            <div className="h-3 w-2/3 rounded bg-zinc-400/40 dark:bg-zinc-600/40" />
                            <div className="h-2.5 w-full rounded bg-zinc-400/30 dark:bg-zinc-700/40" />
                            <div className="h-2.5 w-4/5 rounded bg-zinc-400/30 dark:bg-zinc-700/40" />
                          </div>
                        </div>

                        {/* Overlay central temático */}
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-white/45 dark:bg-[#06080f]/55 backdrop-blur-[2px]">
                          <div
                            className={`w-14 h-14 rounded-2xl border bg-white/90 dark:bg-[#0c0c10]/90 flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-105 ${palette.lockBox}`}
                          >
                            <Lock size={24} strokeWidth={1.8} />
                          </div>

                          <span className="glitch-text font-display font-bold text-base sm:text-lg tracking-[0.22em] text-zinc-900 dark:text-zinc-50 uppercase">
                            {t.projects.comingSoon}
                          </span>

                          <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.1] bg-white/90 dark:bg-[#0c0c10]/90 text-[10px] font-mono text-zinc-600 dark:text-zinc-300">
                            <Terminal size={11} className={palette.iconText} />
                            <span>
                              {activeProject.slot} • {activeProject.port}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 px-0.5 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        <span className="truncate">
                          {activeProject.slot} • {activeProject.port}
                        </span>
                        <span className="truncate opacity-80">
                          {t.projects.lockedLabel}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Coluna Direita (5/12): Ficha de Produto / Arquitetura */}
                <div className="lg:col-span-5 p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider font-semibold ${palette.eyebrow}`}
                      >
                        {activeContent.category}
                      </span>
                      {stageTag && (
                        <span className="sm:hidden px-2 py-0.5 rounded-md border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.04] text-[10px] font-mono text-zinc-600 dark:text-zinc-300">
                          {stageTag}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {activeContent.title}
                    </h3>

                    {subtitleLine && (
                      <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        <Monitor
                          size={12}
                          className={`${palette.iconText} shrink-0`}
                        />
                        <span>{subtitleLine}</span>
                      </div>
                    )}

                    <p className="mt-3.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {activeContent.description}
                    </p>

                    {activeContent.highlights &&
                      activeContent.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2">
                          {activeContent.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-700 dark:text-zinc-300 leading-snug"
                            >
                              <span
                                className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${palette.checkBg}`}
                              >
                                <Check size={10} strokeWidth={2.5} />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Barra de ações (mesma altura em live e coming_soon) */}
                  <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-white/[0.06] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    {isLive ? (
                      <>
                        {activeProject.demoUrl && (
                          <a
                            href={activeProject.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`border-beam-btn flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r text-xs font-mono font-semibold hover:-translate-y-0.5 transition-all text-center ${palette.primaryBtn}`}
                          >
                            <ExternalLink size={14} className="shrink-0" />
                            <span>{demoLabel}</span>
                          </a>
                        )}

                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-white/[0.12] bg-zinc-50/90 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-200 text-xs font-mono font-medium hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-center shrink-0"
                          >
                            <Globe size={14} className="shrink-0" />
                            <span>{liveLabel}</span>
                          </a>
                        )}

                        {activeProject.repoUrl && (
                          <a
                            href={activeProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-white/[0.12] bg-zinc-50/90 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-200 text-xs font-mono font-medium hover:border-cyan-500/60 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-center shrink-0"
                          >
                            <Github size={14} className="shrink-0" />
                            <span>{t.projects.viewCode}</span>
                          </a>
                        )}
                      </>
                    ) : (
                      <div className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-zinc-300 dark:border-white/[0.12] bg-zinc-50/70 dark:bg-white/[0.02] text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm font-mono select-none">
                        <Lock size={13} className={palette.iconText} />
                        <span>
                          {t.projects.awaitingDeployBtn} • {activeProject.slot}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>

      {/* Trilho horizontal escalável de slides (suporta infinitos projetos em 1 linha) */}
      <div
        ref={railRef}
        className="mt-4 flex items-center gap-2 overflow-x-auto py-1 no-scrollbar"
      >
        {filteredProjects.map((project, idx) => {
          const itemContent = project[language] || project.pt;
          const itemPalette =
            THEME_PALETTES[project.theme] || THEME_PALETTES.automation;
          const isActive = idx === safeIndex;
          const itemLive = project.status === "live";

          return (
            <button
              key={project.id}
              ref={(el) => {
                chipRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => goToSlide(idx)}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono transition-all ${
                isActive
                  ? itemPalette.railActive
                  : "border-zinc-200/90 dark:border-white/[0.07] bg-white/70 dark:bg-[#0c0c10]/70 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-white/20 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {itemLive ? (
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? itemPalette.dot : "bg-emerald-500"
                  }`}
                />
              ) : (
                <Lock size={11} className="opacity-70" />
              )}
              <span className="opacity-60">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-medium truncate max-w-[180px]">
                {itemContent.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lightbox de visualização ampliada */}
      {lightboxState && (
        <ProjectLightbox
          project={lightboxState.project}
          initialTab={lightboxState.tab}
          onClose={() => setLightboxState(null)}
        />
      )}
    </section>
  );
};

export default Projects;
