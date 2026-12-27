"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { DaySwitcher } from "@/components/mobile/DaySwitcher";
import {
  formatTimeDisplay,
  getDhakaWeekday,
  WEEKDAY_ORDER,
} from "@/lib/time-schedule";
import { IClassRoutine, Weekday } from "@/types/routine";
import {
  ShiftBadge,
  ShiftFilterToggle,
  ShiftFilterValue,
} from "@/components/shared/ShiftBadge";

interface Props {
  routines: IClassRoutine[];
  teacherName: string;
  designation: string;
  departmentName: string;
}

export default function TeacherRoutineView({
  routines,
  designation,
  departmentName,
}: Props) {
  const todayWeekday = useMemo(() => getDhakaWeekday(), []);
  const [selectedDay, setSelectedDay] = useState<Weekday>(todayWeekday);
  const [shiftFilter, setShiftFilter] = useState<ShiftFilterValue>("ALL");

  const hasMultipleShifts = useMemo(() => {
    const shifts = new Set(routines.map((r) => r.shift).filter(Boolean));
    return shifts.size > 1;
  }, [routines]);

  const shiftFilteredRoutines = useMemo(() => {
    if (shiftFilter === "ALL") return routines;
    return routines.filter((r) => r.shift === shiftFilter);
  }, [routines, shiftFilter]);

  const countsByDay = useMemo(() => {
    const counts: Partial<Record<Weekday, number>> = {};
    for (const d of WEEKDAY_ORDER) {
      counts[d.key] = shiftFilteredRoutines.filter((r) => r.day === d.key).length;
    }
    return counts;
  }, [shiftFilteredRoutines]);

  const dayRoutines = useMemo(
    () =>
      shiftFilteredRoutines
        .filter((r) => r.day === selectedDay)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [shiftFilteredRoutines, selectedDay]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-0.5 flex-wrap gap-2">
        <p className="text-[12px] font-medium text-slate-500">
          {departmentName} · {designation}
        </p>
        <div className="flex items-center gap-2">
          {hasMultipleShifts && (
            <ShiftFilterToggle value={shiftFilter} onChange={setShiftFilter} />
          )}
          <StatusPill tone="indigo">{shiftFilteredRoutines.length} slots/wk</StatusPill>
        </div>
      </div>

      <DaySwitcher
        selectedDay={selectedDay}
        todayWeekday={todayWeekday}
        onSelectDay={setSelectedDay}
        countsByDay={countsByDay}
      />

      {dayRoutines.length === 0 ? (
        <EmptyMobileState
          icon={CalendarDays}
          title="No classes on this day"
          description="Select another day above to view your assigned classes."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          {dayRoutines.map((slot) => (
            <MobileCard key={slot.id} className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3730A3] tabular-nums">
                  <Clock className="h-3.5 w-3.5" />
                  {formatTimeDisplay(slot.startTime)} –{" "}
                  {formatTimeDisplay(slot.endTime)}
                </span>
                <div className="flex items-center gap-1.5">
                  {slot.shift && <ShiftBadge shift={slot.shift} />}
                  <StatusPill tone="neutral">
                    {slot.subjectAssignment?.semester?.name ?? "Class"}
                  </StatusPill>
                </div>
              </div>

              <div>
                <h3 className="text-[15px] font-semibold text-slate-900">
                  {slot.subjectAssignment?.subject?.name ?? "Subject"}
                </h3>
                <p className="text-[12px] text-slate-500 mt-0.5">
                  {slot.subjectAssignment?.subject?.code} ·{" "}
                  {slot.subjectAssignment?.department?.code}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  Room {slot.room?.roomCode ?? "TBA"}
                  {slot.room?.buildingName
                    ? ` (${slot.room.buildingName})`
                    : ""}
                </span>

                <Link
                  href={`/teacher/dashboard/attendance?classId=${slot.subjectAssignment?.id ?? ""}${slot.shift ? `&shift=${slot.shift}` : ""}`}
                  className="pressable text-[12px] font-semibold text-[#3730A3]"
                >
                  Attendance →
                </Link>
              </div>
            </MobileCard>
          ))}
        </div>
      )}
    </div>
  );
}
