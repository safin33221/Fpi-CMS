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
    MapPin,
    User,
    Wallet,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { KpiCard } from "@/components/shared/KpiCard";
import { ChartCard, CleanBarChart } from "@/components/shared/ChartCard";
import EmptyState from "@/components/shared/EmptyState";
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

const attendanceBadgeVariant = (status: string): "success" | "danger" | "warning" => {
    if (status === "PRESENT") return "success";
    if (status === "ABSENT") return "danger";
    return "warning";
};

export default function StudentOverview({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30">
                <CardContent className="py-10">
                    <EmptyState
                        icon={AlertTriangle}
                        title="Unable to load student dashboard"
                        description="Ensure your student profile is linked and the backend server is running."
                    />
                    <div className="flex justify-center mt-2">
                        <RefreshButton />
                    </div>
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

    const quickModules = [
        { title: "Class Routine", desc: "Weekly schedule", href: "/student/dashboard/routine", icon: CalendarDays },
        { title: "Attendance", desc: "Attendance log", href: "/student/dashboard/attendance", icon: ClipboardCheck },
        { title: "Subjects", desc: "Courses & faculty", href: "/student/dashboard/subjects", icon: BookOpen },
        { title: "Results", desc: "Marks & grades", href: "/student/dashboard/results", icon: Award },
        { title: "Fees & Payments", desc: "Dues & receipts", href: "/student/dashboard/fees", icon: Wallet },
    ];

    const weeklyChartData = weeklyCoverage.map((item) => ({
        label: `${DAY_LABELS[item.day]}${item.day === todayWeekday ? " (Today)" : ""}`,
        value: item.slots,
        secondaryLabel: item.slots === 1 ? "class" : "classes",
    }));

    return (
        <div className="space-y-6">
            {/* Student Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                            {student.name}
                        </h1>
                        <Badge variant="neutral">
                            {student.department.code} · {student.semester.name}
                        </Badge>
                        {student.roll && (
                            <Badge variant="neutral" className="font-mono tabular-nums">
                                Roll: {student.roll}
                            </Badge>
                        )}
                        {currentSession && (
                            <Badge variant="success">
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <p className="text-[13px] md:text-sm text-muted-foreground tabular-nums mt-1">
                        {student.registrationNo ? `Reg: ${student.registrationNo} · ` : ""}
                        {student.department.name}
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <RefreshButton />
                    <Link
                        href="/student/dashboard/routine"
                        className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                        <CalendarDays className="h-3.5 w-3.5" />
                        View Routine
                    </Link>
                </div>
            </div>

            {/* 4-Column KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    label="Enrolled Subjects"
                    value={kpis.enrolledSubjects}
                    subtext={`${kpis.totalCredits} total credits · ${student.semester.name}`}
                    href="/student/dashboard/subjects"
                />
                <KpiCard
                    label="Attendance Rate"
                    value={`${kpis.attendanceRate}%`}
                    subtext={`${attendanceBreakdown.present + attendanceBreakdown.late}/${attendanceBreakdown.total} sessions attended`}
                    trend={{
                        value: kpis.attendanceRate >= 75 ? "Good standing" : "Below 75%",
                        direction: kpis.attendanceRate >= 75 ? "up" : "down",
                    }}
                    href="/student/dashboard/attendance"
                />
                <KpiCard
                    label="Average Score"
                    value={`${kpis.averagePercentage}%`}
                    subtext={`${kpis.assessmentsRecorded} assessments recorded`}
                    href="/student/dashboard/results"
                />
                <KpiCard
                    label="Today's Classes"
                    value={kpis.todaysClasses}
                    subtext={`${kpis.weeklyClasses} weekly routine slots`}
                    href="/student/dashboard/routine"
                />
            </div>

            {/* Quick Modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {quickModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                        <Link
                            key={mod.href}
                            href={mod.href}
                            className="rounded-xl border border-border bg-card p-3.5 flex items-center justify-between gap-2 transition-colors hover:border-slate-300 hover:bg-slate-50/70"
                        >
                            <div className="flex items-center gap-2.5 min-w-0">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary shrink-0">
                                    <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-medium text-[13px] text-foreground truncate">{mod.title}</p>
                                    <p className="text-[11px] text-muted-foreground truncate">{mod.desc}</p>
                                </div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
                        </Link>
                    );
                })}
            </div>

            {/* Today's Classes + Weekly Load */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Card className="lg:col-span-2 gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Today&apos;s Classes</CardTitle>
                            <CardDescription className="text-xs">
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
                    <CardContent className="px-5">
                        {todaysClasses.length === 0 ? (
                            <EmptyState
                                icon={CalendarDays}
                                title="No classes scheduled today"
                                description="Check your weekly routine for upcoming sessions."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {todaysClasses.map((cls) => (
                                    <div key={cls.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge variant="neutral" className="font-mono">
                                                {cls.subjectCode}
                                            </Badge>
                                            <span className="font-medium text-[13px] text-foreground">
                                                {cls.subjectName}
                                            </span>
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
                                            <span className="inline-flex items-center gap-1">
                                                <User className="h-3.5 w-3.5" />
                                                {cls.teacherName}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <ChartCard
                    title="Weekly Class Load"
                    description="Classes per day this semester"
                >
                    <CleanBarChart data={weeklyChartData} />
                </ChartCard>
            </div>

            {/* Bottom Grid: Recent Attendance + Recent Results + Subjects */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <Card className="gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Recent Attendance</CardTitle>
                            <CardDescription className="text-xs">Latest recorded sessions</CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/attendance"
                            className={buttonVariants({ variant: "outline", size: "xs" })}
                        >
                            View all
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentAttendance.length === 0 ? (
                            <EmptyState
                                title="No attendance records"
                                description="Attendance logs will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {recentAttendance.map((att) => (
                                    <div
                                        key={att.id}
                                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium text-xs text-foreground truncate">
                                                {att.subjectCode} — {att.subjectName}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground tabular-nums">
                                                {att.date}
                                            </p>
                                        </div>
                                        <Badge variant={attendanceBadgeVariant(att.status)}>
                                            {att.status}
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
                            <CardTitle>Recent Results</CardTitle>
                            <CardDescription className="text-xs">Latest published marks</CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/results"
                            className={buttonVariants({ variant: "outline", size: "xs" })}
                        >
                            View all
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentMarks.length === 0 ? (
                            <EmptyState
                                title="No marks published"
                                description="Published exam marks will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {recentMarks.map((mark) => (
                                    <div
                                        key={mark.id}
                                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium text-xs text-foreground truncate">
                                                {mark.subjectCode} — {mark.subjectName}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {mark.examType.replace(/_/g, " ")}
                                            </p>
                                        </div>
                                        <Badge variant="neutral" className="font-mono tabular-nums shrink-0">
                                            {mark.totalMarks} / {mark.maxMarks}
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
                            <CardTitle>Semester Subjects</CardTitle>
                            <CardDescription className="text-xs">{student.semester.name} curriculum</CardDescription>
                        </div>
                        <Link
                            href="/student/dashboard/subjects"
                            className={buttonVariants({ variant: "outline", size: "xs" })}
                        >
                            View all
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {subjectsSummary.length === 0 ? (
                            <EmptyState
                                title="No subjects assigned"
                                description="Your semester subjects will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {subjectsSummary.slice(0, 5).map((sub) => (
                                    <div
                                        key={sub.subjectAssignmentId}
                                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium text-xs text-foreground truncate">
                                                {sub.code} — {sub.name}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground truncate">
                                                Instructor: {sub.teacherName}
                                            </p>
                                        </div>
                                        {sub.credit !== null && (
                                            <Badge variant="neutral" className="tabular-nums shrink-0">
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
