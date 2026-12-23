"use client";

import Link from "next/link";
import {
    GraduationCap,
    Users,
    Building2,
    BookOpen,
    DoorOpen,
    ClipboardCheck,
    CalendarRange,
    BarChart3,
    FileBarChart,
    ShieldCheck,
    UserPlus,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    AlertTriangle,
    Sparkles,
    Layers,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { AdminOverviewData } from "@/types/admin-dashboard";

interface Props {
    data: AdminOverviewData | null;
}

const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

const getSessionProgress = (startDate: string, endDate: string): number => {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const now = Date.now();
    if (end <= start) return 0;
    const pct = Math.round(((now - start) / (end - start)) * 100);
    return Math.min(100, Math.max(0, pct));
};

const statusBadgeVariant = (status: string): string => {
    switch (status) {
        case "ACTIVE":
        case "CONFIRMED":
            return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400";
        case "PENDING":
        case "PENDING_ACTIVATION":
            return "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-400";
        case "REJECTED":
        case "SUSPENDED":
        case "DROPPED":
            return "bg-rose-500/10 text-rose-700 border-rose-500/20 dark:text-rose-400";
        default:
            return "bg-slate-500/10 text-slate-700 border-slate-500/20 dark:text-slate-300";
    }
};

export default function AdminOverviewDashboard({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Dashboard Data</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not connect to the campus ERP backend service. Please verify the server is running and refresh.
                    </p>
                    <RefreshButton />
                </CardContent>
            </Card>
        );
    }

    const {
        kpis,
        currentSession,
        departmentsSummary,
        studentsByStatus,
        recentAdmissions,
        recentStaff,
    } = data;

    const maxDeptStudents = Math.max(
        1,
        ...departmentsSummary.map((d) => d.studentCount)
    );

    const sessionProgress = currentSession
        ? getSessionProgress(currentSession.startDate, currentSession.endDate)
        : 0;

    const kpiCards = [
        {
            title: "Total Students",
            value: kpis.totalStudents,
            subtext: `${kpis.activeStudents} active • ${kpis.pendingStudents} pending`,
            icon: GraduationCap,
            href: "/admin/dashboard/students",
            accent: "text-blue-600 bg-blue-500/10 border-blue-500/20",
        },
        {
            title: "Faculty & Staff",
            value: kpis.totalStaff,
            subtext: `${kpis.totalTeachers} teachers • ${kpis.activeStaff} active`,
            icon: Users,
            href: "/admin/dashboard/staff",
            accent: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
        },
        {
            title: "Departments",
            value: kpis.totalDepartments,
            subtext: `${kpis.activeDepartments} active • ${kpis.departmentsWithHead} with head`,
            icon: Building2,
            href: "/admin/dashboard/departments",
            accent: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
        {
            title: "Subjects & Curriculum",
            value: kpis.totalSubjects,
            subtext: `${kpis.totalSubjectAssignments} semester assignments`,
            icon: BookOpen,
            href: "/admin/dashboard/subjects",
            accent: "text-violet-600 bg-violet-500/10 border-violet-500/20",
        },
        {
            title: "Rooms & Labs",
            value: kpis.totalRooms,
            subtext: `${kpis.totalRoomCapacity.toLocaleString()} total seat capacity`,
            icon: DoorOpen,
            href: "/admin/dashboard/rooms",
            accent: "text-amber-600 bg-amber-500/10 border-amber-500/20",
        },
        {
            title: "Admissions",
            value: kpis.admissions.total,
            subtext: `${kpis.admissions.confirmed} confirmed • ${kpis.admissions.pending} pending`,
            icon: ClipboardCheck,
            href: "/admin/dashboard/reports",
            accent: "text-cyan-600 bg-cyan-500/10 border-cyan-500/20",
        },
    ];

    const quickModules = [
        { title: "Departments", desc: "Manage academic units & heads", href: "/admin/dashboard/departments", icon: Building2 },
        { title: "Subjects", desc: "Curriculum & credit catalog", href: "/admin/dashboard/subjects", icon: BookOpen },
        { title: "Academic Sessions", desc: "Session calendar & active term", href: "/admin/dashboard/academic-sessions", icon: CalendarRange },
        { title: "Rooms & Labs", desc: "Buildings, labs & capacities", href: "/admin/dashboard/rooms", icon: DoorOpen },
        { title: "Employees & Staff", desc: "Directory & role onboarding", href: "/admin/dashboard/staff", icon: Users },
        { title: "Analytics", desc: "Enrollment & utilization insights", href: "/admin/dashboard/analytics", icon: BarChart3 },
        { title: "Reports", desc: "Exportable institutional reports", href: "/admin/dashboard/reports", icon: FileBarChart },
        { title: "System Settings", desc: "Health, security & role matrix", href: "/admin/dashboard/settings", icon: ShieldCheck },
    ];

    return (
        <div className="space-y-6">
            {/* Executive Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <Sparkles className="h-3 w-3" />
                            Executive ERP Command Center
                        </Badge>
                        {currentSession ? (
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20">
                                Session: {currentSession.name}
                            </Badge>
                        ) : (
                            <Badge variant="outline" className="bg-amber-500/10 text-amber-700 border-amber-500/20">
                                No Current Session Set
                            </Badge>
                        )}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                        Campus Administration Overview
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Real-time institutional metrics across academics, human resources, and campus infrastructure.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <RefreshButton />
                    <Link
                        href="/admin/dashboard/reports"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <FileBarChart className="h-4 w-4 mr-1.5" />
                        Reports
                    </Link>
                    <Link
                        href="/admin/dashboard/staff/create"
                        className={buttonVariants({ size: "sm" })}
                    >
                        <UserPlus className="h-4 w-4 mr-1.5" />
                        Add Staff
                    </Link>
                </div>
            </div>

            {/* Active Session Timeline Banner */}
            {currentSession && (
                <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-background to-background">
                    <CardContent className="py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <CalendarRange className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <p className="font-semibold text-sm">
                                        Current Academic Session: {currentSession.name}
                                    </p>
                                    <Badge className="bg-emerald-600 text-white text-[10px]">ACTIVE</Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {formatDate(currentSession.startDate)} — {formatDate(currentSession.endDate)} • {kpis.totalRoutines} active routine slots scheduled
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 min-w-[220px]">
                            <div className="flex-1">
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-muted-foreground">Term Progress</span>
                                    <span className="font-semibold">{sessionProgress}%</span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full transition-all"
                                        style={{ width: `${sessionProgress}%` }}
                                    />
                                </div>
                            </div>
                            <Link
                                href="/admin/dashboard/academic-sessions"
                                className={buttonVariants({ variant: "ghost", size: "sm", className: "shrink-0" })}
                            >
                                Manage
                                <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* 6-Card Executive KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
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

            {/* Middle Grid: Department Matrix + Student Status & Quick Modules */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Department Enrollment & Resource Matrix */}
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base">Departmental Overview</CardTitle>
                            <CardDescription>
                                Student enrollment, faculty strength, and assigned department heads
                            </CardDescription>
                        </div>
                        <Link
                            href="/admin/dashboard/departments"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            View All
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {departmentsSummary.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No departments configured yet.
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {departmentsSummary.map((dept) => {
                                    const widthPct = Math.round(
                                        (dept.studentCount / maxDeptStudents) * 100
                                    );
                                    return (
                                        <div
                                            key={dept.id}
                                            className="p-3 rounded-lg border bg-card/50 space-y-2"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div className="flex items-center gap-2 min-w-0">
                                                    <Badge variant="secondary" className="font-mono text-xs">
                                                        {dept.code}
                                                    </Badge>
                                                    <span className="font-medium text-sm truncate">
                                                        {dept.name}
                                                    </span>
                                                    {!dept.isActive && (
                                                        <Badge variant="outline" className="text-[10px] text-muted-foreground">
                                                            Inactive
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                    <span>
                                                        <strong className="text-foreground">{dept.studentCount}</strong> students
                                                    </span>
                                                    <span>•</span>
                                                    <span>
                                                        <strong className="text-foreground">{dept.teacherCount}</strong> faculty
                                                    </span>
                                                    <span>•</span>
                                                    <span>
                                                        <strong className="text-foreground">{dept.subjectCount}</strong> subjects
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className="h-full bg-primary/80 rounded-full transition-all"
                                                    style={{ width: `${Math.max(widthPct, dept.studentCount > 0 ? 4 : 0)}%` }}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>
                                                    Head:{" "}
                                                    {dept.headName ? (
                                                        <span className="text-foreground font-medium">
                                                            {dept.headName}
                                                        </span>
                                                    ) : (
                                                        <span className="text-amber-600 font-medium">
                                                            Unassigned
                                                        </span>
                                                    )}
                                                </span>
                                                <span>{dept.assignmentCount} curriculum mappings</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Right Column: Student Status + Quick Command Grid */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Layers className="h-4 w-4 text-primary" />
                                Student Lifecycle Status
                            </CardTitle>
                            <CardDescription>
                                Distribution across {kpis.totalStudents} enrolled records
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {studentsByStatus.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No student records yet.
                                </p>
                            ) : (
                                studentsByStatus.map((item) => {
                                    const pct =
                                        kpis.totalStudents > 0
                                            ? Math.round((item.count / kpis.totalStudents) * 100)
                                            : 0;
                                    return (
                                        <div key={item.status} className="space-y-1">
                                            <div className="flex items-center justify-between text-xs">
                                                <Badge
                                                    variant="outline"
                                                    className={`text-[11px] ${statusBadgeVariant(item.status)}`}
                                                >
                                                    {item.status.replace(/_/g, " ")}
                                                </Badge>
                                                <span className="font-semibold">
                                                    {item.count} ({pct}%)
                                                </span>
                                            </div>
                                            <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full"
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">ERP Modules</CardTitle>
                            <CardDescription>Direct access to admin tools</CardDescription>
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
                </div>
            </div>

            {/* Bottom Grid: Recent Admissions & Recent Staff */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">Recent Admissions Activity</CardTitle>
                        <CardDescription>Latest student admission verifications</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {recentAdmissions.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No recent admission records found.
                            </p>
                        ) : (
                            <div className="divide-y">
                                {recentAdmissions.map((adm) => (
                                    <div
                                        key={adm.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium truncate">
                                                {adm.studentName}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {adm.departmentCode} • Roll: {adm.roll ?? "N/A"} •{" "}
                                                {formatDate(adm.createdAt)}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <span
                                                title={adm.isFeeVerified ? "Fee Verified" : "Fee Pending"}
                                                className="text-xs"
                                            >
                                                {adm.isFeeVerified ? (
                                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                                ) : (
                                                    <Clock className="h-4 w-4 text-amber-500" />
                                                )}
                                            </span>
                                            <Badge
                                                variant="outline"
                                                className={`text-[11px] ${statusBadgeVariant(adm.status)}`}
                                            >
                                                {adm.status}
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
                            <CardTitle className="text-base">Recent Staff & Faculty</CardTitle>
                            <CardDescription>Newly onboarded campus personnel</CardDescription>
                        </div>
                        <Link
                            href="/admin/dashboard/staff"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            Directory
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentStaff.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No staff records found.
                            </p>
                        ) : (
                            <div className="divide-y">
                                {recentStaff.map((member) => (
                                    <div
                                        key={member.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium truncate">
                                                {member.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {member.designation ?? member.role.replace(/_/g, " ")}
                                                {member.departmentCode ? ` • ${member.departmentCode}` : ""} •{" "}
                                                {member.email}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <Badge variant="secondary" className="text-[11px]">
                                                {member.role.replace(/_/g, " ")}
                                            </Badge>
                                            <Badge
                                                variant="outline"
                                                className={`text-[11px] ${
                                                    member.isActive
                                                        ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                                                        : "bg-slate-500/10 text-slate-600"
                                                }`}
                                            >
                                                {member.isActive ? "Active" : "Inactive"}
                                            </Badge>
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
