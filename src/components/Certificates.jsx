import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Copy, Check, ShieldCheck, Terminal } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import SpotlightCard from "./SpotlightCard";
import { TerminalSectionHeader } from "./TerminalTypeReveal";

const CredentialCopy = ({ cred, copyLabel, copiedLabel }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cred);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] text-[11px] font-mono text-zinc-700 dark:text-zinc-300 hover:border-cyan-500/60 shrink-0"
    >
      {copied ? (
        <>
          <Check size={11} className="text-emerald-500" />
          <span className="text-emerald-600 dark:text-emerald-400">
            {copiedLabel}
          </span>
        </>
      ) : (
        <>
          <Copy size={11} />
          <span>{copyLabel}</span>
        </>
      )}
    </button>
  );
};

const Certificates = () => {
  const { t } = useLanguage();

  return (
    <section
      id="qualifications"
      className="py-20 md:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <TerminalSectionHeader
        cmd={t.certificates.cmd}
        title={t.certificates.title}
        subtitle={t.certificates.subtitle}
      />

      {/* Formação Acadêmica: 2 Mini-Terminais .spec */}
      <div className="mb-10">
        <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
          {t.certificates.academicTitle}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.certificates.academic.map((item, idx) => {
            const specName = idx === 0 ? "unipds.spec" : "uniasselvi.spec";
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  className={`flex flex-col h-full ${
                    item.isActive
                      ? "!border-cyan-500/50 dark:!border-cyan-400/40"
                      : ""
                  }`}
                >
                  {/* Barra superior do terminal .spec */}
                  <div className="px-4 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] flex items-center justify-between gap-2 relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        ~/edu/{specName}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${
                        item.isActive
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
                          : "bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/[0.08]"
                      }`}
                    >
                      {item.isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                      {item.badge}
                    </span>
                  </div>

                  {/* Corpo estilo spec */}
                  <div className="p-6 flex flex-col gap-4 flex-1 relative z-10">
                    <div className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.04] flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                        <GraduationCap size={20} />
                      </span>
                      <div>
                        <h4 className="text-lg font-display font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400 mt-1">
                          {item.issuer}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      <span>period:</span>
                      <span className="text-zinc-800 dark:text-zinc-200 font-medium">
                        {item.period}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certificações Técnicas: Console Unificado de Credenciais */}
      <div>
        <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
          {t.certificates.certsTitle}
        </h3>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
        >
          <SpotlightCard>
            {/* Barra do Console */}
            <div className="px-4 py-2.5 border-b border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] flex items-center justify-between gap-2 relative z-10">
              <div className="flex items-center gap-2">
                <Terminal size={13} className="text-cyan-600 dark:text-cyan-400" />
                <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-300">
                  bash — {t.certificates.consoleCmd}
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                {t.certificates.certs.length} keys loaded
              </span>
            </div>

            {/* Linhas de Credenciais Verificadas */}
            <div className="divide-y divide-zinc-200/80 dark:divide-white/[0.06] relative z-10">
              {t.certificates.certs.map((cert, idx) => (
                <div
                  key={idx}
                  className="px-4 sm:px-6 py-4 flex flex-col md:grid md:grid-cols-12 md:items-center gap-3 md:gap-4 hover:bg-zinc-50/70 dark:hover:bg-white/[0.02] transition-colors"
                >
                  {/* Status + Título */}
                  <div className="md:col-span-6 flex items-start sm:items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-semibold shrink-0">
                      <ShieldCheck size={11} />
                      {t.certificates.verifiedBadge}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-display font-bold text-zinc-900 dark:text-zinc-50 truncate">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>
                  </div>

                  {/* Hash da Credencial + Botão Copiar */}
                  <div className="md:col-span-6 flex items-center justify-between md:justify-end gap-3">
                    <code className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-white/[0.04] px-2.5 py-1 rounded-md border border-zinc-200/70 dark:border-white/[0.06] truncate max-w-[210px] sm:max-w-xs">
                      {cert.cred}
                    </code>
                    <CredentialCopy
                      cred={cert.cred}
                      copyLabel={t.certificates.copyId}
                      copiedLabel={t.certificates.copied}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
