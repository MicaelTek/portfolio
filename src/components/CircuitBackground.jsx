import React, { useEffect, useRef } from "react";

const CircuitBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    const handlePointerMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        if (containerRef.current) {
          containerRef.current.style.setProperty("--cursor-x", `${e.clientX}px`);
          containerRef.current.style.setProperty("--cursor-y", `${e.clientY}px`);
        }
        rafId = null;
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-[#f8f9fb] dark:bg-[#050507] overflow-hidden"
    >
      {/* Orbe de luz ambiente que acompanha o cursor suavemente */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-100"
        style={{
          background:
            "radial-gradient(520px circle at var(--cursor-x, 50%) var(--cursor-y, 25%), rgba(34, 211, 238, 0.085), transparent 60%)",
        }}
      />

      {/* Brilho radial superior fixo */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-cyan-500/[0.06] dark:bg-cyan-400/[0.07] blur-3xl" />

      {/* Grade técnica sutil no topo com máscara radial */}
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(161,161,170,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(161,161,170,0.16) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 55% at 50% 10%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 55% at 50% 10%, black 35%, transparent 100%)",
        }}
      />

      {/* Textura grain ultra-sutil */}
      <div className="absolute inset-0 noise-overlay" />
    </div>
  );
};

export default CircuitBackground;
