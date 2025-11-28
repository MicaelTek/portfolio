import React from "react";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
} from "react-icons/fa";
import { MdOutlineAccountBalance } from "react-icons/md";
import { IoRocketOutline } from "react-icons/io5";

const education = [
  {
    title: "Análise e Desenv. de Sistemas",
    issuer: "UNIASSELVI",
    period: "Ago 2022 - Ago 2025",
    icon: FaGraduationCap,
    type: "CST",
  },
];

const certificates = [
  {
    title: "Fundamentos de Lógica",
    issuer: "Fundação Bradesco",
    date: "Nov 2023",
    cred: "5B0181AB-21C2-4DA9-8344-C9F3FBD7569D",
    icon: MdOutlineAccountBalance,
  },
  {
    title: "NLW IA",
    issuer: "Rocketseat",
    date: "Set 2023",
    cred: "1f1e4cf8-8602-4f3c-94fb-5a06ebd5eebc",
    icon: IoRocketOutline,
  },
  {
    title: "Discover",
    issuer: "Rocketseat",
    date: "Ago 2023",
    cred: "bb789a32-1b7c-4261-a5a1-1df9723613e0",
    icon: IoRocketOutline,
  },
];

const ChipCard = ({ title, issuer, icon: Icon, date, period, cred, type }) => (
  <div className="relative p-2 h-full">
    {/* Pins - Top/Bottom */}
    <div className="absolute top-0 left-4 right-4 h-1 flex justify-between">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="w-1 h-2 -mt-2 bg-current opacity-50"></div>
      ))}
    </div>
    <div className="absolute bottom-0 left-4 right-4 h-1 flex justify-between">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="w-1 h-2 -mb-2 bg-current opacity-50"></div>
      ))}
    </div>

    {/* Pins - Left/Right */}
    <div className="absolute left-0 top-4 bottom-4 w-1 flex flex-col justify-between">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="w-2 h-1 -ml-2 bg-current opacity-50"></div>
      ))}
    </div>
    <div className="absolute right-0 top-4 bottom-4 w-1 flex flex-col justify-between">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="w-2 h-1 -mr-2 bg-current opacity-50"></div>
      ))}
    </div>

    <div className="border-2 border-current rounded-lg p-6 flex flex-col items-center text-center bg-white dark:bg-black relative z-10 h-full hover:scale-105 transition-transform duration-300">
      <div className="absolute top-2 left-2 w-2 h-2 border border-current rounded-full"></div>
      <div className="absolute top-2 right-2 w-2 h-2 border border-current rounded-full"></div>
      <div className="absolute bottom-2 left-2 w-2 h-2 border border-current rounded-full"></div>
      <div className="absolute bottom-2 right-2 w-2 h-2 border border-current rounded-full"></div>

      <div className="mb-4 relative">
        <Icon className="text-4xl text-cyan-500 dark:text-cyan-300 opacity-100 drop-shadow-[0_0_2px_rgba(34,211,238,0.8)]" />
        {type && (
          <span className="absolute -top-2 -right-8 text-[9px] font-bold bg-current text-white dark:text-black px-1.5 py-0.5 rounded-full opacity-80">
            {type}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold mb-2 leading-tight">{title}</h3>
      <p className="text-sm font-bold opacity-80 mb-3">{issuer}</p>

      {(date || period) && (
        <div className="text-xs font-mono opacity-60 mb-3 border-b border-dashed border-current/30 pb-1">
          {date || period}
        </div>
      )}

      {cred && (
        <div className="mt-auto pt-2 w-full">
          <p className="text-[9px] font-mono opacity-50 break-all border-t border-dashed border-current/20 pt-1">
            ID: {cred.substring(0, 8)}...
          </p>
        </div>
      )}
    </div>
  </div>
);

import useIsMobile from "../hooks/useIsMobile";

const Certificates = () => {
  const isMobile = useIsMobile();
  // Combine all items for a unified grid
  const allItems = [
    ...education.map((item) => ({ ...item, category: "Formação" })),
    ...certificates.map((item) => ({ ...item, category: "Certificado" })),
  ];

  return (
    <section className="py-12 md:py-20 min-h-screen">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-6xl font-bold flex items-center justify-center gap-4 mb-4">
          QUALIFICAÇÕES{" "}
          <span className="font-mono text-2xl md:text-3xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-500">
            &lt;/&gt;
          </span>
        </h2>
        <p className="text-sm md:text-base opacity-60 max-w-2xl mx-auto font-mono">
          Formação acadêmica e certificações técnicas
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {allItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: isMobile ? -50 : 0 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <ChipCard {...item} type={item.type || item.category} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
