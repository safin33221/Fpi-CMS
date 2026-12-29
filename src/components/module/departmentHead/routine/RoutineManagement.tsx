"use client";

import { useMemo, useState } from "react";
import {
    CalendarDays,
    Plus,
    Printer,
    BookOpen,
    Users,
    Building2,
    CalendarCheck,
    Lock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import AddRoutineDialog from "./AddRoutineDialog";
import PrintableRoutineModal from "./PrintableRoutineModal";
import RoutineWeeklyGrid from "./RoutineWeeklyGrid";
import {
    ShiftFilterToggle,
    ShiftFilterValue,
} from "@/components/shared/ShiftBadge";

import { ISemester } from "@/types/semester";
import { ISubjectAssignment } from "@/types/assignment";
import { ITeacher } from "@/types/teacher";
import { IClassRoutine, IRoom } from "@/types/routine";
import { IAcademicSession } from "@/types/academicSession";

interface Props {
    semesters: ISemester[];
    assignments: ISubjectAssignment[];
    teachers: ITeacher[];
    rooms: IRoom[];
    routines: IClassRoutine[];
    departmentName: string;
    sessions?: IAcademicSession[];
    lockedShift?: "MORNING" | "DAY";
}

export default function RoutineManagement({
    semesters,
    assignments,
    teachers,
    rooms,
    routines,
    departmentName,
    sessions = [],
    lockedShift,
}: Props) {
    const [selectedSemesterId, setSelectedSemesterId] = useState<string>(
        semesters[0]?.id ?? ""
    );
    const [shiftFilter, setShiftFilter] = useState<ShiftFilterValue>(
        lockedShift ?? "ALL"
    );
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [printModalOpen, setPrintModalOpen] = useState(false);

    const selectedSemester = useMemo(
        () => semesters.find((s) => s.id === selectedSemesterId) ?? null,
        [semesters, selectedSemesterId]
    );

    const currentSessionName = useMemo(() => {
        const current = sessions.find((s) => s.isCurrent) ?? sessions[0];
        return current?.name;
    }, [sessions]);

    const shiftFilteredRoutines = useMemo(() => {
        if (shiftFilter === "ALL") return routines;
        return routines.filter((r) => r.shift === shiftFilter);
    }, [routines, shiftFilter]);

    // Quick Stats Calculation
    const stats = useMemo(() => {
        const semesterRoutines = shiftFilteredRoutines.filter(
            (r) => !selectedSemesterId || r.subjectAssignment.semesterId === selectedSemesterId
        );
        const uniqueRooms = new Set(semesterRoutines.map((r) => r.room.id)).size;
        const uniqueTeachers = new Set(semesterRoutines.map((r) => r.teacher.id)).size;
        const uniqueSubjects = new Set(
            semesterRoutines.map((r) => r.subjectAssignment.subject.id)
        ).size;

        return {
            totalClasses: semesterRoutines.length,
            uniqueRooms,
            uniqueTeachers,
            uniqueSubjects,
        };
    }, [shiftFilteredRoutines, selectedSemesterId]);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-primary font-semibold">
                            {departmentName || "Department"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">• Smart Campus ERP</span>
                    </div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground mt-1">
                        Class Routine Management
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Manage weekly class schedules, conflict-free timetables, and official printouts
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <Button
                        variant="outline"
                        onClick={() => setPrintModalOpen(true)}
                        className="gap-2 font-medium"
                    >
                        <Printer className="h-4 w-4" />
                        Print Official Routine
                    </Button>

                    <Button
                        onClick={() => setAddDialogOpen(true)}
                        className="gap-2 font-medium"
                    >
                        <Plus className="h-4 w-4" />
                        Add Class Schedule
                    </Button>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-xl border bg-card p-4 shadow-xs">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
                        <CalendarCheck className="h-4 w-4 text-primary" />
                        Total Scheduled Classes
                    </div>
                    <div className="text-2xl font-semibold tabular-nums mt-2 text-foreground">
                        {stats.totalClasses} <span className="text-xs font-normal text-muted-foreground">classes</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-4 shadow-xs">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
                        <Building2 className="h-4 w-4 text-blue-600" />
                        Classrooms &amp; Labs Used
                    </div>
                    <div className="text-2xl font-semibold tabular-nums mt-2 text-foreground">
                        {stats.uniqueRooms} <span className="text-xs font-normal text-muted-foreground">rooms</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-4 shadow-xs">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
                        <Users className="h-4 w-4 text-emerald-600" />
                        Assigned Teachers
                    </div>
                    <div className="text-2xl font-semibold tabular-nums mt-2 text-foreground">
                        {stats.uniqueTeachers} <span className="text-xs font-normal text-muted-foreground">teachers</span>
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-4 shadow-xs">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
                        <BookOpen className="h-4 w-4 text-violet-600" />
                        Scheduled Subjects
                    </div>
                    <div className="text-2xl font-semibold tabular-nums mt-2 text-foreground">
                        {stats.uniqueSubjects} <span className="text-xs font-normal text-muted-foreground">subjects</span>
                    </div>
                </div>
            </div>

            {/* Semester & Shift Filter Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-muted/40 p-2.5 rounded-xl border">
                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-2 mr-1">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Semester:
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {semesters.map((s) => {
                            const isSelected = selectedSemesterId === s.id;
                            const semesterCount = shiftFilteredRoutines.filter(
                                (r) => r.subjectAssignment.semesterId === s.id
                            ).length;

                            return (
                                <Button
                                    key={s.id}
                                    variant={isSelected ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => setSelectedSemesterId(s.id)}
                                    className="h-8 text-xs font-semibold gap-1.5"
                                >
                                    <span>{s.name}</span>
                                    {semesterCount > 0 && (
                                        <Badge
                                            variant={isSelected ? "secondary" : "outline"}
                                            className="h-4 px-1 text-[10px]"
                                        >
                                            {semesterCount}
                                        </Badge>
                                    )}
                                </Button>
                            );
                        })}
                    </div>
                </div>

                {lockedShift ? (
                    <Badge
                        variant="outline"
                        className="inline-flex items-center gap-1.5 border-amber-300/70 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200 px-3 py-1"
                    >
                        <Lock className="h-3 w-3" />
                        {lockedShift === "MORNING"
                            ? "1st Shift (Morning) Only"
                            : "2nd Shift (Day) Only"}
                    </Badge>
                ) : (
                    <ShiftFilterToggle value={shiftFilter} onChange={setShiftFilter} />
                )}
            </div>

            {/* Weekly Routine Grid */}
            <RoutineWeeklyGrid
                routines={shiftFilteredRoutines}
                selectedSemesterId={selectedSemesterId}
            />

            {/* Add Routine Slot Dialog */}
            <AddRoutineDialog
                open={addDialogOpen}
                onOpenChange={setAddDialogOpen}
                semesters={semesters}
                assignments={assignments}
                teachers={teachers}
                rooms={rooms}
                defaultSemesterId={selectedSemesterId}
                defaultShift={lockedShift ?? (shiftFilter === "DAY" ? "DAY" : "MORNING")}
                lockedShift={lockedShift}
                sessions={sessions}
            />

            {/* Official Print Modal */}
            <PrintableRoutineModal
                open={printModalOpen}
                onOpenChange={setPrintModalOpen}
                routines={shiftFilteredRoutines.filter(
                    (r) => !selectedSemesterId || r.subjectAssignment.semesterId === selectedSemesterId
                )}
                departmentName={departmentName}
                semester={selectedSemester}
                shiftLabel={
                    shiftFilter === "MORNING"
                        ? "1st Shift (Morning)"
                        : shiftFilter === "DAY"
                          ? "2nd Shift (Day)"
                          : "All Shifts (Morning & Day)"
                }
                sessionName={currentSessionName}
            />
        </div>
    );
}

