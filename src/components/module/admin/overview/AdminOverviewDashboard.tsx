"use client";

import Link from "next/link";
import {
    Building2,
    BookOpen,
    DoorOpen,
    CalendarRange,
    Users,
    BarChart3,
    FileBarChart,
    ShieldCheck,
    UserPlus,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    AlertTriangle,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { KpiCard } from "@/components/shared/KpiCard";
import { ChartCard, CleanBarChart, MinimalDonutChart } from "@/components/shared/ChartCard";
import EmptyState from "@/components/shared/EmptyState";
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

const statusBadgeVariant = (status: string): "success" | "warning" | "danger" | "neutral" => {
    switch (status) {
        case "ACTIVE":
        case "CONFIRMED":
            return "success";
        case "PENDING":
        case "PENDING_ACTIVATION":
            return "warning";
        case "REJECTED":
        case "SUSPENDED":
        case "DROPPED":
            return "danger";
        default:
            return "neutral";
    }
};

const STATUS_COLORS: Record<string, string> = {
    ACTIVE: "#047857",
    CONFIRMED: "#047857",
    PENDING: "#D97706",
    PENDING_ACTIVATION: "#D97706",
    REJECTED: "#BE123C",
    SUSPENDED: "#BE123C",
    DROPPED: "#BE123C",
};

export default function AdminOverviewDashboard({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30">
                <CardContent className="py-10">
                    <EmptyState
                        icon={AlertTriangle}
                        title="Unable to load dashboard data"
                        description="Could not connect to the campus ERP backend service. Verify the server is running and refresh."
                    />
                    <div className="flex justify-center mt-2">
                        <RefreshButton />
                    </div>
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

    const sessionProgress = currentSession
        ? getSessionProgress(currentSession.startDate, currentSession.endDate)
        : 0;

    const quickModules = [
        { title: "Departments", desc: "Academic units & heads", href: "/admin/dashboard/departments", icon: Building2 },
        { title: "Subjects", desc: "Curriculum & credits", href: "/admin/dashboard/subjects", icon: BookOpen },
        { title: "Academic Sessions", desc: "Term calendar", href: "/admin/dashboard/academic-sessions", icon: CalendarRange },
        { title: "Rooms & Labs", desc: "Buildings & capacity", href: "/admin/dashboard/rooms", icon: DoorOpen },
        { title: "Employees & Staff", desc: "Directory & roles", href: "/admin/dashboard/staff", icon: Users },
        { title: "Analytics", desc: "Enrollment insights", href: "/admin/dashboard/analytics", icon: BarChart3 },
        { title: "Reports", desc: "Institutional exports", href: "/admin/dashboard/reports", icon: FileBarChart },
        { title: "System Settings", desc: "Security & matrix", href: "/admin/dashboard/settings", icon: ShieldCheck },
    ];

    const deptChartData = departmentsSummary.map((dept) => ({
        label: `${dept.code} — ${dept.name}`,
        value: dept.studentCount,
        secondaryLabel: `${dept.teacherCount} faculty · ${dept.subjectCount} subjects`,
    }));

    const donutSegments = studentsByStatus.map((item, idx) => ({
        label: item.status.replace(/_/g, " "),
        value: item.count,
        color:
            STATUS_COLORS[item.status] ??
            ["#3730A3", "#0369A1", "#64748B", "#0F766E"][idx % 4],
    }));

    return (
        <div className="space-y-6">
            {/* Clean Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                            Campus Administration Overview
                        </h1>
                        {currentSession ? (
                            <Badge variant="success">
                                Session: {currentSession.name}
                            </Badge>
                        ) : (
                            <Badge variant="warning">
                                No Active Session
                            </Badge>
                        )}
                    </div>
                    <p className="text-[13px] md:text-sm text-muted-foreground mt-1">
                        Institutional metrics across academics, human resources, and campus infrastructure.
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <RefreshButton />
                    <Link
                        href="/admin/dashboard/reports"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <FileBarChart className="h-3.5 w-3.5" />
                        Reports
                    </Link>
                    <Link
                        href="/admin/dashboard/staff/create"
                        className={buttonVariants({ size: "sm" })}
                    >
                        <UserPlus className="h-3.5 w-3.5" />
                        Add Staff
                    </Link>
                </div>
            </div>

            {/* Active Session Timeline Strip */}
            {currentSession && (
                <Card className="py-4">
                    <CardContent className="px-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground shrink-0">
                                <CalendarRange className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="text-[13px] font-semibold text-foreground truncate">
                                        Academic Session: {currentSession.name}
                                    </p>
                                    <Badge variant="success">Active</Badge>
                                </div>
                                <p className="text-xs text-muted-foreground tabular-nums mt-0.5">
                                    {formatDate(currentSession.startDate)} — {formatDate(currentSession.endDate)} · {kpis.totalRoutines} routine slots scheduled
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 min-w-[240px]">
                            <div className="flex-1">
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="text-muted-foreground">Term progress</span>
                                    <span className="font-semibold text-foreground tabular-nums">
                                        {sessionProgress}%
                                    </span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full transition-all duration-300"
                                        style={{ width: `${sessionProgress}%` }}
                                    />
                                </div>
                            </div>
                            <Link
                                href="/admin/dashboard/academic-sessions"
                                className={buttonVariants({ variant: "outline", size: "sm" })}
                            >
                                Manage
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* 4-Column Responsive KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    label="Total Students"
                    value={kpis.totalStudents}
                    subtext={`${kpis.activeStudents} active · ${kpis.pendingStudents} pending`}
                    trend={{ value: `${kpis.activeStudents} active`, direction: "up" }}
                    href="/admin/dashboard/students"
                />
                <KpiCard
                    label="Faculty & Staff"
                    value={kpis.totalStaff}
                    subtext={`${kpis.totalTeachers} teachers · ${kpis.activeStaff} active`}
                    trend={{ value: `${kpis.totalTeachers} faculty`, direction: "neutral" }}
                    href="/admin/dashboard/staff"
                />
                <KpiCard
                    label="Departments & Subjects"
                    value={kpis.totalDepartments}
                    subtext={`${kpis.totalSubjects} subjects · ${kpis.totalSubjectAssignments} mappings`}
                    trend={{ value: `${kpis.activeDepartments} active`, direction: "up" }}
                    href="/admin/dashboard/departments"
                />
                <KpiCard
                    label="Admissions & Rooms"
                    value={kpis.admissions.total}
                    subtext={`${kpis.admissions.confirmed} confirmed · ${kpis.totalRooms} rooms (${kpis.totalRoomCapacity.toLocaleString()} seats)`}
                    trend={{
                        value: `${kpis.admissions.pending} pending`,
                        direction: kpis.admissions.pending > 0 ? "neutral" : "up",
                    }}
                    href="/admin/dashboard/reports"
                />
            </div>

            {/* Middle Grid: Departmental Enrollment + Student Status & Modules */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <ChartCard
                    title="Departmental Enrollment"
                    description="Student distribution, faculty strength, and subject load by department"
                    className="lg:col-span-2"
                    action={
                        <Link
                            href="/admin/dashboard/departments"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            View all
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    }
                >
                    <CleanBarChart data={deptChartData} />
                </ChartCard>

                <div className="space-y-5">
                    <ChartCard
                        title="Student Lifecycle"
                        description="Distribution across enrolled records"
                    >
                        <MinimalDonutChart
                            segments={donutSegments}
                            centerLabel="Students"
                            centerValue={kpis.totalStudents.toLocaleString()}
                        />
                    </ChartCard>

                    <Card className="gap-3 py-5">
                        <CardHeader className="px-5">
                            <CardTitle>ERP Modules</CardTitle>
                            <CardDescription className="text-xs">
                                Direct access to administration tools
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
                </div>
            </div>

            {/* Bottom Grid: Recent Admissions & Recent Staff */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="gap-3 py-5">
                    <CardHeader className="px-5">
                        <CardTitle>Recent Admissions</CardTitle>
                        <CardDescription className="text-xs">
                            Latest student admission verifications
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentAdmissions.length === 0 ? (
                            <EmptyState
                                title="No recent admissions"
                                description="New admission records will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {recentAdmissions.map((adm) => (
                                    <div
                                        key={adm.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-[13px] font-medium text-foreground truncate">
                                                {adm.studentName}
                                            </p>
                                            <p className="text-xs text-muted-foreground tabular-nums mt-0.5">
                                                {adm.departmentCode} · Roll: {adm.roll ?? "N/A"} ·{" "}
                                                {formatDate(adm.createdAt)}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <span
                                                title={adm.isFeeVerified ? "Fee Verified" : "Fee Pending"}
                                            >
                                                {adm.isFeeVerified ? (
                                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                                ) : (
                                                    <Clock className="h-4 w-4 text-amber-600" />
                                                )}
                                            </span>
                                            <Badge variant={statusBadgeVariant(adm.status)}>
                                                {adm.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Recent Staff & Faculty</CardTitle>
                            <CardDescription className="text-xs">
                                Newly onboarded campus personnel
                            </CardDescription>
                        </div>
                        <Link
                            href="/admin/dashboard/staff"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Directory
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentStaff.length === 0 ? (
                            <EmptyState
                                title="No staff records"
                                description="Newly added staff and faculty will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {recentStaff.map((member) => (
                                    <div
                                        key={member.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-[13px] font-medium text-foreground truncate">
                                                {member.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate mt-0.5">
                                                {member.designation ?? member.role.replace(/_/g, " ")}
                                                {member.departmentCode ? ` · ${member.departmentCode}` : ""} ·{" "}
                                                {member.email}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <Badge variant="neutral">
                                                {member.role.replace(/_/g, " ")}
                                            </Badge>
                                            <Badge variant={member.isActive ? "success" : "neutral"}>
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
