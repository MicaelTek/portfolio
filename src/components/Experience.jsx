import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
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
    <SpotlightCard className="px-7 pt-5 pb-4 inline-flex flex-col items-center gap-3">
      {/* Nuvem + Cérebro Real (Hemisfério Esquerdo Orgânico + Direito Circuito PCB) */}
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-cyan-500/15 dark:bg-cyan-400/15 blur-2xl rounded-full pointer-events-none" />
        <svg
          aria-hidden="true"
          viewBox="0 0 220 124"
          className="w-48 h-28 sm:w-56 sm:h-32 relative z-10"
        >
          <defs>
            <linearGradient id="neuralCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id="cloudFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Silhueta da Nuvem */}
          <path
            d="M 46 106 L 174 106 C 194 106 208 92 208 74 C 208 58 196 45 180 42 C 175 21 157 7 135 7 C 120 7 107 14 99 25 C 91 18 81 14 70 14 C 50 14 34 29 33 49 C 19 52 10 64 10 78 C 10 94 26 106 46 106 Z"
            fill="url(#cloudFill)"
            stroke="url(#neuralCloudGrad)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* CÉREBRO CENTRAL: Fissura Longitudinal */}
          <line
            x1="110"
            y1="30"
            x2="110"
            y2="92"
            stroke="url(#neuralCloudGrad)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* HEMISFÉRIO ESQUERDO (Orgânico com Lobos & Circunvoluções) */}
          <path
            d="M 107 31 C 99 29 90 32 86 38 C 77 38 71 45 72 54 C 65 58 65 69 72 74 C 71 82 78 89 87 88 C 91 93 101 94 107 90"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Sulcos internos do hemisfério esquerdo */}
          <path
            d="M 107 43 C 98 42 92 46 90 52 M 72 54 C 79 54 84 58 85 63 M 107 62 C 97 60 89 65 88 73 M 72 74 C 79 74 84 77 86 81 M 107 78 C 99 78 94 81 93 86"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* HEMISFÉRIO DIREITO (Contorno Simétrico + Circuito PCB) */}
          <path
            d="M 113 31 C 121 29 130 32 134 38 C 143 38 149 45 148 54 C 155 58 155 69 148 74 C 149 82 142 89 133 88 C 129 93 119 94 113 90"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Trilhas PCB no hemisfério direito */}
          <path
            d="M 113 40 L 122 40 L 127 35 M 113 51 L 128 51 L 135 44 M 113 61 L 136 61 L 142 55 M 113 71 L 127 71 L 134 78 M 113 82 L 123 82 L 127 86"
            fill="none"
            stroke="#10b981"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Vias / Nós PCB no hemisfério direito */}
          <circle cx="127" cy="35" r="2.2" fill="#22d3ee" />
          <circle cx="135" cy="44" r="2.2" fill="#10b981" />
          <circle cx="142" cy="55" r="2.4" fill="#22d3ee" />
          <circle cx="134" cy="78" r="2.2" fill="#10b981" />
          <circle cx="127" cy="86" r="2.2" fill="#22d3ee" />
        </svg>
      </div>

      {/* Rótulo */}
      <div className="text-[11px] font-mono font-semibold tracking-wider text-zinc-700 dark:text-zinc-200">
        {label}
      </div>

      {/* 4 Pads de Saída PCB (Desktop) */}
      <div className="hidden md:flex items-center gap-6 pt-1">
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
        <div className="flex justify-center mb-10 md:mb-14 relative z-20">
          <NeuralCloudCore
            label={t.experience.coreLabel}
            jobs={jobs}
            portRefs={portRefs}
          />
        </div>

        {/* SVG Dinâmico Desktop: Trilhas de Circuito PCB + Luz fluida de carregamento */}
        <svg
          aria-hidden="true"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
        >
          {connections.map((conn, idx) => (
            <g key={idx}>
              {/* Trilha base PCB 100% conectada */}
              <path
                d={conn.d}
                fill="none"
                stroke={conn.isCurrent ? "rgba(6, 182, 212, 0.35)" : "currentColor"}
                strokeWidth={conn.isCurrent ? "2" : "1.5"}
                strokeLinejoin="round"
                className={conn.isCurrent ? "" : "text-zinc-300 dark:text-zinc-800"}
              />

              {/* Energização rápida e fluida ao entrar na viewport */}
              <motion.path
                d={conn.d}
                fill="none"
                stroke={conn.isCurrent ? "#06b6d4" : "#22d3ee"}
                strokeWidth={conn.isCurrent ? "2" : "1.5"}
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: conn.isCurrent ? 0.85 : 0.45 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.1,
                }}
              />

              {/* Feixe contínuo de energia fluida (estilo carregando) */}
              <path
                d={conn.d}
                fill="none"
                stroke={conn.isCurrent ? "#34d399" : "#22d3ee"}
                strokeWidth={conn.isCurrent ? "2.4" : "1.6"}
                strokeLinecap="round"
                strokeDasharray="28 152"
                strokeLinejoin="round"
                opacity={conn.isCurrent ? "0.95" : "0.5"}
                style={{
                  animation: `circuit-stream ${
                    conn.isCurrent ? "1.6s" : "2.6s"
                  } linear infinite`,
                }}
              />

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
                    ? "opacity-70"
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

        {/* Cards de Experiência mais próximos no desktop (intercalados) */}
        <div className="relative pl-6 md:pl-0 border-l md:border-l-0 border-zinc-200 dark:border-white/[0.08] flex flex-col gap-8 md:gap-0">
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
                } ${idx > 0 ? "md:-mt-28" : ""}`}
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
