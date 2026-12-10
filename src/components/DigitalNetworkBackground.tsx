"use client";

import { motion, useReducedMotion } from "framer-motion";

const NETWORK_NODES = [
  { id: 1, cx: 140, cy: 120, r: 4, delay: 0 },
  { id: 2, cx: 340, cy: 85, r: 5, delay: 0.4 },
  { id: 3, cx: 580, cy: 140, r: 4.5, delay: 0.8 },
  { id: 4, cx: 820, cy: 95, r: 4, delay: 0.2 },
  { id: 5, cx: 1020, cy: 165, r: 5, delay: 0.6 },
  { id: 6, cx: 240, cy: 290, r: 4.5, delay: 0.5 },
  { id: 7, cx: 480, cy: 260, r: 6, delay: 0.1 },
  { id: 8, cx: 710, cy: 310, r: 4.5, delay: 0.9 },
  { id: 9, cx: 950, cy: 280, r: 4, delay: 0.3 },
  { id: 10, cx: 170, cy: 430, r: 4, delay: 0.7 },
  { id: 11, cx: 420, cy: 410, r: 5, delay: 0.2 },
  { id: 12, cx: 660, cy: 450, r: 4.5, delay: 0.6 },
  { id: 13, cx: 890, cy: 420, r: 5, delay: 0.4 },
];

const NETWORK_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [1, 6],
  [2, 6],
  [2, 7],
  [3, 8],
  [4, 8],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [5, 10],
  [6, 10],
  [7, 11],
  [8, 12],
  [9, 10],
  [10, 11],
  [11, 12],
];

export function DigitalNetworkBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Ambient radial gradients */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.35, 0.5, 0.35],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#4263EB]/25 via-[#00D4FF]/20 to-transparent blur-3xl"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 24, 0],
                y: [0, -18, 0],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#4263EB]/15 blur-3xl"
      />

      {/* Abstract Digital Network SVG */}
      <svg
        viewBox="0 0 1160 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full object-cover opacity-55 dark:opacity-75"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="edge-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4263EB" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {NETWORK_EDGES.map(([fromIdx, toIdx], idx) => {
          const from = NETWORK_NODES[fromIdx];
          const to = NETWORK_NODES[toIdx];
          return (
            <line
              key={idx}
              x1={from.cx}
              y1={from.cy}
              x2={to.cx}
              y2={to.cy}
              stroke="url(#edge-grad)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          );
        })}

        {NETWORK_NODES.map((node) => (
          <g key={node.id}>
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 2.5}
              fill="#00D4FF"
              initial={{ opacity: 0.08 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.12 }
                  : {
                      opacity: [0.06, 0.22, 0.06],
                      scale: [0.9, 1.25, 0.9],
                    }
              }
              transition={{
                duration: 4.5,
                delay: node.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="#4263EB"
              className="dark:fill-[#00D4FF]"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
