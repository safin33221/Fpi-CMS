"use client";

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ChartFilterOption {
    label: string;
    value: string;
}

interface ChartCardProps {
    title: string;
    description?: string;
    filters?: ChartFilterOption[];
    activeFilter?: string;
    onFilterChange?: (value: string) => void;
    action?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

export function ChartCard({
    title,
    description,
    filters,
    activeFilter,
    onFilterChange,
    action,
    children,
    className,
}: ChartCardProps) {
    return (
        <Card className={cn("gap-4 py-5", className)}>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-5">
                <div className="space-y-0.5">
                    <CardTitle>{title}</CardTitle>
                    {description && (
                        <CardDescription className="text-xs">
                            {description}
                        </CardDescription>
                    )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                    {filters && filters.length > 0 && onFilterChange && (
                        <div className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
                            {filters.map((filter) => {
                                const isActive = activeFilter === filter.value;
                                return (
                                    <button
                                        key={filter.value}
                                        type="button"
                                        onClick={() => onFilterChange(filter.value)}
                                        className={cn(
                                            "rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150",
                                            isActive
                                                ? "bg-card text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
                                                : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {filter.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                    {action}
                </div>
            </CardHeader>

            <CardContent className="px-5">{children}</CardContent>
        </Card>
    );
}

export interface TrendPoint {
    label: string;
    value: number;
}

interface TrendAreaChartProps {
    data: TrendPoint[];
    unit?: string;
    color?: string;
    height?: number;
}

export function TrendAreaChart({
    data,
    unit = "",
    color = "#3730A3",
    height = 220,
}: TrendAreaChartProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    if (!data.length) {
        return (
            <div className="flex h-44 items-center justify-center text-xs text-muted-foreground">
                No trend data available
            </div>
        );
    }

    const width = 640;
    const padLeft = 40;
    const padRight = 16;
    const padTop = 16;
    const padBottom = 28;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const maxVal = Math.max(1, ...data.map((d) => d.value));
    const stepX = data.length > 1 ? chartW / (data.length - 1) : chartW;

    const points = data.map((d, idx) => {
        const x = padLeft + (data.length > 1 ? idx * stepX : chartW / 2);
        const y = padTop + chartH - (d.value / maxVal) * chartH;
        return { x, y, ...d };
    });

    const linePath = points
        .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(" ");

    const areaPath =
        points.length > 1
            ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
                  padTop + chartH
              ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`
            : "";

    const gridRatios = [0, 0.25, 0.5, 0.75, 1];
    const hovered = hoveredIndex !== null ? points[hoveredIndex] : null;

    return (
        <div className="relative w-full">
            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full overflow-visible"
                role="img"
                aria-label="Trend chart"
            >
                <defs>
                    <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.14" />
                        <stop offset="100%" stopColor={color} stopOpacity="0.01" />
                    </linearGradient>
                </defs>

                {/* Horizontal Dashed Gridlines Only */}
                {gridRatios.map((ratio) => {
                    const y = padTop + chartH - ratio * chartH;
                    const tickVal = Math.round(maxVal * ratio);
                    return (
                        <g key={ratio}>
                            <line
                                x1={padLeft}
                                y1={y}
                                x2={width - padRight}
                                y2={y}
                                stroke="#E2E8F0"
                                strokeDasharray="3 3"
                                strokeWidth="1"
                            />
                            <text
                                x={padLeft - 8}
                                y={y + 3}
                                textAnchor="end"
                                className="fill-slate-400 text-[10px] tabular-nums"
                            >
                                {tickVal.toLocaleString()}
                            </text>
                        </g>
                    );
                })}

                {/* Area & Crisp Stroke */}
                {areaPath && <path d={areaPath} fill="url(#trendFill)" />}
                <path
                    d={linePath}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* X-Axis Labels & Hover Targets */}
                {points.map((p, idx) => {
                    const isHovered = hoveredIndex === idx;
                    return (
                        <g key={p.label}>
                            <text
                                x={p.x}
                                y={height - 6}
                                textAnchor="middle"
                                className="fill-slate-500 text-[10px]"
                            >
                                {p.label}
                            </text>

                            {isHovered && (
                                <>
                                    <line
                                        x1={p.x}
                                        y1={padTop}
                                        x2={p.x}
                                        y2={padTop + chartH}
                                        stroke="#CBD5E1"
                                        strokeWidth="1"
                                    />
                                    <circle
                                        cx={p.x}
                                        cy={p.y}
                                        r="4.5"
                                        fill="#FFFFFF"
                                        stroke={color}
                                        strokeWidth="2"
                                    />
                                </>
                            )}

                            <rect
                                x={p.x - Math.max(16, stepX / 2)}
                                y={padTop}
                                width={Math.max(32, stepX)}
                                height={chartH}
                                fill="transparent"
                                className="cursor-pointer"
                                onMouseEnter={() => setHoveredIndex(idx)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            />
                        </g>
                    );
                })}
            </svg>

            {hovered && (
                <div
                    className="pointer-events-none absolute top-2 right-2 rounded-lg border border-border bg-popover px-3 py-1.5 text-xs shadow-sm"
                >
                    <p className="font-medium text-muted-foreground">{hovered.label}</p>
                    <p className="font-semibold text-foreground tabular-nums">
                        {unit}
                        {hovered.value.toLocaleString()}
                    </p>
                </div>
            )}
        </div>
    );
}

export interface BarItem {
    label: string;
    value: number;
    secondaryLabel?: string;
}

interface CleanBarChartProps {
    data: BarItem[];
    unit?: string;
    color?: string;
}

export function CleanBarChart({
    data,
    unit = "",
    color = "#3730A3",
}: CleanBarChartProps) {
    const maxVal = Math.max(1, ...data.map((d) => d.value));

    if (!data.length) {
        return (
            <div className="flex h-36 items-center justify-center text-xs text-muted-foreground">
                No breakdown data available
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {data.map((item) => {
                const pct = Math.round((item.value / maxVal) * 100);
                return (
                    <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-3 text-xs">
                            <span className="font-medium text-foreground truncate">
                                {item.label}
                            </span>
                            <span className="text-muted-foreground tabular-nums shrink-0">
                                <strong className="font-semibold text-foreground">
                                    {unit}
                                    {item.value.toLocaleString()}
                                </strong>
                                {item.secondaryLabel ? ` · ${item.secondaryLabel}` : ""}
                            </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                    width: `${pct}%`,
                                    backgroundColor: color,
                                }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export interface DonutSegment {
    label: string;
    value: number;
    color: string;
}

interface MinimalDonutChartProps {
    segments: DonutSegment[];
    centerLabel?: string;
    centerValue?: string | number;
}

export function MinimalDonutChart({
    segments,
    centerLabel = "Total",
    centerValue,
}: MinimalDonutChartProps) {
    const total = segments.reduce((sum, s) => sum + s.value, 0);
    const radius = 44;
    const circumference = 2 * Math.PI * radius;

    let offset = 0;

    return (
        <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative h-32 w-32 shrink-0">
                <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
                    <circle
                        cx="55"
                        cy="55"
                        r={radius}
                        fill="none"
                        stroke="#F1F5F9"
                        strokeWidth="12"
                    />
                    {total > 0 &&
                        segments.map((seg) => {
                            const segLen = (seg.value / total) * circumference;
                            const dashArray = `${segLen} ${circumference - segLen}`;
                            const dashOffset = -offset;
                            offset += segLen;

                            return (
                                <circle
                                    key={seg.label}
                                    cx="55"
                                    cy="55"
                                    r={radius}
                                    fill="none"
                                    stroke={seg.color}
                                    strokeWidth="12"
                                    strokeDasharray={dashArray}
                                    strokeDashoffset={dashOffset}
                                    strokeLinecap="butt"
                                />
                            );
                        })}
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                        {centerLabel}
                    </span>
                    <span className="text-lg font-bold text-foreground tabular-nums">
                        {centerValue ?? total.toLocaleString()}
                    </span>
                </div>
            </div>

            <div className="flex-1 w-full space-y-2">
                {segments.map((seg) => {
                    const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
                    return (
                        <div
                            key={seg.label}
                            className="flex items-center justify-between text-xs"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <span
                                    className="h-2.5 w-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: seg.color }}
                                />
                                <span className="text-foreground truncate">
                                    {seg.label}
                                </span>
                            </div>
                            <span className="text-muted-foreground tabular-nums shrink-0">
                                <strong className="font-semibold text-foreground">
                                    {seg.value.toLocaleString()}
                                </strong>{" "}
                                ({pct}%)
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
