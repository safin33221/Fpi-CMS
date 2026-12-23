"use client";

import Link from "next/link";
import {
    AlertTriangle,
    ArrowUpRight,
    Award,
    BookOpen,
    CalendarDays,
    ClipboardCheck,
    Clock,
    GraduationCap,
    MapPin,
    Sparkles,
    User,
    Wallet,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { StudentOverviewData } from "@/types/student-dashboard";
import { Weekday } from "@/types/routine";

interface Props {
    data: StudentOverviewData | null;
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

const statusBadge = (status: string) => {
    if (status === "PRESENT") {
        return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
    }
    if (status === "ABSENT") {
        return "bg-rose-500/10 text-rose-700 border-rose-500/20";
    }
    return "bg-amber-500/10 text-amber-700 border-amber-500/20";
};

export default function StudentOverview({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Student Dashboard</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not retrieve your academic overview. Ensure your student profile is linked and the backend server is running.
                    </p>
                    <RefreshButton />
                </CardContent>
            </Card>
        );
    }

    const {
        student,
        currentSession,
        todayWeekday,
        kpis,
        todaysClasses,
        weeklyCoverage,
        subjectsSummary,
        recentAttendance,
        recentMarks,
        attendanceBreakdown,
    } = data;

    const maxWeeklySlots = Math.max(1, ...weeklyCoverage.map((d) => d.slots));

    const kpiCards = [
        {
            title: "Enrolled Subjects",
            value: kpis.enrolledSubjects,
            subtext: `${kpis.totalCredits} total credits • ${student.semester.name}`,
            icon: BookOpen,
            href: "/student/dashboard/subjects",
            accent: "text-blue-600 bg-blue-500/10 border-blue-500/20",
        },
        {
            title: "Attendance Rate",
            value: `${kpis.attendanceRate}%`,
            subtext: `${attendanceBreakdown.present + attendanceBreakdown.late}/${attendanceBreakdown.total} sessions attended`,
            icon: ClipboardCheck,
            href: "/student/dashboard/attendance",
            accent: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
        {
            title: "Average Score",
            value: `${kpis.averagePercentage}%`,
            subtext: `${kpis.assessmentsRecorded} assessments recorded`,
            icon: Award,
            href: "/student/dashboard/results",
            accent: "text-violet-600 bg-violet-500/10 border-violet-500/20",
        },
        {
            title: "Today's Classes",
            value: kpis.todaysClasses,
            subtext: `${kpis.weeklyClasses} weekly routine slots`,
            icon: Clock,
            href: "/student/dashboard/routine",
            accent: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
        },
    ];

    const quickModules = [
        {
            title: "Class Routine",
            desc: "Weekly schedule & rooms",
            href: "/student/dashboard/routine",
            icon: CalendarDays,
        },
        {
            title: "Attendance",
            desc: "Subject-wise attendance log",
            href: "/student/dashboard/attendance",
            icon: ClipboardCheck,
        },
        {
            title: "Subjects",
            desc: "Courses & instructors",
            href: "/student/dashboard/subjects",
            icon: BookOpen,
        },
        {
            title: "Results",
            desc: "Exam marks & grades",
            href: "/student/dashboard/results",
            icon: Award,
        },
        {
            title: "Fees & Payments",
            desc: "Fee status & receipts",
            href: "/student/dashboard/fees",
            icon: Wallet,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Student Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <GraduationCap className="h-3.5 w-3.5" />
                            {student.department.name} ({student.department.code})
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                            {student.semester.name}
                        </Badge>
                        {student.roll && (
                            <Badge variant="outline" className="font-mono text-xs">
                                Roll: {student.roll}
                            </Badge>
                        )}
                        {currentSession && (
                            <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400">
                                <Sparkles className="h-3 w-3 mr-1" />
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        {student.name}
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        {student.registrationNo ? `Reg: ${student.registrationNo} • ` : ""}
                        Student Academic Portal & Progress Overview
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        href="/student/dashboard/routine"
                        className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                        <CalendarDays className="h-4 w-4 mr-1.5" />
                        View Routine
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {quickModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                        <Link key={mod.href} href={mod.href}>
                            <Card className="h-full hover:border-primary/40 hover:bg-accent/30 transition-colors">
                                <CardContent className="p-4 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2.5 min-w-0">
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

            {/* Today's Classes + Weekly Load */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-lg">Today&apos;s Classes</CardTitle>
                            <CardDescription>
                                Schedule for {todayWeekday.charAt(0) + todayWeekday.slice(1).toLowerCase()}
                            </CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/routine"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Full Routine
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {todaysClasses.length === 0 ? (
                            <div className="rounded-xl border border-dashed p-8 text-center">
                                <CalendarDays className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                <p className="font-medium text-sm">No classes scheduled today</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Check your weekly routine for upcoming sessions.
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
                                                <span className="inline-flex items-center gap-1">
                                                    <User className="h-3.5 w-3.5" />
                                                    {cls.teacherName}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Weekly Class Load</CardTitle>
                        <CardDescription>Classes per day this semester</CardDescription>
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

            {/* Bottom Grid: Recent Attendance + Recent Marks + Subjects */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base">Recent Attendance</CardTitle>
                            <CardDescription>Latest recorded sessions</CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/attendance"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            View All
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentAttendance.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No attendance records yet.
                            </p>
                        ) : (
                            <div className="space-y-2.5">
                                {recentAttendance.map((att) => (
                                    <div
                                        key={att.id}
                                        className="flex items-center justify-between gap-2 rounded-lg border p-2.5"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium text-xs truncate">
                                                {att.subjectCode} — {att.subjectName}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">{att.date}</p>
                                        </div>
                                        <Badge className={`text-[11px] ${statusBadge(att.status)}`}>
                                            {att.status}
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
                            <CardTitle className="text-base">Recent Results</CardTitle>
                            <CardDescription>Latest published marks</CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/results"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            View All
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentMarks.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No marks published yet.
                            </p>
                        ) : (
                            <div className="space-y-2.5">
                                {recentMarks.map((mark) => (
                                    <div
                                        key={mark.id}
                                        className="flex items-center justify-between gap-2 rounded-lg border p-2.5"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium text-xs truncate">
                                                {mark.subjectCode} — {mark.subjectName}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {mark.examType.replace("_", " ")}
                                            </p>
                                        </div>
                                        <Badge variant="secondary" className="font-mono text-xs shrink-0">
                                            {mark.totalMarks} / {mark.maxMarks}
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
                            <CardTitle className="text-base">Semester Subjects</CardTitle>
                            <CardDescription>{student.semester.name} curriculum</CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/subjects"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            View All
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {subjectsSummary.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No subjects assigned to this semester yet.
                            </p>
                        ) : (
                            <div className="space-y-2.5">
                                {subjectsSummary.slice(0, 5).map((sub) => (
                                    <div
                                        key={sub.subjectAssignmentId}
                                        className="flex items-center justify-between gap-2 rounded-lg border p-2.5"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium text-xs truncate">
                                                {sub.code} — {sub.name}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground truncate">
                                                Instructor: {sub.teacherName}
                                            </p>
                                        </div>
                                        {sub.credit !== null && (
                                            <Badge variant="outline" className="text-[11px] shrink-0">
                                                {sub.credit} Cr
                                            </Badge>
                                        )}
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
