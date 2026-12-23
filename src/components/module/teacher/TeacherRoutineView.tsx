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
import { formatTimeDisplay, WEEKDAY_ORDER } from "@/lib/time-schedule";
import { IClassRoutine, Weekday } from "@/types/routine";

interface Props {
  routines: IClassRoutine[];
  teacherName: string;
  designation: string;
  departmentName: string;
}

function getTodayWeekday(): Weekday {
  const map: Weekday[] = [
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ];
  return map[new Date().getDay()];
}

export default function TeacherRoutineView({
  routines,
  designation,
  departmentName,
}: Props) {
  const todayWeekday = useMemo(() => getTodayWeekday(), []);
  const [selectedDay, setSelectedDay] = useState<Weekday>(todayWeekday);

  const countsByDay = useMemo(() => {
    const counts: Partial<Record<Weekday, number>> = {};
    for (const d of WEEKDAY_ORDER) {
      counts[d.key] = routines.filter((r) => r.day === d.key).length;
    }
    return counts;
  }, [routines]);

  const dayRoutines = useMemo(
    () =>
      routines
        .filter((r) => r.day === selectedDay)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [routines, selectedDay]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-0.5">
        <p className="text-[12px] font-medium text-slate-500">
          {departmentName} · {designation}
        </p>
        <StatusPill tone="indigo">{routines.length} slots/wk</StatusPill>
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
                <StatusPill tone="neutral">
                  {slot.subjectAssignment?.semester?.name ?? "Class"}
                </StatusPill>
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
                  href={`/teacher/dashboard/attendance?classId=${slot.subjectAssignment?.id ?? ""}`}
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
