import React from 'react';
import { motion } from 'framer-motion';

const FLOWS = {
  'healthcare-solutions': ['Care Portal', '.NET MVC', 'REST APIs', 'SQL / RDLC'],
  'insurance-solutions': ['DNN / VB', 'Migration', '.NET 8 MVC', 'Compliance'],
  'government-websites': ['GUDC / MSIDC', '.NET Core', 'jQuery / JS', 'PostgreSQL'],
  erp: ['Sanchay Suite', '.NET MVC', 'Modules', 'jQuery / JS'],
  'company-digital-platforms': ['Rodic Hub', '.NET Core', 'Blazor UI', 'SQL Server'],
  'company-organizer-2': ['MVC 4', '.NET 10', 'Microservices', 'RabbitMQ', 'React'],
};

/**
 * Animated SVG architecture flow backdrop displayed inside each project card banner.
 */
export default function ProjectDiagram({ projectId }) {
  const nodes = FLOWS[projectId] || ['Client', 'API', 'Service', 'DB'];
  const count = nodes.length;
  const paddingX = 12;
  const step = count > 1 ? (100 - paddingX * 2) / (count - 1) : 0;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-4 top-12 bottom-[72px] pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden flex items-center"
    >
      <svg
        viewBox="0 0 100 24"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full"
      >
        {/* Connecting line */}
        <line
          x1={paddingX}
          y1="9"
          x2={100 - paddingX}
          y2="9"
          stroke="rgba(255, 162, 112, 0.4)"
          strokeWidth="0.45"
          strokeDasharray="1.8 1.4"
        />

        {/* Animated data pulse traveling along the flow */}
        <motion.circle
          r="1.05"
          cy="9"
          fill="#FF8A50"
          initial={{ cx: paddingX, opacity: 0 }}
          animate={{ cx: [paddingX, 100 - paddingX], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Node markers */}
        {nodes.map((label, idx) => {
          const cx = paddingX + idx * step;
          return (
            <g key={label}>
              <circle
                cx={cx}
                cy="9"
                r="2.2"
                fill="rgba(15, 20, 34, 0.92)"
                stroke="rgba(255, 138, 80, 0.9)"
                strokeWidth="0.5"
              />
              <circle cx={cx} cy="9" r="0.75" fill="#FF641E" />
              <text
                x={cx}
                y="17.5"
                textAnchor="middle"
                fill="rgba(255, 237, 213, 0.9)"
                fontSize="2.75"
                fontFamily="JetBrains Mono, monospace"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
