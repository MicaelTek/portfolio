import React, { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

export const TerminalTypeReveal = ({
  text = "",
  speed = 24,
  delay = 0,
  className = "",
  showCursor = true,
  keepCursor = false,
  as: Component = "span",
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [displayedCount, setDisplayedCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setDisplayedCount(0);
    setStarted(false);
  }, [text]);

  useEffect(() => {
    if (!isInView || !text) return;

    let startTimeout;
    let tickTimeout;

    startTimeout = setTimeout(() => {
      setStarted(true);
      let current = 0;

      const step = () => {
        current += 1;
        setDisplayedCount(current);
        if (current < text.length) {
          tickTimeout = setTimeout(step, speed);
        }
      };

      tickTimeout = setTimeout(step, speed);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(tickTimeout);
    };
  }, [isInView, text, speed, delay]);

  const isComplete = displayedCount >= text.length;
  const visibleText = text.slice(0, displayedCount);
  const shouldShowCursor =
    showCursor && (keepCursor || (!isComplete && (started || isInView)));

  return (
    <Component ref={ref} className={`relative inline-block ${className}`}>
      {/* Texto fantasma invisível para evitar layout shift durante a digitação */}
      <span aria-hidden="true" className="opacity-0 select-none">
        {text}
        {showCursor && <span className="inline-block ml-0.5">_</span>}
      </span>
      <span className="absolute inset-0">
        {visibleText}
        {shouldShowCursor && (
          <span className="text-cyan-500 dark:text-cyan-400 animate-blink inline-block ml-0.5">
            _
          </span>
        )}
      </span>
    </Component>
  );
};

export const TerminalSectionHeader = ({ cmd, title, subtitle }) => {
  return (
    <div className="mb-12">
      <div className="font-mono text-xs tracking-wider text-cyan-600 dark:text-cyan-400">
        <TerminalTypeReveal text={cmd} speed={20} delay={0} />
      </div>
      <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-2 text-zinc-900 dark:text-zinc-50">
        <TerminalTypeReveal text={title} speed={24} delay={220} />
      </h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default TerminalTypeReveal;
