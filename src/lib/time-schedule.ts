import { Weekday } from "@/types/routine";

export type ClassPhase = "ONGOING" | "UPCOMING" | "COMPLETED";

export interface TimeSlotLike {
  id: string;
  startTime: string;
  endTime: string;
}

export interface ResolvedClassSlot<T extends TimeSlotLike> {
  item: T;
  phase: ClassPhase;
  startMinutes: number;
  endMinutes: number;
  minutesRemaining: number;
  minutesUntilStart: number;
}

export interface ScheduleResolution<T extends TimeSlotLike> {
  current: ResolvedClassSlot<T> | null;
  next: ResolvedClassSlot<T> | null;
  timeline: ResolvedClassSlot<T>[];
  allCompleted: boolean;
}

/**
 * Parses "09:00", "14:30", or "02:15 PM" into minutes since midnight.
 * Returns null if the string cannot be parsed.
 */
export function parseTimeToMinutes(raw: string): number | null {
  if (!raw) return null;
  const trimmed = raw.trim().toUpperCase();
  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/);
  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3];

  if (Number.isNaN(hours) || Number.isNaN(minutes) || minutes < 0 || minutes > 59) {
    return null;
  }

  if (meridiem === "PM" && hours < 12) {
    hours += 12;
  } else if (meridiem === "AM" && hours === 12) {
    hours = 0;
  }

  if (hours < 0 || hours > 23) return null;
  return hours * 60 + minutes;
}

export function formatTimeDisplay(raw: string): string {
  const mins = parseTimeToMinutes(raw);
  if (mins === null) return raw;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatCountdown(totalMinutes: number): string {
  if (totalMinutes <= 0) return "Now";
  if (totalMinutes < 60) return `${totalMinutes}m`;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/**
 * Returns YYYY-MM-DD in Asia/Dhaka (UTC+6) so late-night/early-morning sessions
 * (00:00–05:59 BST) never fall back to yesterday's UTC date.
 */
export function getDhakaDateString(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function resolveDaySchedule<T extends TimeSlotLike>(
  classes: T[],
  now: Date = new Date()
): ScheduleResolution<T> {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const sorted = [...classes]
    .map((item) => {
      const startMinutes = parseTimeToMinutes(item.startTime) ?? 0;
      const endMinutes = parseTimeToMinutes(item.endTime) ?? startMinutes + 45;
      let phase: ClassPhase = "UPCOMING";

      if (nowMinutes >= startMinutes && nowMinutes < endMinutes) {
        phase = "ONGOING";
      } else if (nowMinutes >= endMinutes) {
        phase = "COMPLETED";
      }

      return {
        item,
        phase,
        startMinutes,
        endMinutes,
        minutesRemaining: Math.max(0, endMinutes - nowMinutes),
        minutesUntilStart: Math.max(0, startMinutes - nowMinutes),
      };
    })
    .sort((a, b) => a.startMinutes - b.startMinutes);

  const current = sorted.find((s) => s.phase === "ONGOING") ?? null;
  const next = sorted.find((s) => s.phase === "UPCOMING") ?? null;
  const allCompleted =
    sorted.length > 0 && sorted.every((s) => s.phase === "COMPLETED");

  return {
    current,
    next,
    timeline: sorted,
    allCompleted,
  };
}

export const WEEKDAY_ORDER: { key: Weekday; short: string; label: string }[] = [
  { key: "SATURDAY", short: "Sat", label: "Saturday" },
  { key: "SUNDAY", short: "Sun", label: "Sunday" },
  { key: "MONDAY", short: "Mon", label: "Monday" },
  { key: "TUESDAY", short: "Tue", label: "Tuesday" },
  { key: "WEDNESDAY", short: "Wed", label: "Wednesday" },
  { key: "THURSDAY", short: "Thu", label: "Thursday" },
  { key: "FRIDAY", short: "Fri", label: "Friday" },
];

export function getGreetingByHour(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const WEEKDAY_FROM_EN_LONG: Record<string, Weekday> = {
  Saturday: "SATURDAY",
  Sunday: "SUNDAY",
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
};

export function getDhakaWeekday(date: Date = new Date()): Weekday {
  const weekdayName = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
  }).format(date);

  return WEEKDAY_FROM_EN_LONG[weekdayName] ?? "SATURDAY";
}
