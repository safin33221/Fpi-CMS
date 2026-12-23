"use client";

import { Weekday } from "@/types/routine";
import { WEEKDAY_ORDER } from "@/lib/time-schedule";
import { cn } from "@/lib/utils";

interface DaySwitcherProps {
  selectedDay: Weekday;
  todayWeekday?: Weekday;
  onSelectDay: (day: Weekday) => void;
  countsByDay?: Partial<Record<Weekday, number>>;
}

export function DaySwitcher({
  selectedDay,
  todayWeekday,
  onSelectDay,
  countsByDay,
}: DaySwitcherProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 -mx-1 px-1">
      {WEEKDAY_ORDER.map(({ key, short }) => {
        const active = selectedDay === key;
        const isToday = todayWeekday === key;
        const count = countsByDay?.[key];

        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelectDay(key)}
            className={cn(
              "pressable touch-target relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold shrink-0 border transition-colors",
              active
                ? "bg-[#3730A3] text-white border-[#3730A3]"
                : "bg-white text-slate-600 border-[#E5E7EB] hover:bg-slate-50"
            )}
          >
            <span>{short}</span>
            {isToday && (
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  active ? "bg-emerald-300" : "bg-[#3730A3]"
                )}
              />
            )}
            {typeof count === "number" && (
              <span
                className={cn(
                  "text-[11px] tabular-nums rounded-full px-1.5 py-0.2",
                  active
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500"
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
