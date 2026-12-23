"use client";

import Link from "next/link";
import {
    UserPlus,
    GraduationCap,
    Upload,
    IdCard,
    ArrowUpCircle,
    FileText,
    CheckCircle2,
    Clock,
    AlertTriangle,
    ArrowUpRight,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
import { KpiCard } from "@/components/shared/KpiCard";
import { ChartCard, CleanBarChart } from "@/components/shared/ChartCard";
import EmptyState from "@/components/shared/EmptyState";
import { RegistrarOverviewData } from "@/types/registrar-dashboard";

interface Props {
    data: RegistrarOverviewData | null;
}

const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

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
            return "danger";
        default:
            return "neutral";
    }
};

export default function RegistrarOverviewDashboard({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30">
                <CardContent className="py-10">
                    <EmptyState
                        icon={AlertTriangle}
                        title="Unable to load Registrar dashboard"
                        description="Could not connect to the campus ERP backend. Verify the server is running and refresh."
                    />
                    <div className="flex justify-center mt-2">
                        <RefreshButton />
                    </div>
                </CardContent>
            </Card>
        );
    }

    const {
        currentSession,
        kpis,
        departmentEnrollment,
        semesterDistribution,
        recentAdmissions,
        recentStudents,
    } = data;

    const quickModules = [
        { title: "Admissions", desc: "Verify & confirm", href: "/registrar/dashboard/admissions", icon: UserPlus },
        { title: "Students", desc: "Full directory", href: "/registrar/dashboard/students", icon: GraduationCap },
        { title: "Import Students", desc: "Bulk CSV/Excel", href: "/registrar/dashboard/students/import", icon: Upload },
        { title: "Registrations", desc: "Roll & reg registry", href: "/registrar/dashboard/registrations", icon: IdCard },
        { title: "Promotions", desc: "Batch semester", href: "/registrar/dashboard/promotions", icon: ArrowUpCircle },
        { title: "Documents", desc: "Fee & clearance", href: "/registrar/dashboard/documents", icon: FileText },
    ];

    const deptChartData = departmentEnrollment.map((dept) => ({
        label: `${dept.code} — ${dept.name}`,
        value: dept.totalStudents,
        secondaryLabel: `${dept.activeStudents} active · ${dept.pendingStudents} pending`,
    }));

    return (
        <div className="space-y-6">
            {/* Clean Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                            Admissions & Academic Records
                        </h1>
                        {currentSession && (
                            <Badge variant="success">
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <p className="text-[13px] md:text-sm text-muted-foreground mt-1">
                        Manage student admissions, registration numbers, semester promotions, and document verification.
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <RefreshButton />
                    <Link
                        href="/registrar/dashboard/students/import"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <Upload className="h-3.5 w-3.5" />
                        Import Students
                    </Link>
                    <Link
                        href="/registrar/dashboard/admissions"
                        className={buttonVariants({ size: "sm" })}
                    >
                        <UserPlus className="h-3.5 w-3.5" />
                        Confirm Admission
                    </Link>
                </div>
            </div>

            {/* 4-Column KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    label="Total Enrolled Students"
                    value={kpis.totalStudents}
                    subtext={`${kpis.activeStudents} active · ${kpis.pendingActivationStudents} pending activation`}
                    trend={{ value: `${kpis.activeStudents} active`, direction: "up" }}
                    href="/registrar/dashboard/students"
                />
                <KpiCard
                    label="Admissions Pipeline"
                    value={kpis.admissions.total}
                    subtext={`${kpis.admissions.confirmed} confirmed · ${kpis.admissions.pending} pending`}
                    trend={{
                        value: `${kpis.admissions.pending} pending`,
                        direction: kpis.admissions.pending > 0 ? "neutral" : "up",
                    }}
                    href="/registrar/dashboard/admissions"
                />
                <KpiCard
                    label="Document Verifications"
                    value={kpis.documentVerifiedCount}
                    subtext={`${kpis.pendingDocumentCount} pending document check`}
                    trend={{
                        value: `${kpis.pendingDocumentCount} pending`,
                        direction: kpis.pendingDocumentCount > 0 ? "neutral" : "up",
                    }}
                    href="/registrar/dashboard/documents"
                />
                <KpiCard
                    label="Graduated / Suspended"
                    value={kpis.graduatedStudents}
                    subtext={`${kpis.suspendedStudents} suspended · ${kpis.totalDepartments} active depts`}
                    href="/registrar/dashboard/registrations"
                />
            </div>

            {/* Middle Grid: Enrollment Chart + Modules & Semester Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <ChartCard
                    title="Enrollment by Department"
                    description="Active vs pending-activation student counts across departments"
                    className="lg:col-span-2"
                    action={
                        <Link
                            href="/registrar/dashboard/registrations"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Registry
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    }
                >
                    <CleanBarChart data={deptChartData} />
                </ChartCard>

                <div className="space-y-5">
                    <Card className="gap-3 py-5">
                        <CardHeader className="px-5">
                            <CardTitle>Registrar Modules</CardTitle>
                            <CardDescription className="text-xs">
                                Quick access to workflows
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

                    <Card className="gap-3 py-5">
                        <CardHeader className="px-5">
                            <CardTitle>Semester Distribution</CardTitle>
                            <CardDescription className="text-xs">
                                Students across semesters
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-5 grid grid-cols-2 gap-2">
                            {semesterDistribution.map((sem) => (
                                <div
                                    key={sem.id}
                                    className="rounded-lg border border-border px-3 py-2 flex items-center justify-between"
                                >
                                    <span className="text-xs font-medium text-foreground truncate">
                                        {sem.name}
                                    </span>
                                    <span className="text-xs font-semibold text-foreground tabular-nums">
                                        {sem.studentCount}
                                    </span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Bottom Grid: Recent Admissions & Recent Students */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="gap-3 py-5">
                    <CardHeader className="flex flex-row items-center justify-between px-5">
                        <div>
                            <CardTitle>Recent Admissions</CardTitle>
                            <CardDescription className="text-xs">
                                Latest fee & document verification statuses
                            </CardDescription>
                        </div>
                        <Link
                            href="/registrar/dashboard/documents"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Verify Docs
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentAdmissions.length === 0 ? (
                            <EmptyState
                                title="No admissions recorded"
                                description="New admission applications will appear here."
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
                                                {adm.departmentCode} · {adm.semesterName} · Roll: {adm.roll ?? "N/A"}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            {adm.isDocumentVerified ? (
                                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                            ) : (
                                                <Clock className="h-4 w-4 text-amber-600" />
                                            )}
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
                            <CardTitle>Recently Added Students</CardTitle>
                            <CardDescription className="text-xs">
                                Newest student records in the system
                            </CardDescription>
                        </div>
                        <Link
                            href="/registrar/dashboard/students"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            All Students
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </CardHeader>
                    <CardContent className="px-5">
                        {recentStudents.length === 0 ? (
                            <EmptyState
                                title="No students found"
                                description="Enrolled students will appear here."
                            />
                        ) : (
                            <div className="divide-y divide-border">
                                {recentStudents.map((s) => (
                                    <div
                                        key={s.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-[13px] font-medium text-foreground truncate">
                                                {s.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground tabular-nums mt-0.5">
                                                {s.departmentCode} · {s.semesterName} · {formatDate(s.createdAt)}
                                            </p>
                                        </div>
                                        <Badge variant={statusBadgeVariant(s.status)} className="shrink-0">
                                            {s.status.replace(/_/g, " ")}
                                        </Badge>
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
