"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StickyActionBarProps {
  summary: React.ReactNode;
  action: React.ReactNode;
  aboveBottomNav?: boolean;
  className?: string;
}

export function StickyActionBar({
  summary,
  action,
  aboveBottomNav = true,
  className,
}: StickyActionBarProps) {
  return (
    <div
      className={cn(
        "fixed left-0 right-0 w-full z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] px-4 py-3",
        aboveBottomNav
          ? "bottom-[calc(64px+env(safe-area-inset-bottom,0px))]"
          : "bottom-0 pb-[calc(12px+env(safe-area-inset-bottom,0px))]",
        "lg:sticky lg:bottom-4 lg:left-auto lg:right-auto lg:rounded-2xl lg:border lg:shadow-sm lg:mt-4",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">{summary}</div>
        <div className="shrink-0">{action}</div>
      </div>
    </div>
  );
}
