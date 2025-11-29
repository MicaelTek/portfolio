import React from "react";

const CircuitBackground = () => (
  <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gray-50 dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden">
    <svg
      className="absolute inset-0 w-full h-full text-gray-300 dark:text-gray-800 transition-colors duration-300"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="none"
    >
      {/* Grupo Superior Direito - Traços de Circuito Escalonados */}
      <g transform="translate(1920, 0) scale(-1, 1)">
        {[...Array(18)].map((_, i) => {
          const offset = i * 50;
          // Aleatoriza ligeiramente a posição do degrau para uma sensação orgânica
          const stepStart = 100 + (i % 4) * 40;
          const stepLength = 60 + (i % 3) * 30;

          return (
            <path
              key={`tr-${i}`}
              d={`
                 M ${-100 + offset}, -50 
                 L ${-100 + offset + stepStart}, ${stepStart - 50} 
                 L ${-100 + offset + stepStart + stepLength}, ${stepStart - 50} 
                 L ${-100 + offset + stepStart + stepLength + 400}, ${
                stepStart - 50 + 400
              }
               `}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-20"
            />
          );
        })}
        {/* Nós do Circuito */}
        <circle
          cx="150"
          cy="100"
          r="3"
          fill="currentColor"
          className="opacity-40"
        />
        <circle
          cx="300"
          cy="250"
          r="3"
          fill="currentColor"
          className="opacity-40"
        />
        <circle
          cx="500"
          cy="150"
          r="3"
          fill="currentColor"
          className="opacity-40"
        />
      </g>

      {/* Grupo Inferior Esquerdo - Traços de Circuito Escalonados (Espelhado) */}
      <g transform="translate(0, 1080) scale(1, -1)">
        {[...Array(18)].map((_, i) => {
          const offset = i * 50;
          const stepStart = 100 + (i % 4) * 40;
          const stepLength = 60 + (i % 3) * 30;

          return (
            <path
              key={`bl-${i}`}
              d={`
                 M ${-100 + offset}, -50 
                 L ${-100 + offset + stepStart}, ${stepStart - 50} 
                 L ${-100 + offset + stepStart + stepLength}, ${stepStart - 50} 
                 L ${-100 + offset + stepStart + stepLength + 400}, ${
                stepStart - 50 + 400
              }
               `}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-20"
            />
          );
        })}
        {/* Nós do Circuito */}
        <circle
          cx="150"
          cy="100"
          r="3"
          fill="currentColor"
          className="opacity-40"
        />
        <circle
          cx="300"
          cy="250"
          r="3"
          fill="currentColor"
          className="opacity-40"
        />
        <circle
          cx="500"
          cy="150"
          r="3"
          fill="currentColor"
          className="opacity-40"
        />
      </g>

      {/* Sobreposição de Grade Sutil */}
      <defs>
        <pattern
          id="smallGrid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="opacity-10"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#smallGrid)" />
    </svg>
  </div>
);

export default CircuitBackground;
