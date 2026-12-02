import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ExternalLink, Github, Lock, Terminal } from "lucide-react";
import { projectsData } from "../data/projects";
import { useLanguage } from "../contexts/LanguageContext";
import SpotlightCard from "./SpotlightCard";
import { TerminalTypeReveal } from "./TerminalTypeReveal";

const ProjectCard = ({ project, index }) => {
  const { language, t } = useLanguage();
  const content = project[language] || project.pt;
  const isLive = project.status === "live";

  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className="h-full group"
    >
      <SpotlightCard className="h-full flex flex-col hover:border-cyan-500/40 transition-colors duration-200">
        {/* Barra superior de janela Bash */}
        <div className="px-4 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/80 dark:bg-white/[0.02] flex items-center justify-between gap-2 relative z-20">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1 shrink-0">
              <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
              bash — ~/projects/{project.id}
            </span>
          </div>

          {isLive ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {t.projects.live}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-zinc-200/70 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-zinc-300/70 dark:border-white/[0.08] shrink-0">
              <Lock size={10} />
              {t.projects.lockedStatus}
            </span>
          )}
        </div>

        {/* Conteúdo do Mini Terminal */}
        {isLive ? (
          <>
            <div className="aspect-video w-full border-b border-zinc-200/80 dark:border-white/[0.06] relative overflow-hidden bg-zinc-100 dark:bg-zinc-950">
              {project.image && (
                <img
                  src={project.image}
                  alt={content.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-5 flex-grow flex flex-col relative z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1.5">
                {content.category}
              </span>

              <h3 className="text-lg font-display font-bold text-zinc-900 dark:text-zinc-50 mb-2">
                {content.title}
              </h3>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 flex-grow">
                {content.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center gap-2.5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-mono font-medium hover:bg-zinc-800 dark:hover:bg-white"
                  >
                    <ExternalLink size={13} />
                    <span>{t.projects.viewDemo}</span>
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono hover:border-cyan-500/60"
                  >
                    <Github size={13} />
                    <span>{t.projects.viewCode}</span>
                  </a>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Estado Em Breve: Mini Terminal Bash desfocado + Cadeado grande + Micro-Glitch */
          <div className="relative flex-1 min-h-[340px] overflow-hidden flex flex-col">
            {/* Camada de fundo bash desfocada (sem expor conteúdo fictício legível) */}
            <div
              aria-hidden="true"
              className="p-5 font-mono text-xs space-y-3 blur-md select-none pointer-events-none opacity-45 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-2 text-zinc-500 dark:text-zinc-400">
                <p className="text-cyan-500">$ npm run build -- --mode=production</p>
                <p>&gt; compiling application modules...</p>
                <p>&gt; bundling assets &amp; routes...</p>
                <p className="text-emerald-500">&gt; target: {project.slot} ({project.port})</p>
              </div>

              <div className="rounded-xl border border-zinc-300/40 dark:border-white/10 p-3 space-y-2 bg-zinc-200/30 dark:bg-white/[0.03]">
                <div className="h-3 w-2/3 rounded bg-zinc-400/40 dark:bg-zinc-600/40" />
                <div className="h-2.5 w-full rounded bg-zinc-400/30 dark:bg-zinc-700/40" />
                <div className="h-2.5 w-4/5 rounded bg-zinc-400/30 dark:bg-zinc-700/40" />
              </div>

              <div className="flex gap-2">
                <div className="h-7 flex-1 rounded-lg bg-zinc-400/30 dark:bg-zinc-700/40" />
                <div className="h-7 w-20 rounded-lg bg-zinc-400/30 dark:bg-zinc-700/40" />
              </div>
            </div>

            {/* Overlay centralizado com Cadeado + EM BREVE */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-white/45 dark:bg-[#050507]/55 backdrop-blur-[2px]">
              <div className="w-16 h-16 rounded-2xl border border-cyan-500/35 bg-white/90 dark:bg-[#0c0c10]/90 shadow-[0_0_30px_rgba(34,211,238,0.16)] flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-4 group-hover:scale-105 transition-transform duration-300">
                <Lock size={30} strokeWidth={1.8} />
              </div>

              <span className="glitch-text font-display font-bold text-lg tracking-[0.22em] text-zinc-900 dark:text-zinc-50 uppercase">
                {t.projects.comingSoon}
              </span>

              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white/85 dark:bg-[#0c0c10]/85 text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                <Terminal size={11} className="text-cyan-500" />
                <span>
                  {project.slot} • {project.port}
                </span>
              </div>

              <p className="mt-2.5 text-[10px] font-mono tracking-wider text-zinc-500 dark:text-zinc-500">
                {t.projects.lockedLabel}
              </p>
            </div>
          </div>
        )}
      </SpotlightCard>
    </motion.article>
  );
};

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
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
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          {t.projects.inProgressNote}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
