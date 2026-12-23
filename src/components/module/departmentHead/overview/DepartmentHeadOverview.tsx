"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import {
    Users,
    GraduationCap,
    BookOpen,
    FileSpreadsheet,
    CalendarDays,
    ClipboardCheck,
    AlertTriangle,
    ArrowUpRight,
    AlertCircle,
    Lock,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { KpiCard } from "@/components/shared/KpiCard";
import { ChartCard, CleanBarChart } from "@/components/shared/ChartCard";
import EmptyState from "@/components/shared/EmptyState";
import { DepartmentHeadOverviewData } from "@/types/department-head-dashboard";

interface Props {
    data: DepartmentHeadOverviewData | null;
}

const statusBadgeVariant = (status: string): "success" | "warning" | "neutral" => {
    switch (status) {
        case "ACTIVE":
            return "success";
        case "PENDING_ACTIVATION":
            return "warning";
        default:
            return "neutral";
    }
};

export default function DepartmentHeadOverview({ data }: Props) {
    const router = useRouter();
    const [isSwitching, startTransition] = useTransition();

    if (!data) {
        return (
            <Card className="border-destructive/30">
                <CardContent className="py-10">
                    <EmptyState
                        icon={AlertTriangle}
                        title="Unable to load department dashboard"
                        description="Ensure your account is assigned to a department and the backend server is running."
                    />
                    <div className="flex justify-center mt-2">
                        <RefreshButton />
                    </div>
                </CardContent>
            </Card>
        );
    }

    const {
        scope,
        department,
        currentSession,
        kpis,
        semesterBreakdown,
        teacherWorkload,
        weeklyRoutineCoverage,
        recentStudents,
        recentRoutines,
    } = data;

    const isChiefInstructor = scope?.role === "CHIEF_INSTRUCTOR";
    const activeShift = scope?.activeShift ?? "ALL";

    const handleShiftChange = (nextShift: "ALL" | "MORNING" | "DAY") => {
        startTransition(() => {
            if (nextShift === "ALL") {
                router.push("/department-head/dashboard");
            } else {
                router.push(`/department-head/dashboard?shift=${nextShift}`);
            }
        });
    };

    const lockedShiftLabel =
        scope?.isMorningCi && scope?.isDayCi
            ? "Morning & Day Shift CI"
            : scope?.allowedShifts?.includes("MORNING")
              ? "Morning Shift CI"
              : "Day Shift CI";

    const quickModules = [
        { title: "Teachers", desc: "Faculty & loads", href: "/department-head/dashboard/teachers", icon: Users },
        { title: "Students", desc: "Student roster", href: "/department-head/dashboard/students", icon: GraduationCap },
        { title: "Subjects", desc: "Catalog & credits", href: "/department-head/dashboard/subjects", icon: BookOpen },
        { title: "Curriculum", desc: "Assign subjects", href: "/department-head/dashboard/curriculum", icon: FileSpreadsheet },
        { title: "Class Routine", desc: "Weekly timetable", href: "/department-head/dashboard/routine", icon: CalendarDays },
        { title: "Attendance", desc: "Roll-call sheets", href: "/department-head/dashboard/attendance", icon: ClipboardCheck },
    ];

    const semesterChartData = semesterBreakdown.map((sem) => ({
        label: sem.name,
        value: sem.studentCount,
        secondaryLabel: `${sem.activeStudentCount} active · ${sem.subjectCount} subjects`,
    }));

    const weeklyChartData = weeklyRoutineCoverage.map((item) => ({
        label: item.day.slice(0, 3),
        value: item.slots,
        secondaryLabel: item.slots === 1 ? "class" : "classes",
    }));

    return (
        <div className="space-y-6">
            {/* Clean Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                            {department.name}
                        </h1>
                        <Badge variant="neutral" className="font-mono">
                            {department.code}
                        </Badge>
                        {currentSession && (
                            <Badge variant="success">
                                Session: {currentSession.name}
                            </Badge>
                        )}
                        {isChiefInstructor ? (
                            <Badge
                                variant="neutral"
                                className="inline-flex items-center gap-1.5 border-amber-300/70 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200"
                            >
                                <Lock className="h-3 w-3" />
                                {lockedShiftLabel}
                            </Badge>
                        ) : (
                            <div
                                role="group"
                                aria-label="Shift filter"
                                className="inline-flex items-center rounded-lg border bg-muted/60 p-0.5 text-xs"
                            >
                                {(
                                    [
                                        { value: "ALL", label: "All Shifts" },
                                        { value: "MORNING", label: "Morning" },
                                        { value: "DAY", label: "Day" },
                                    ] as const
                                ).map((opt) => {
                                    const active = activeShift === opt.value;
                                    return (
                                        <button
                                            key={opt.value}
                                            type="button"
                                            disabled={isSwitching}
                                            onClick={() => handleShiftChange(opt.value)}
                                            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                                                active
                                                    ? "bg-background text-foreground shadow-xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                    <p className="text-[13px] md:text-sm text-muted-foreground mt-1">
                        Academic curriculum, faculty workload, student enrollment, and weekly class scheduling.
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <RefreshButton />
                    <Link
                        href="/department-head/dashboard/curriculum"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <FileSpreadsheet className="h-3.5 w-3.5" />
                        Curriculum
                    </Link>
                    <Link
                        href="/department-head/dashboard/routine"
                        className={buttonVariants({ size: "sm" })}
                    >
                        <CalendarDays className="h-3.5 w-3.5" />
                        Class Routine
                    </Link>
                </div>
            </div>

            {/* Alert if unassigned subjects exist */}
            {kpis.unassignedSubjectsCount > 0 && (
                <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[13px] text-[#B45309]">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>
                            <strong className="font-semibold tabular-nums">
                                {kpis.unassignedSubjectsCount}
                            </strong>{" "}
                            curriculum subject{kpis.unassignedSubjectsCount > 1 ? "s" : ""} currently{" "}
                            {kpis.unassignedSubjectsCount > 1 ? "have" : "has"} no teacher assigned.
                        </span>
                    </div>
                    <Link
                        href="/department-head/dashboard/curriculum"
                        className={buttonVariants({ variant: "outline", size: "xs" })}
                    >
                        Assign Teachers
                        <ArrowUpRight className="h-3 w-3" />
                    </Link>
                </div>
            )}

            {/* 4-Column KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    label="Department Students"
                    value={kpis.totalStudents}
                    subtext={`${kpis.activeStudents} active · ${kpis.pendingStudents} pending`}
                    trend={{ value: `${kpis.activeStudents} active`, direction: "up" }}
                    href="/department-head/dashboard/students"
                />
                <KpiCard
                    label="Faculty Members"
                    value={kpis.totalTeachers}
                    subtext="Assigned department instructors"
                    href="/department-head/dashboard/teachers"
                />
                <KpiCard
                    label="Department Subjects"
                    value={kpis.totalSubjects}
                    subtext={`${kpis.totalCurriculumAssignments} semester mappings`}
                    href="/department-head/dashboard/subjects"
                />
                <KpiCard
                    label="Weekly Routine Slots"
                    value={kpis.totalRoutineSlots}
                    subtext={`${kpis.unassignedSubjectsCount} subjects awaiting teacher`}
                    trend={
                        kpis.unassignedSubjectsCount > 0
                            ? { value: `${kpis.unassignedSubjectsCount} unassigned`, direction: "neutral" }
                            : { value: "All assigned", direction: "up" }
                    }
                    href="/department-head/dashboard/routine"
                />
            </div>

            {/* Middle Grid: Semester Enrollment + Quick Modules & Weekly Coverage */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <ChartCard
                    title="Semester-Wise Enrollment"
                    description="Student distribution and assigned subjects across all semesters"
                    className="lg:col-span-2"
                    action={
                        <Link
                            href="/department-head/dashboard/students"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Students
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    }
                >
                    <CleanBarChart data={semesterChartData} />
                </ChartCard>

                <div className="space-y-5">
                    <Card className="gap-3 py-5">
                        <CardHeader className="px-5">
                            <CardTitle>Department Modules</CardTitle>
                            <CardDescription className="text-xs">
                                Quick access to daily operations
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-5 grid grid-cols-2 gap-2">
                            {quickModules.map((mod) => {
                                const Icon = mod.icon;
                                return (
                                    <Link
                                        key={mod.href}
                                        href={mod.href}
                                        className="rounded-lg border border-border p-2.5 transition-colors hover:border-slate-300 hover:bg-slate-50/70 flex flex-col gap-1"
                                    >
                                        <Icon className="h-4 w-4 text-primary" />
                                        <span className="text-xs font-medium text-foreground leading-tight">
                                            {mod.title}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground line-clamp-1">
                                            {mod.desc}
                                        </span>
                                    </Link>
                                );
                            })}
                        </CardContent>
                    </Card>

                    <ChartCard
                        title="Weekly Class Coverage"
                        description="Scheduled slots by weekday"
                    >
                        <CleanBarChart data={weeklyChartData} />
                    </ChartCard>
                </div>
            </div>

            {/* Faculty Workload & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Faculty Workload Monitor</CardTitle>
                            <CardDescription className="text-xs">
                                Teaching assignments and weekly routine slots per instructor
                            </CardDescription>
                        </div>
                        <Link
                            href="/department-head/dashboard/teachers"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            All Teachers
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {teacherWorkload.length === 0 ? (
                            <EmptyState
                                title="No teachers assigned"
                                description="Instructors assigned to this department will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {teacherWorkload.slice(0, 6).map((t) => (
                                    <div
                                        key={t.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-[13px] font-medium text-foreground truncate">
                                                {t.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate tabular-nums mt-0.5">
                                                {t.designation} · ID: {t.teacherId}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <Badge variant="neutral" className="tabular-nums">
                                                {t.assignedSubjectsCount} subjects
                                            </Badge>
                                            <Badge variant="info" className="tabular-nums">
                                                {t.weeklyRoutineSlots} slots/wk
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="gap-3 py-5">
                    <CardHeader className="px-5">
                        <CardTitle>Recent Scheduled Classes & Students</CardTitle>
                        <CardDescription className="text-xs">
                            Latest routine entries and newly enrolled students
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-5 space-y-4">
                        {recentRoutines.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                    Latest Routine Slots
                                </p>
                                <div className="divide-y divide-border rounded-lg border border-border px-3">
                                    {recentRoutines.slice(0, 3).map((r) => (
                                        <div
                                            key={r.id}
                                            className="py-2.5 flex items-center justify-between gap-2 text-xs"
                                        >
                                            <div className="min-w-0">
                                                <p className="font-medium text-foreground truncate">
                                                    {r.subjectCode} — {r.subjectName}
                                                </p>
                                                <p className="text-muted-foreground truncate">
                                                    {r.teacherName} · Room {r.roomCode}
                                                </p>
                                            </div>
                                            <Badge variant="neutral" className="shrink-0 tabular-nums">
                                                {r.day.slice(0, 3)} {r.startTime}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                Recent Students
                            </p>
                            {recentStudents.length === 0 ? (
                                <p className="text-xs text-muted-foreground py-4 text-center">
                                    No students enrolled in this department yet.
                                </p>
                            ) : (
                                <div className="divide-y divide-border rounded-lg border border-border px-3">
                                    {recentStudents.slice(0, 4).map((s) => (
                                        <div
                                            key={s.id}
                                            className="py-2.5 flex items-center justify-between gap-2 text-xs"
                                        >
                                            <div className="min-w-0">
                                                <p className="font-medium text-foreground truncate">{s.name}</p>
                                                <p className="text-muted-foreground tabular-nums">
                                                    Roll: {s.roll ?? "N/A"} · {s.semesterName}
                                                </p>
                                            </div>
                                            <Badge variant={statusBadgeVariant(s.status)}>
                                                {s.status.replace(/_/g, " ")}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
