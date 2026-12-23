"use client";

import Link from "next/link";
import {
    AlertTriangle,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    ClipboardCheck,
    Clock,
    GraduationCap,
    MapPin,
    PenSquare,
    Presentation,
    Sparkles,
    Users,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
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
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Teacher Dashboard</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not retrieve your teaching overview. Ensure your teacher profile is configured and the backend server is running.
                    </p>
                    <RefreshButton />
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

    const maxWeeklySlots = Math.max(1, ...weeklyCoverage.map((d) => d.slots));

    const kpiCards = [
        {
            title: "Assigned Subjects",
            value: kpis.assignedSubjects,
            subtext: `${kpis.marksEntriesCount} marks entries recorded`,
            icon: BookOpen,
            href: "/teacher/dashboard/classes",
            accent: "text-blue-600 bg-blue-500/10 border-blue-500/20",
        },
        {
            title: "Total Students",
            value: kpis.totalStudents,
            subtext: "Across your assigned cohorts",
            icon: GraduationCap,
            href: "/teacher/dashboard/classes",
            accent: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
        },
        {
            title: "Weekly Classes",
            value: kpis.weeklyClasses,
            subtext: `${kpis.attendanceRecordsCount} attendance records saved`,
            icon: CalendarDays,
            href: "/teacher/dashboard/routine",
            accent: "text-violet-600 bg-violet-500/10 border-violet-500/20",
        },
        {
            title: "Today's Classes",
            value: kpis.todaysClasses,
            subtext: `Schedule for ${DAY_LABELS[todayWeekday] ?? todayWeekday}`,
            icon: Clock,
            href: "/teacher/dashboard/routine",
            accent: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
    ];

    const quickModules = [
        {
            title: "My Classes",
            desc: "Subjects & student rosters",
            href: "/teacher/dashboard/classes",
            icon: Presentation,
        },
        {
            title: "Class Routine",
            desc: "Weekly schedule & rooms",
            href: "/teacher/dashboard/routine",
            icon: CalendarDays,
        },
        {
            title: "Attendance",
            desc: "Daily roll-call & history",
            href: "/teacher/dashboard/attendance",
            icon: ClipboardCheck,
        },
        {
            title: "Marks Entry",
            desc: "Theory, practical & exam marks",
            href: "/teacher/dashboard/marks",
            icon: PenSquare,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Faculty Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <Users className="h-3.5 w-3.5" />
                            {teacher.department.name} ({teacher.department.code})
                        </Badge>
                        <Badge variant="secondary" className="text-xs font-mono">
                            ID: {teacher.teacherId}
                        </Badge>
                        {currentSession && (
                            <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400">
                                <Sparkles className="h-3 w-3 mr-1" />
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        {teacher.name}
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        {teacher.designation}
                        {teacher.qualification ? ` • ${teacher.qualification}` : ""} — Teaching Workspace & Classroom Command Center
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        href="/teacher/dashboard/attendance"
                        className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                        <ClipboardCheck className="h-4 w-4 mr-1.5" />
                        Take Attendance
                    </Link>
                    <RefreshButton />
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpiCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <Link key={card.title} href={card.href} className="group block">
                            <Card className="h-full transition-all hover:shadow-md hover:border-primary/40">
                                <CardContent className="p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                                {card.title}
                                            </p>
                                            <p className="text-3xl font-bold mt-2 tracking-tight">
                                                {card.value}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1.5">
                                                {card.subtext}
                                            </p>
                                        </div>
                                        <div className={`p-2.5 rounded-xl border ${card.accent}`}>
                                            <Icon className="h-5 w-5" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    );
                })}
            </div>

            {/* Quick Modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {quickModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                        <Link key={mod.href} href={mod.href}>
                            <Card className="h-full hover:border-primary/40 hover:bg-accent/30 transition-colors">
                                <CardContent className="p-4 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-semibold text-sm truncate">{mod.title}</p>
                                            <p className="text-xs text-muted-foreground truncate">{mod.desc}</p>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
                                </CardContent>
                            </Card>
                        </Link>
                    );
                })}
            </div>

            {/* Main Grid: Today's Schedule + Weekly Coverage */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-lg">Today&apos;s Classes</CardTitle>
                            <CardDescription>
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
                    <CardContent>
                        {todaysClasses.length === 0 ? (
                            <div className="rounded-xl border border-dashed p-8 text-center">
                                <CalendarDays className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                <p className="font-medium text-sm">No classes scheduled for today</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Check your weekly routine or review your assigned subjects.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {todaysClasses.map((cls) => (
                                    <div
                                        key={cls.id}
                                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-4 hover:bg-accent/30 transition-colors"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge variant="outline" className="font-mono text-xs">
                                                    {cls.subjectCode}
                                                </Badge>
                                                <span className="font-semibold text-sm">
                                                    {cls.subjectName}
                                                </span>
                                                <Badge variant="secondary" className="text-xs">
                                                    {cls.semesterName}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                                                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                                                    <Clock className="h-3.5 w-3.5 text-primary" />
                                                    {cls.startTime} - {cls.endTime}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                                                    Room {cls.roomCode}
                                                    {cls.buildingName ? ` (${cls.buildingName})` : ""}
                                                </span>
                                                <span>{cls.departmentName}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <Link
                                                href={`/teacher/dashboard/attendance?classId=${cls.subjectAssignmentId}`}
                                                className={buttonVariants({ variant: "outline", size: "sm" })}
                                            >
                                                Attendance
                                            </Link>
                                            <Link
                                                href={`/teacher/dashboard/marks?classId=${cls.subjectAssignmentId}`}
                                                className={buttonVariants({ variant: "secondary", size: "sm" })}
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

                {/* Weekly Routine Coverage */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Weekly Load</CardTitle>
                        <CardDescription>Classes per day across the week</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {weeklyCoverage.map((item) => {
                            const widthPct = Math.round((item.slots / maxWeeklySlots) * 100);
                            const isToday = item.day === todayWeekday;
                            return (
                                <div key={item.day} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className={isToday ? "font-bold text-primary" : "font-medium"}>
                                            {DAY_LABELS[item.day]} {isToday ? "(Today)" : ""}
                                        </span>
                                        <span className="text-muted-foreground">
                                            {item.slots} {item.slots === 1 ? "class" : "classes"}
                                        </span>
                                    </div>
                                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all ${
                                                isToday ? "bg-primary" : "bg-primary/60"
                                            }`}
                                            style={{ width: `${item.slots > 0 ? Math.max(10, widthPct) : 0}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Grid: Assigned Classes + Recent Attendance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-lg">Assigned Classes</CardTitle>
                            <CardDescription>Subjects & student cohorts you teach</CardDescription>
                        </div>
                        <Link
                            href="/teacher/dashboard/classes"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            View All
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {assignedClasses.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No classes have been assigned to you yet.
                            </p>
                        ) : (
                            <div className="space-y-2.5">
                                {assignedClasses.slice(0, 5).map((cls) => (
                                    <div
                                        key={cls.subjectAssignmentId}
                                        className="flex items-center justify-between gap-3 rounded-lg border p-3"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline" className="font-mono text-xs shrink-0">
                                                    {cls.subjectCode}
                                                </Badge>
                                                <p className="font-medium text-sm truncate">
                                                    {cls.subjectName}
                                                </p>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {cls.departmentCode} • {cls.semesterName} • {cls.weeklySlotsCount} weekly slots
                                            </p>
                                        </div>
                                        <Badge variant="secondary" className="shrink-0">
                                            {cls.studentCount} students
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-lg">Recent Attendance Sessions</CardTitle>
                            <CardDescription>Latest roll-calls recorded by you</CardDescription>
                        </div>
                        <Link
                            href="/teacher/dashboard/attendance"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            Open Attendance
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentAttendance.length === 0 ? (
                            <div className="py-6 text-center">
                                <p className="text-sm text-muted-foreground">
                                    No attendance sessions recorded yet.
                                </p>
                                <Link
                                    href="/teacher/dashboard/attendance"
                                    className={buttonVariants({ variant: "outline", size: "sm", className: "mt-3" })}
                                >
                                    Record First Attendance
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-2.5">
                                {recentAttendance.map((att) => (
                                    <div
                                        key={`${att.subjectAssignmentId}-${att.date}`}
                                        className="flex items-center justify-between gap-3 rounded-lg border p-3"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline" className="font-mono text-xs">
                                                    {att.subjectCode}
                                                </Badge>
                                                <p className="font-medium text-sm truncate">
                                                    {att.subjectName}
                                                </p>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {att.date} • {att.semesterName}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0 text-xs">
                                            <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20">
                                                P: {att.present}
                                            </Badge>
                                            <Badge className="bg-rose-500/10 text-rose-700 border-rose-500/20">
                                                A: {att.absent}
                                            </Badge>
                                            {att.late > 0 && (
                                                <Badge className="bg-amber-500/10 text-amber-700 border-amber-500/20">
                                                    L: {att.late}
                                                </Badge>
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
