"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Top Electric Blue -> Cyan Pulse Sweep on Route Change */}
      {!prefersReducedMotion && (
        <motion.div
          key={`pulse-${pathname}`}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#4263EB] via-[#00D4FF] to-[#4263EB] shadow-[0_0_12px_rgba(0,212,255,0.7)]"
          aria-hidden="true"
        />
      )}

      {/* Smooth Depth-Scale + Blur Reveal on Tab Switch */}
      <motion.div
        key={pathname}
        initial={
          prefersReducedMotion
            ? false
            : {
                opacity: 0.94,
                y: 12,
                scale: 0.99,
                filter: "blur(3px)",
              }
        }
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.36,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex-1"
      >
        {children}
      </motion.div>
    </>
  );
}
