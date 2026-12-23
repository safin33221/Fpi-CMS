"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                 MobileCard                                 */
/* -------------------------------------------------------------------------- */

interface MobileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function MobileCard({
  className,
  interactive = false,
  children,
  ...props
}: MobileCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white border border-[#E5E7EB] p-4",
        interactive && "pressable active:bg-slate-50/80 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 StatusPill                                 */
/* -------------------------------------------------------------------------- */

export type StatusTone = "indigo" | "emerald" | "amber" | "rose" | "neutral";

const TONE_CLASSES: Record<StatusTone, string> = {
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  amber: "bg-amber-50 text-amber-700 border-amber-200/80",
  rose: "bg-rose-50 text-rose-700 border-rose-200/80",
  neutral: "bg-slate-100 text-slate-700 border-slate-200/80",
};

interface StatusPillProps {
  tone?: StatusTone;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function StatusPill({
  tone = "neutral",
  pulse = false,
  children,
  className,
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
        TONE_CLASSES[tone],
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MobileListTile                               */
/* -------------------------------------------------------------------------- */

interface MobileListTileProps {
  title: string;
  subtitle?: string;
  meta?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  showChevron?: boolean;
  className?: string;
}

export function MobileListTile({
  title,
  subtitle,
  meta,
  leading,
  trailing,
  href,
  onClick,
  showChevron = false,
  className,
}: MobileListTileProps) {
  const content = (
    <div
      className={cn(
        "flex items-center gap-3 min-h-[56px] px-3.5 py-3 rounded-2xl bg-white border border-[#E5E7EB]",
        (href || onClick) && "pressable active:bg-slate-50 cursor-pointer",
        className
      )}
    >
      {leading && <div className="shrink-0">{leading}</div>}
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold text-slate-900 truncate leading-snug">
          {title}
        </p>
        {subtitle && (
          <p className="text-[13px] text-slate-500 truncate mt-0.5">
            {subtitle}
          </p>
        )}
        {meta && (
          <p className="text-[12px] font-medium text-slate-400 tabular-nums mt-0.5">
            {meta}
          </p>
        )}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
      {showChevron && (
        <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="w-full text-left">
        {content}
      </button>
    );
  }

  return content;
}

/* -------------------------------------------------------------------------- */
/*                                SectionHeader                               */
/* -------------------------------------------------------------------------- */

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function SectionHeader({
  title,
  actionLabel,
  actionHref,
  onActionClick,
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between px-0.5">
      <h2 className="text-[14px] font-semibold tracking-tight text-slate-800">
        {title}
      </h2>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="text-[13px] font-medium text-[#3730A3] pressable py-1 px-1.5 -mr-1.5 rounded-lg"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionHref && onActionClick && (
        <button
          type="button"
          onClick={onActionClick}
          className="text-[13px] font-medium text-[#3730A3] pressable py-1 px-1.5 -mr-1.5 rounded-lg"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MobileSkeleton                               */
/* -------------------------------------------------------------------------- */

export function MobileSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-slate-200/70",
        className
      )}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*                              EmptyMobileState                              */
/* -------------------------------------------------------------------------- */

interface EmptyMobileStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyMobileState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyMobileStateProps) {
  return (
    <MobileCard className="flex flex-col items-center justify-center text-center py-8 px-5">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 mb-3">
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-[15px] font-semibold text-slate-900">{title}</p>
      <p className="text-[13px] text-slate-500 mt-1 max-w-[260px]">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </MobileCard>
  );
}
