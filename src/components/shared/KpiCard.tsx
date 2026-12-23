"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export type KpiTrendDirection = "up" | "down" | "neutral";

export interface KpiCardProps {
    label: string;
    value: string | number;
    subtext?: string;
    trend?: {
        value: string;
        direction?: KpiTrendDirection;
    };
    href?: string;
    className?: string;
}

export function KpiCard({
    label,
    value,
    subtext,
    trend,
    href,
    className,
}: KpiCardProps) {
    const trendStyles: Record<KpiTrendDirection, string> = {
        up: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]",
        down: "bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]",
        neutral: "bg-slate-100 text-slate-700 border-slate-200",
    };

    const TrendIcon =
        trend?.direction === "up"
            ? ArrowUpRight
            : trend?.direction === "down"
            ? ArrowDownRight
            : Minus;

    const content = (
        <div
            className={cn(
                "group rounded-xl border border-border bg-card p-5 transition-colors duration-150",
                href && "hover:border-slate-300 hover:bg-slate-50/40",
                className
            )}
        >
            <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground truncate">
                    {label}
                </p>

                {trend && (
                    <span
                        className={cn(
                            "inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums shrink-0",
                            trendStyles[trend.direction ?? "neutral"]
                        )}
                    >
                        <TrendIcon className="h-3 w-3" />
                        {trend.value}
                    </span>
                )}
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <p className="text-2xl md:text-[28px] font-bold tracking-tight text-foreground tabular-nums leading-none">
                    {typeof value === "number" ? value.toLocaleString() : value}
                </p>
            </div>

            {subtext && (
                <p className="mt-2 text-xs text-muted-foreground truncate tabular-nums">
                    {subtext}
                </p>
            )}
        </div>
    );

    if (href) {
        return (
            <Link href={href} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
                {content}
            </Link>
        );
    }

    return content;
}

export function KpiCardSkeleton() {
    return (
        <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <Skeleton className="h-7 w-28" />
            <Skeleton className="h-3 w-36" />
        </div>
    );
}
