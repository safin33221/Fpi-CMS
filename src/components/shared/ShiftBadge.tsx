"use client";

import { cn } from "@/lib/utils";

export type ShiftValue = "MORNING" | "DAY";
export type TeacherShiftValue = "MORNING" | "DAY" | "BOTH";
export type ShiftFilterValue = "ALL" | "MORNING" | "DAY";

export function ShiftBadge({
  shift,
  className,
}: {
  shift?: TeacherShiftValue | null;
  className?: string;
}) {
  if (!shift) return null;

  const styles =
    shift === "DAY"
      ? "bg-indigo-50 text-indigo-700 border-indigo-200"
      : shift === "BOTH"
        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
        : "bg-amber-50 text-amber-800 border-amber-200";

  const label =
    shift === "DAY" ? "DAY" : shift === "BOTH" ? "BOTH SHIFTS" : "MORNING";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase shrink-0",
        styles,
        className
      )}
    >
      {label}
    </span>
  );
}

export function ShiftFilterToggle({
  value,
  onChange,
  className,
}: {
  value: ShiftFilterValue;
  onChange: (next: ShiftFilterValue) => void;
  className?: string;
}) {
  const options: Array<{ key: ShiftFilterValue; label: string }> = [
    { key: "ALL", label: "All Shifts" },
    { key: "MORNING", label: "Morning" },
    { key: "DAY", label: "Day" },
  ];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl border border-[#E5E7EB] bg-slate-50 p-1 gap-1",
        className
      )}
      role="tablist"
      aria-label="Filter by shift"
    >
      {options.map((opt) => {
        const active = value === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.key)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors",
              active
                ? "bg-[#3730A3] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
