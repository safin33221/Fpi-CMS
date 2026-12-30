"use client";

import { useEffect, useRef, type ReactNode } from "react";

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
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      el.style.opacity = "";
      el.style.transform = "";
      el.style.transition = "";
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      return;
    }

    el.style.opacity = "0";
    el.style.transform = `translate3d(0, ${y}px, 0)`;

    const reveal = () => {
      el.style.transition = `opacity 320ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 320ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0)";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 80px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.style.opacity = "";
      el.style.transform = "";
      el.style.transition = "";
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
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
