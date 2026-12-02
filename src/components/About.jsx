import React from "react";
import { motion } from "framer-motion";
import {
  SiTypescript,
  SiReact,
  SiPhp,
  SiPython,
  SiTailwindcss,
  SiN8N,
  SiDocker,
} from "react-icons/si";
import { Bot, Workflow, Globe, Cpu, Layers, Zap } from "lucide-react";
import profileImg from "../assets/profile.webp";
import { useLanguage } from "../contexts/LanguageContext";
import SpotlightCard from "./SpotlightCard";
import { TerminalSectionHeader } from "./TerminalTypeReveal";

const stackItems = [
  { name: "TypeScript", Icon: SiTypescript, accent: "text-sky-500" },
  { name: "React", Icon: SiReact, accent: "text-cyan-500" },
  { name: "PHP", Icon: SiPhp, accent: "text-indigo-400" },
  { name: "Python", Icon: SiPython, accent: "text-amber-500" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, accent: "text-cyan-400" },
  { name: "n8n", Icon: SiN8N, accent: "text-rose-500" },
  { name: "IA & Agentes", Icon: Bot, accent: "text-emerald-500" },
  { name: "Bitrix24", Icon: Workflow, accent: "text-cyan-500" },
  { name: "Google APIs", Icon: Globe, accent: "text-blue-500" },
  { name: "Docker", Icon: SiDocker, accent: "text-sky-400" },
];

const pillarIcons = [Cpu, Layers, Zap];

const About = () => {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <TerminalSectionHeader cmd={t.about.cmd} title={t.about.title} />

      {/* Bento Grid Assimétrico */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Card Retrato Editorial */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-4 lg:row-span-2"
        >
          <SpotlightCard className="h-full flex flex-col p-2.5">
            <div className="relative flex-1 min-h-[340px] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 group">
              <img
                src={profileImg}
                alt="Micael Santos"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

              {/* Badge embutido no retrato */}
              <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-black/55 backdrop-blur-md px-3.5 py-2.5 flex items-center justify-between gap-2 text-white">
                <div className="min-w-0">
                  <p className="text-xs font-mono font-semibold truncate">
                    {t.about.profilePath}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t.about.loaded}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Card Narrativa */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-8"
        >
          <SpotlightCard className="p-6 md:p-7 h-full flex flex-col justify-between gap-4">
            <p className="text-base md:text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
              {t.about.intro}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-zinc-600 dark:text-zinc-400 border-t border-zinc-200/80 dark:border-white/[0.06] pt-4">
              {t.about.closing}
            </p>
          </SpotlightCard>
        </motion.div>

        {/* 3 Cards de Pilares */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.about.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] || Cpu;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
              >
                <SpotlightCard className="p-5 h-full flex flex-col gap-3">
                  <span className="w-8 h-8 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.04] flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <Icon size={16} />
                  </span>
                  <div>
                    <h3 className="text-sm font-mono font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.text}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Faixa Marquee Cinética da Stack */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-12 pt-2"
        >
          <SpotlightCard className="p-4 md:p-5">
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.about.coreSkills}
              </h3>
              <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                {stackItems.length} core tools
              </span>
            </div>

            <div className="marquee-mask overflow-hidden">
              <div className="marquee-track gap-3">
                {[...stackItems, ...stackItems].map(({ name, Icon, accent }, i) => (
                  <div
                    key={`${name}-${i}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-white/[0.03] text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200 shrink-0"
                  >
                    <Icon className={`text-sm ${accent}`} />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
