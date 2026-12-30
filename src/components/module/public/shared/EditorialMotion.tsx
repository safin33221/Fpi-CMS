"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.32,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionEyebrowProps {
  label: string;
  index?: string;
  className?: string;
}

export function SectionEyebrow({
  label,
  index,
  className = "",
}: SectionEyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B5D3B] ${className}`}
    >
      <span className="h-[2px] w-6 shrink-0 bg-[#0B5D3B]" aria-hidden="true" />
      <span className="tabular-nums">
        {index ? `${index} / ${label}` : label}
      </span>
    </div>
  );
}
