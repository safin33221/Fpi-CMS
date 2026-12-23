"use client";

import Link from "next/link";
import {
    AlertTriangle,
    ArrowUpRight,
    CalendarDays,
    ClipboardCheck,
    Clock,
    MapPin,
    PenSquare,
    Presentation,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { KpiCard } from "@/components/shared/KpiCard";
import { ChartCard, CleanBarChart } from "@/components/shared/ChartCard";
import EmptyState from "@/components/shared/EmptyState";
import { TeacherOverviewData } from "@/types/teacher-dashboard";
import { Weekday } from "@/types/routine";

interface Props {
    data: TeacherOverviewData | null;
}

const DAY_LABELS: Record<Weekday, string> = {
    SATURDAY: "Sat",
    SUNDAY: "Sun",
    MONDAY: "Mon",
    TUESDAY: "Tue",
    WEDNESDAY: "Wed",
    THURSDAY: "Thu",
    FRIDAY: "Fri",
};

export default function TeacherOverview({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30">
                <CardContent className="py-10">
                    <EmptyState
                        icon={AlertTriangle}
                        title="Unable to load teacher dashboard"
                        description="Ensure your teacher profile is configured and the backend server is running."
                    />
                    <div className="flex justify-center mt-2">
                        <RefreshButton />
                    </div>
                </CardContent>
            </Card>
        );
    }

    const {
        teacher,
        currentSession,
        todayWeekday,
        kpis,
        todaysClasses,
        assignedClasses,
        weeklyCoverage,
        recentAttendance,
    } = data;

    const quickModules = [
        { title: "My Classes", desc: "Subjects & student rosters", href: "/teacher/dashboard/classes", icon: Presentation },
        { title: "Class Routine", desc: "Weekly schedule & rooms", href: "/teacher/dashboard/routine", icon: CalendarDays },
        { title: "Attendance", desc: "Daily roll-call & history", href: "/teacher/dashboard/attendance", icon: ClipboardCheck },
        { title: "Marks Entry", desc: "Theory, practical & exam marks", href: "/teacher/dashboard/marks", icon: PenSquare },
    ];

    const weeklyChartData = weeklyCoverage.map((item) => ({
        label: `${DAY_LABELS[item.day]}${item.day === todayWeekday ? " (Today)" : ""}`,
        value: item.slots,
        secondaryLabel: item.slots === 1 ? "class" : "classes",
    }));

    return (
        <div className="space-y-6">
            {/* Faculty Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                            {teacher.name}
                        </h1>
                        <Badge variant="neutral">
                            {teacher.department.code}
                        </Badge>
                        <Badge variant="neutral" className="font-mono tabular-nums">
                            ID: {teacher.teacherId}
                        </Badge>
                        {currentSession && (
                            <Badge variant="success">
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <p className="text-[13px] md:text-sm text-muted-foreground mt-1">
                        {teacher.designation}
                        {teacher.qualification ? ` · ${teacher.qualification}` : ""} · {teacher.department.name}
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <RefreshButton />
                    <Link
                        href="/teacher/dashboard/attendance"
                        className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        Take Attendance
                    </Link>
                </div>
            </div>

            {/* 4-Column KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    label="Assigned Subjects"
                    value={kpis.assignedSubjects}
                    subtext={`${kpis.marksEntriesCount} marks entries recorded`}
                    href="/teacher/dashboard/classes"
                />
                <KpiCard
                    label="Total Students"
                    value={kpis.totalStudents}
                    subtext="Across your assigned cohorts"
                    href="/teacher/dashboard/classes"
                />
                <KpiCard
                    label="Weekly Classes"
                    value={kpis.weeklyClasses}
                    subtext={`${kpis.attendanceRecordsCount} attendance records saved`}
                    href="/teacher/dashboard/routine"
                />
                <KpiCard
                    label="Today's Classes"
                    value={kpis.todaysClasses}
                    subtext={`Schedule for ${DAY_LABELS[todayWeekday] ?? todayWeekday}`}
                    href="/teacher/dashboard/routine"
                />
            </div>

            {/* Quick Modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {quickModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                        <Link
                            key={mod.href}
                            href={mod.href}
                            className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-3 transition-colors hover:border-slate-300 hover:bg-slate-50/70"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary shrink-0">
                                    <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-medium text-[13px] text-foreground truncate">{mod.title}</p>
                                    <p className="text-xs text-muted-foreground truncate">{mod.desc}</p>
                                </div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
                        </Link>
                    );
                })}
            </div>

            {/* Today's Schedule + Weekly Load */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Card className="lg:col-span-2 gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Today&apos;s Classes</CardTitle>
                            <CardDescription className="text-xs">
                                Scheduled sessions for {todayWeekday.charAt(0) + todayWeekday.slice(1).toLowerCase()}
                            </CardDescription>
                        </div>
                        <Link
                            href="/teacher/dashboard/routine"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Full Routine
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {todaysClasses.length === 0 ? (
                            <EmptyState
                                icon={CalendarDays}
                                title="No classes scheduled today"
                                description="Check your weekly routine or review your assigned subjects."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {todaysClasses.map((cls) => (
                                    <div
                                        key={cls.id}
                                        className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                    >
                                        <div className="space-y-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge variant="neutral" className="font-mono">
                                                    {cls.subjectCode}
                                                </Badge>
                                                <span className="font-medium text-[13px] text-foreground">
                                                    {cls.subjectName}
                                                </span>
                                                <Badge variant="info">
                                                    {cls.semesterName}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground tabular-nums">
                                                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                                                    <Clock className="h-3.5 w-3.5 text-primary" />
                                                    {cls.startTime} - {cls.endTime}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <MapPin className="h-3.5 w-3.5" />
                                                    Room {cls.roomCode}
                                                    {cls.buildingName ? ` (${cls.buildingName})` : ""}
                                                </span>
                                                <span>{cls.departmentName}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <Link
                                                href={`/teacher/dashboard/attendance?classId=${cls.subjectAssignmentId}`}
                                                className={buttonVariants({ variant: "outline", size: "xs" })}
                                            >
                                                Attendance
                                            </Link>
                                            <Link
                                                href={`/teacher/dashboard/marks?classId=${cls.subjectAssignmentId}`}
                                                className={buttonVariants({ variant: "secondary", size: "xs" })}
                                            >
                                                Marks
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <ChartCard
                    title="Weekly Load"
                    description="Classes per day across the week"
                >
                    <CleanBarChart data={weeklyChartData} />
                </ChartCard>
            </div>

            {/* Bottom Grid: Assigned Classes + Recent Attendance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Assigned Classes</CardTitle>
                            <CardDescription className="text-xs">
                                Subjects & student cohorts you teach
                            </CardDescription>
                        </div>
                        <Link
                            href="/teacher/dashboard/classes"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            View all
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {assignedClasses.length === 0 ? (
                            <EmptyState
                                title="No assigned classes"
                                description="Subjects assigned to you will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {assignedClasses.slice(0, 5).map((cls) => (
                                    <div
                                        key={cls.subjectAssignmentId}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="neutral" className="font-mono shrink-0">
                                                    {cls.subjectCode}
                                                </Badge>
                                                <p className="font-medium text-[13px] text-foreground truncate">
                                                    {cls.subjectName}
                                                </p>
                                            </div>
                                            <p className="text-xs text-muted-foreground tabular-nums mt-1">
                                                {cls.departmentCode} · {cls.semesterName} · {cls.weeklySlotsCount} weekly slots
                                            </p>
                                        </div>
                                        <Badge variant="info" className="shrink-0 tabular-nums">
                                            {cls.studentCount} students
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Recent Attendance Sessions</CardTitle>
                            <CardDescription className="text-xs">
                                Latest roll-calls recorded by you
                            </CardDescription>
                        </div>
                        <Link
                            href="/teacher/dashboard/attendance"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Open Attendance
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentAttendance.length === 0 ? (
                            <EmptyState
                                title="No attendance sessions yet"
                                description="Record your first class attendance to see history here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {recentAttendance.map((att) => (
                                    <div
                                        key={`${att.subjectAssignmentId}-${att.date}`}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="neutral" className="font-mono">
                                                    {att.subjectCode}
                                                </Badge>
                                                <p className="font-medium text-[13px] text-foreground truncate">
                                                    {att.subjectName}
                                                </p>
                                            </div>
                                            <p className="text-xs text-muted-foreground tabular-nums mt-1">
                                                {att.date} · {att.semesterName}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
                                            <Badge variant="success">P: {att.present}</Badge>
                                            <Badge variant="danger">A: {att.absent}</Badge>
                                            {att.late > 0 && (
                                                <Badge variant="warning">L: {att.late}</Badge>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
