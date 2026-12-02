import React from "react";
import { Github, Linkedin, Mail, Instagram, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import SpotlightCard from "./SpotlightCard";
import { TerminalTypeReveal } from "./TerminalTypeReveal";

const Footer = () => {
  const { t } = useLanguage();

  const links = [
    {
      href: "mailto:micaelsantosTI@outlook.com",
      label: "Email",
      Icon: Mail,
      external: false,
    },
    {
      href: "https://github.com/MicaelTek",
      label: "GitHub",
      Icon: Github,
      external: true,
    },
    {
      href: "https://www.linkedin.com/in/micael-santos-7660821bb/",
      label: "LinkedIn",
      Icon: Linkedin,
      external: true,
    },
    {
      href: "https://www.instagram.com/_micaeltek/",
      label: "Instagram",
      Icon: Instagram,
      external: true,
    },
  ];

  return (
    <footer id="footer" className="relative z-10 pt-10 pb-14">
      <SpotlightCard className="p-7 md:p-10 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="font-mono text-xs text-cyan-600 dark:text-cyan-400 mb-2">
              <TerminalTypeReveal text={t.footer.cmd} speed={20} delay={0} />
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              <TerminalTypeReveal text={t.footer.ctaTitle} speed={24} delay={200} />
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl">
              {t.footer.tagline}
            </p>
          </div>

          <a
            href="mailto:micaelsantosTI@outlook.com"
            className="border-beam-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-medium self-start md:self-auto shrink-0 hover:bg-zinc-800 dark:hover:bg-white"
          >
            <span>{t.footer.ctaButton}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </SpotlightCard>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-200/80 dark:border-white/[0.06]">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {links.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white/75 dark:bg-[#0c0c10]/75 text-xs font-mono text-zinc-700 dark:text-zinc-300 hover:border-cyan-500/60 hover:text-cyan-600 dark:hover:text-cyan-400"
            >
              <Icon size={13} />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
          {t.footer.developedBy}{" "}
          <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
            Micael Santos
          </span>{" "}
          • © {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
