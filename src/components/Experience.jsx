import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import SpotlightCard from "./SpotlightCard";
import { TerminalSectionHeader } from "./TerminalTypeReveal";

const NeuralCloudCore = ({ label, jobs, portRefs }) => {
  // Ordem dos 4 pads na base da nuvem para ZERO cruzamentos:
  // Pad 0 (extremo esq) -> job 0 (esq superior)
  // Pad 1 (interno esq) -> job 2 (esq inferior)
  // Pad 2 (interno dir) -> job 3 (dir inferior)
  // Pad 3 (extremo dir) -> job 1 (dir superior)
  const padMap = [0, 2, 3, 1];

  return (
    <SpotlightCard className="px-6 pt-5 pb-4 inline-flex flex-col items-center gap-3">
      {/* Nuvem-Cérebro Neural SVG */}
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-cyan-500/15 dark:bg-cyan-400/15 blur-2xl rounded-full pointer-events-none" />
        <svg
          aria-hidden="true"
          viewBox="0 0 180 96"
          className="w-40 h-20 sm:w-44 sm:h-24 relative z-10"
        >
          <defs>
            <linearGradient id="neuralCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* Silhueta da Nuvem */}
          <path
            d="M 42 74 L 138 74 C 154 74 165 63 165 49 C 165 37 156 27 144 25 C 140 12 128 4 114 4 C 102 4 92 10 86 19 C 80 14 72 11 63 11 C 47 11 35 23 34 38 C 22 40 14 49 14 60 C 14 68 24 74 42 74 Z"
            fill="none"
            stroke="url(#neuralCloudGrad)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Hemisférios / Sinapses Cerebrais internas */}
          <path
            d="M 90 22 L 90 64 M 90 34 C 78 30 68 35 64 44 C 60 52 67 60 77 59 M 90 48 C 79 48 73 53 71 60 M 90 34 C 102 30 112 35 116 44 C 120 52 113 60 103 59 M 90 48 C 101 48 107 53 109 60"
            fill="none"
            stroke="url(#neuralCloudGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Nós sinápticos */}
          <circle cx="90" cy="22" r="2.5" fill="#22d3ee" />
          <circle cx="64" cy="44" r="2.2" fill="#22d3ee" />
          <circle cx="116" cy="44" r="2.2" fill="#10b981" />
          <circle cx="77" cy="59" r="2.2" fill="#22d3ee" />
          <circle cx="103" cy="59" r="2.2" fill="#10b981" />
          <circle cx="90" cy="42" r="3" fill="#10b981" className="animate-pulse" />
        </svg>
      </div>

      {/* Rótulo */}
      <div className="text-[11px] font-mono font-semibold tracking-wider text-zinc-700 dark:text-zinc-200">
        {label}
      </div>

      {/* 4 Pads de Saída PCB (Desktop) */}
      <div className="hidden md:flex items-center gap-5 pt-1">
        {padMap.map((jobIdx) => {
          const isCurrent = Boolean(jobs[jobIdx]?.isCurrent);
          return (
            <div
              key={jobIdx}
              ref={(el) => (portRefs.current[jobIdx] = el)}
              title={`NODE_0${jobIdx + 1}`}
              className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                isCurrent
                  ? "border-cyan-500 bg-emerald-500/20"
                  : "border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isCurrent ? "bg-emerald-500 animate-pulse" : "bg-zinc-400 dark:bg-zinc-600"
                }`}
              />
            </div>
          );
        })}
      </div>
    </SpotlightCard>
  );
};

const ExperienceCard = ({ job, index, t, cardRef }) => {
  const isCurrent = Boolean(job.isCurrent);

  return (
    <div ref={cardRef} className="relative z-10">
      <SpotlightCard
        className={`flex flex-col ${
          isCurrent ? "!border-cyan-500/50 dark:!border-cyan-400/40" : ""
        }`}
      >
        {/* Barra de Título sem corte */}
        <div className="px-4 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400">
            NODE_0{index + 1}
          </span>
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 break-all">
            {job.command}
          </span>
        </div>

        {/* Conteúdo */}
        <div className="p-5 flex-grow flex flex-col relative z-10">
          <div className="mb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg md:text-xl font-display font-bold text-zinc-900 dark:text-zinc-50">
                {job.role}
              </h3>
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                {job.period}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-1">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                {job.company}
              </span>
              <span>•</span>
              <span>{job.location}</span>
            </div>
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
            {job.description}
          </p>

          {job.responsibilities && (
            <ul className="space-y-2 text-xs md:text-sm text-zinc-600 dark:text-zinc-400 mb-5 pl-3 border-l border-zinc-200 dark:border-white/[0.08]">
              {job.responsibilities.map((item, i) => {
                const colonIdx = item.indexOf(":");
                const hasTitle = colonIdx > 0 && colonIdx < 35;
                return (
                  <li key={i} className="leading-relaxed">
                    {hasTitle ? (
                      <>
                        <strong className="font-semibold text-zinc-900 dark:text-zinc-200">
                          {item.slice(0, colonIdx + 1)}
                        </strong>
                        {item.slice(colonIdx + 1)}
                      </>
                    ) : (
                      item
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {/* Rodapé do Card */}
          <div className="mt-auto pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono">
            <span className="text-zinc-500 dark:text-zinc-400">
              {t.experience.statusLabel}:{" "}
              {isCurrent ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  ● {t.experience.active}
                </span>
              ) : (
                <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                  {t.experience.completed}
                </span>
              )}
            </span>

            <span className="text-zinc-500 dark:text-zinc-400">
              {t.experience.modeLabel}:{" "}
              {isCurrent ? (
                <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
                  {t.experience.production}
                </span>
              ) : (
                <span className="text-zinc-600 dark:text-zinc-400">
                  {t.experience.readonly}
                </span>
              )}
            </span>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};

const Experience = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const portRefs = useRef([]);
  const cardRefs = useRef([]);
  const [connections, setConnections] = useState([]);

  const jobs = t.experience.jobs;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 65%"],
  });
  const pathProgress = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  const computePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const next = jobs.map((job, idx) => {
      const portEl = portRefs.current[idx];
      const cardEl = cardRefs.current[idx];
      if (!portEl || !cardEl) return null;

      const pRect = portEl.getBoundingClientRect();
      const kRect = cardEl.getBoundingClientRect();

      const startX = pRect.left + pRect.width / 2 - cRect.left;
      const startY = pRect.top + pRect.height / 2 - cRect.top;

      const isLeft = idx % 2 === 0;
      const endX = (isLeft ? kRect.right : kRect.left) - cRect.left;
      const endY = kRect.top + 38 - cRect.top;

      // Trilha geométrica PCB: vertical -> chanfro 45° -> horizontal reta
      const dir = endX < startX ? -1 : 1;
      const chamfer = Math.min(
        22,
        Math.abs(endX - startX) * 0.45,
        Math.abs(endY - startY) * 0.45
      );
      const d = `M ${startX} ${startY} L ${startX} ${endY - chamfer} L ${
        startX + dir * chamfer
      } ${endY} L ${endX} ${endY}`;

      return {
        d,
        startX,
        startY,
        endX,
        endY,
        isCurrent: Boolean(job.isCurrent),
      };
    });

    setConnections(next.filter(Boolean));
  }, [jobs]);

  useEffect(() => {
    computePaths();
    const ro = new ResizeObserver(() => {
      computePaths();
    });
    if (containerRef.current) ro.observe(containerRef.current);
    cardRefs.current.forEach((el) => {
      if (el) ro.observe(el);
    });
    window.addEventListener("resize", computePaths);

    const timer = setTimeout(computePaths, 250);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computePaths);
      clearTimeout(timer);
    };
  }, [computePaths]);

  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <TerminalSectionHeader
        cmd={t.experience.cmd}
        title={t.experience.title}
        subtitle={t.experience.subtitle}
      />

      {/* Container da Arquitetura */}
      <div ref={containerRef} className="relative">
        {/* Nó Central: Nuvem-Cérebro Neural */}
        <div className="flex justify-center mb-10 md:mb-16 relative z-20">
          <NeuralCloudCore
            label={t.experience.coreLabel}
            jobs={jobs}
            portRefs={portRefs}
          />
        </div>

        {/* SVG Dinâmico Desktop: Trilhas de Circuito PCB 90°/45° */}
        <svg
          aria-hidden="true"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
        >
          {connections.map((conn, idx) => (
            <g key={idx}>
              {/* Trilha base PCB 100% conectada sempre */}
              <path
                d={conn.d}
                fill="none"
                stroke={conn.isCurrent ? "rgba(6, 182, 212, 0.4)" : "currentColor"}
                strokeWidth={conn.isCurrent ? "2" : "1.5"}
                strokeLinejoin="round"
                className={conn.isCurrent ? "" : "text-zinc-300 dark:text-zinc-800"}
              />

              {/* Camada de energização progressiva guiada pelo scroll */}
              <motion.path
                d={conn.d}
                fill="none"
                stroke={conn.isCurrent ? "#06b6d4" : "#22d3ee"}
                strokeWidth={conn.isCurrent ? "2" : "1.5"}
                strokeLinejoin="round"
                style={{ pathLength: pathProgress }}
                className={conn.isCurrent ? "opacity-90" : "opacity-45"}
              />

              {/* Pulso de sinal contínuo somente no cargo atual */}
              {conn.isCurrent && (
                <path
                  d={conn.d}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeDasharray="8 16"
                  strokeLinejoin="round"
                  style={{ animation: "data-flow 1.2s linear infinite" }}
                />
              )}

              {/* Via / Pad PCB na borda do card */}
              <circle
                cx={conn.endX}
                cy={conn.endY}
                r="6"
                fill="none"
                stroke={conn.isCurrent ? "#06b6d4" : "currentColor"}
                strokeWidth="1.2"
                className={
                  conn.isCurrent
                    ? "opacity-60"
                    : "text-zinc-300 dark:text-zinc-700"
                }
              />
              <circle
                cx={conn.endX}
                cy={conn.endY}
                r={conn.isCurrent ? "3" : "2.5"}
                fill={conn.isCurrent ? "#10b981" : "currentColor"}
                className={
                  conn.isCurrent ? "" : "text-zinc-400 dark:text-zinc-600"
                }
              />
            </g>
          ))}
        </svg>

        {/* Cards de Experiência */}
        <div className="relative pl-6 md:pl-0 border-l md:border-l-0 border-zinc-200 dark:border-white/[0.08] flex flex-col gap-8 md:gap-12">
          {jobs.map((job, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`relative flex ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Marcador da Timeline Mobile */}
                <span
                  className={`md:hidden absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-[#050507] ${
                    job.isCurrent
                      ? "bg-emerald-500"
                      : "bg-zinc-400 dark:bg-zinc-600"
                  }`}
                />

                <div className="w-full md:w-[41%]">
                  <ExperienceCard
                    job={job}
                    index={idx}
                    t={t}
                    cardRef={(el) => (cardRefs.current[idx] = el)}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
