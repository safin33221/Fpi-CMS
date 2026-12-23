"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Clock, MapPin, User } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { DaySwitcher } from "@/components/mobile/DaySwitcher";
import { ShiftBadge } from "@/components/shared/ShiftBadge";
import {
  formatTimeDisplay,
  getDhakaWeekday,
  WEEKDAY_ORDER,
} from "@/lib/time-schedule";
import { IClassRoutine, Weekday } from "@/types/routine";

interface Props {
  routines: IClassRoutine[];
  studentName: string;
  roll: string;
  registrationNo: string;
  departmentName: string;
  semesterName: string;
}

export default function StudentRoutineView({
  routines,
  departmentName,
  semesterName,
}: Props) {
  const todayWeekday = useMemo(() => getDhakaWeekday(), []);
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
        <p className="text-[12px] font-medium text-slate-500 truncate">
          {departmentName} · {semesterName}
        </p>
        <StatusPill tone="indigo">{routines.length} classes/wk</StatusPill>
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
          description="Select another day above to check your class schedule."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          {dayRoutines.map((slot) => (
            <MobileCard key={slot.id} className="p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3730A3] tabular-nums">
                  <Clock className="h-3.5 w-3.5" />
                  {formatTimeDisplay(slot.startTime)} –{" "}
                  {formatTimeDisplay(slot.endTime)}
                </span>
                <div className="flex items-center gap-1.5">
                  {slot.shift && <ShiftBadge shift={slot.shift} />}
                  <StatusPill tone="neutral">
                    {slot.subjectAssignment?.subject?.code ?? "SUB"}
                  </StatusPill>
                </div>
              </div>

              <h3 className="text-[15px] font-semibold text-slate-900">
                {slot.subjectAssignment?.subject?.name ?? "Subject"}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-medium text-slate-600 pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  {slot.teacher?.user?.name ?? "Faculty"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  Room {slot.room?.roomCode ?? "TBA"}
                </span>
              </div>
            </MobileCard>
          ))}
        </div>
      )}
    </div>
  );
}
