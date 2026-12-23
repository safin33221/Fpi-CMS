"use client";

import Link from "next/link";
import {
    Building2,
    Users,
    GraduationCap,
    BookOpen,
    FileSpreadsheet,
    CalendarDays,
    ClipboardCheck,
    AlertTriangle,
    ArrowUpRight,
    Clock,
    Sparkles,
    AlertCircle,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { DepartmentHeadOverviewData } from "@/types/department-head-dashboard";

interface Props {
    data: DepartmentHeadOverviewData | null;
}

const statusBadgeClass = (status: string): string => {
    switch (status) {
        case "ACTIVE":
            return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400";
        case "PENDING_ACTIVATION":
            return "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-400";
        default:
            return "bg-slate-500/10 text-slate-700 border-slate-500/20";
    }
};

export default function DepartmentHeadOverview({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Department Dashboard</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not retrieve department metrics. Ensure your account is assigned to a department and the backend server is running.
                    </p>
                    <RefreshButton />
                </CardContent>
            </Card>
        );
    }

    const {
        department,
        currentSession,
        kpis,
        semesterBreakdown,
        teacherWorkload,
        weeklyRoutineCoverage,
        recentStudents,
        recentRoutines,
    } = data;

    const maxSemStudents = Math.max(1, ...semesterBreakdown.map((s) => s.studentCount));
    const maxWeeklySlots = Math.max(1, ...weeklyRoutineCoverage.map((d) => d.slots));

    const kpiCards = [
        {
            title: "Department Students",
            value: kpis.totalStudents,
            subtext: `${kpis.activeStudents} active • ${kpis.pendingStudents} pending`,
            icon: GraduationCap,
            href: "/department-head/dashboard/students",
            accent: "text-blue-600 bg-blue-500/10 border-blue-500/20",
        },
        {
            title: "Faculty Members",
            value: kpis.totalTeachers,
            subtext: "Assigned department instructors",
            icon: Users,
            href: "/department-head/dashboard/teachers",
            accent: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
        },
        {
            title: "Department Subjects",
            value: kpis.totalSubjects,
            subtext: `${kpis.totalCurriculumAssignments} semester mappings`,
            icon: BookOpen,
            href: "/department-head/dashboard/subjects",
            accent: "text-violet-600 bg-violet-500/10 border-violet-500/20",
        },
        {
            title: "Weekly Routine Slots",
            value: kpis.totalRoutineSlots,
            subtext: `${kpis.unassignedSubjectsCount} subjects awaiting teacher`,
            icon: CalendarDays,
            href: "/department-head/dashboard/routine",
            accent: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
    ];

    const quickModules = [
        { title: "Teachers", desc: "Faculty directory & loads", href: "/department-head/dashboard/teachers", icon: Users },
        { title: "Students", desc: "Department student roster", href: "/department-head/dashboard/students", icon: GraduationCap },
        { title: "Subjects", desc: "Subject catalog & credits", href: "/department-head/dashboard/subjects", icon: BookOpen },
        { title: "Curriculum", desc: "Assign subjects & teachers", href: "/department-head/dashboard/curriculum", icon: FileSpreadsheet },
        { title: "Class Routine", desc: "Weekly timetable builder", href: "/department-head/dashboard/routine", icon: CalendarDays },
        { title: "Attendance", desc: "Session roll-call & sheets", href: "/department-head/dashboard/attendance", icon: ClipboardCheck },
    ];

    return (
        <div className="space-y-6">
            {/* Department Command Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <Sparkles className="h-3 w-3" />
                            Department Command Center
                        </Badge>
                        <Badge variant="secondary" className="font-mono">
                            {department.code}
                        </Badge>
                        {currentSession && (
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20">
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                        {department.name}
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Academic curriculum, faculty workload, student enrollment, and weekly class scheduling.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <RefreshButton />
                    <Link
                        href="/department-head/dashboard/curriculum"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <FileSpreadsheet className="h-4 w-4 mr-1.5" />
                        Curriculum
                    </Link>
                    <Link
                        href="/department-head/dashboard/routine"
                        className={buttonVariants({ size: "sm" })}
                    >
                        <CalendarDays className="h-4 w-4 mr-1.5" />
                        Class Routine
                    </Link>
                </div>
            </div>

            {/* Alert if unassigned subjects exist */}
            {kpis.unassignedSubjectsCount > 0 && (
                <Card className="border-amber-500/30 bg-amber-500/5">
                    <CardContent className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-sm">
                            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                            <span>
                                <strong>{kpis.unassignedSubjectsCount}</strong> curriculum subject
                                {kpis.unassignedSubjectsCount > 1 ? "s" : ""} currently{" "}
                                {kpis.unassignedSubjectsCount > 1 ? "have" : "has"} no teacher assigned.
                            </span>
                        </div>
                        <Link
                            href="/department-head/dashboard/curriculum"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Assign Teachers
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardContent>
                </Card>
            )}

            {/* 4-Card KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {kpiCards.map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                        <Link key={kpi.title} href={kpi.href} className="group block">
                            <Card className="h-full transition-all hover:shadow-md hover:border-primary/30">
                                <CardContent className="p-5 flex items-start justify-between gap-4">
                                    <div className="space-y-1.5">
                                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {kpi.title}
                                        </p>
                                        <p className="text-3xl font-bold tracking-tight">
                                            {kpi.value.toLocaleString()}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {kpi.subtext}
                                        </p>
                                    </div>
                                    <div className={`h-11 w-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${kpi.accent}`}>
                                        <Icon className="h-5 w-5" />
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    );
                })}
            </div>

            {/* Middle Grid: Semester Breakdown + Quick Modules & Weekly Coverage */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Building2 className="h-4 w-4 text-primary" />
                                Semester-Wise Enrollment & Curriculum
                            </CardTitle>
                            <CardDescription>
                                Student distribution and assigned subjects across all semesters
                            </CardDescription>
                        </div>
                        <Link
                            href="/department-head/dashboard/students"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Students
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {semesterBreakdown.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No semesters configured yet.
                            </p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {semesterBreakdown.map((sem) => {
                                    const pct = Math.round(
                                        (sem.studentCount / maxSemStudents) * 100
                                    );
                                    return (
                                        <div
                                            key={sem.id}
                                            className="p-3 rounded-lg border bg-card/50 space-y-2"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-sm">
                                                    {sem.name}
                                                </span>
                                                <Badge variant="secondary" className="text-[11px]">
                                                    {sem.subjectCount} subjects
                                                </Badge>
                                            </div>
                                            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full transition-all"
                                                    style={{
                                                        width: `${Math.max(pct, sem.studentCount > 0 ? 5 : 0)}%`,
                                                    }}
                                                />
                                            </div>
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>
                                                    <strong className="text-foreground">
                                                        {sem.studentCount}
                                                    </strong>{" "}
                                                    enrolled
                                                </span>
                                                <span>{sem.activeStudentCount} active</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Right Column: Quick Modules + Weekly Routine Coverage */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Department Modules</CardTitle>
                            <CardDescription>Quick access to daily operations</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-2">
                            {quickModules.map((mod) => {
                                const Icon = mod.icon;
                                return (
                                    <Link
                                        key={mod.href}
                                        href={mod.href}
                                        className="p-2.5 rounded-lg border hover:border-primary/40 hover:bg-primary/5 transition-colors flex flex-col gap-1"
                                    >
                                        <Icon className="h-4 w-4 text-primary" />
                                        <span className="text-xs font-semibold leading-tight">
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

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Clock className="h-4 w-4 text-primary" />
                                Weekly Class Coverage
                            </CardTitle>
                            <CardDescription>Scheduled slots by weekday</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2.5">
                            {weeklyRoutineCoverage.map((item) => {
                                const pct = Math.round((item.slots / maxWeeklySlots) * 100);
                                return (
                                    <div key={item.day} className="space-y-1">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-medium">
                                                {item.day.slice(0, 3)}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {item.slots} classes
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                                            <div
                                                className="h-full bg-primary/85 rounded-full"
                                                style={{
                                                    width: `${Math.max(pct, item.slots > 0 ? 6 : 0)}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Faculty Workload & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base">Faculty Workload Monitor</CardTitle>
                            <CardDescription>
                                Teaching assignments and weekly routine slots per instructor
                            </CardDescription>
                        </div>
                        <Link
                            href="/department-head/dashboard/teachers"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            All Teachers
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {teacherWorkload.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No teachers assigned to this department yet.
                            </p>
                        ) : (
                            <div className="divide-y">
                                {teacherWorkload.slice(0, 6).map((t) => (
                                    <div
                                        key={t.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium truncate">
                                                {t.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {t.designation} • ID: {t.teacherId}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0 text-xs">
                                            <Badge variant="secondary">
                                                {t.assignedSubjectsCount} subjects
                                            </Badge>
                                            <Badge variant="outline">
                                                {t.weeklyRoutineSlots} slots/wk
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base">Recent Scheduled Classes & Students</CardTitle>
                            <CardDescription>
                                Latest routine entries and newly enrolled students
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {recentRoutines.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Latest Routine Slots
                                </p>
                                <div className="divide-y rounded-lg border px-3">
                                    {recentRoutines.slice(0, 3).map((r) => (
                                        <div
                                            key={r.id}
                                            className="py-2.5 flex items-center justify-between gap-2 text-xs"
                                        >
                                            <div className="min-w-0">
                                                <p className="font-medium truncate">
                                                    {r.subjectCode} — {r.subjectName}
                                                </p>
                                                <p className="text-muted-foreground truncate">
                                                    {r.teacherName} • Room {r.roomCode}
                                                </p>
                                            </div>
                                            <Badge variant="outline" className="shrink-0">
                                                {r.day.slice(0, 3)} {r.startTime}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Recent Students
                            </p>
                            {recentStudents.length === 0 ? (
                                <p className="text-sm text-muted-foreground py-4 text-center">
                                    No students enrolled in this department yet.
                                </p>
                            ) : (
                                <div className="divide-y rounded-lg border px-3">
                                    {recentStudents.slice(0, 4).map((s) => (
                                        <div
                                            key={s.id}
                                            className="py-2.5 flex items-center justify-between gap-2 text-xs"
                                        >
                                            <div className="min-w-0">
                                                <p className="font-medium truncate">{s.name}</p>
                                                <p className="text-muted-foreground">
                                                    Roll: {s.roll ?? "N/A"} • {s.semesterName}
                                                </p>
                                            </div>
                                            <Badge
                                                variant="outline"
                                                className={`text-[10px] ${statusBadgeClass(s.status)}`}
                                            >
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
