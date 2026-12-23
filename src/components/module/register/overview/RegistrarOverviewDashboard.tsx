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
    Sparkles,
    Building2,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import RefreshButton from "@/components/shared/RefreshButton";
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

const statusBadgeClass = (status: string): string => {
    switch (status) {
        case "ACTIVE":
        case "CONFIRMED":
            return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400";
        case "PENDING":
        case "PENDING_ACTIVATION":
            return "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-400";
        case "REJECTED":
        case "SUSPENDED":
            return "bg-rose-500/10 text-rose-700 border-rose-500/20 dark:text-rose-400";
        default:
            return "bg-slate-500/10 text-slate-700 border-slate-500/20";
    }
};

export default function RegistrarOverviewDashboard({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Registrar Dashboard</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not connect to the campus ERP backend. Please verify the server is running and refresh.
                    </p>
                    <RefreshButton />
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

    const maxDeptTotal = Math.max(1, ...departmentEnrollment.map((d) => d.totalStudents));

    const kpiCards = [
        {
            title: "Total Enrolled Students",
            value: kpis.totalStudents,
            subtext: `${kpis.activeStudents} active • ${kpis.pendingActivationStudents} pending activation`,
            icon: GraduationCap,
            href: "/registrar/dashboard/students",
            accent: "text-blue-600 bg-blue-500/10 border-blue-500/20",
        },
        {
            title: "Admissions Pipeline",
            value: kpis.admissions.total,
            subtext: `${kpis.admissions.confirmed} confirmed • ${kpis.admissions.pending} pending`,
            icon: UserPlus,
            href: "/registrar/dashboard/admissions",
            accent: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
        },
        {
            title: "Document Verifications",
            value: kpis.documentVerifiedCount,
            subtext: `${kpis.pendingDocumentCount} pending document check`,
            icon: FileText,
            href: "/registrar/dashboard/documents",
            accent: "text-violet-600 bg-violet-500/10 border-violet-500/20",
        },
        {
            title: "Graduated / Suspended",
            value: kpis.graduatedStudents,
            subtext: `${kpis.suspendedStudents} suspended • ${kpis.totalDepartments} active depts`,
            icon: IdCard,
            href: "/registrar/dashboard/registrations",
            accent: "text-amber-600 bg-amber-500/10 border-amber-500/20",
        },
    ];

    const quickModules = [
        { title: "Admissions", desc: "Verify & confirm admissions", href: "/registrar/dashboard/admissions", icon: UserPlus },
        { title: "Students", desc: "Full student directory", href: "/registrar/dashboard/students", icon: GraduationCap },
        { title: "Import Students", desc: "Bulk CSV/Excel onboarding", href: "/registrar/dashboard/students/import", icon: Upload },
        { title: "Registrations", desc: "Roll & registration registry", href: "/registrar/dashboard/registrations", icon: IdCard },
        { title: "Semester Promotion", desc: "Batch promote cohorts", href: "/registrar/dashboard/promotions", icon: ArrowUpCircle },
        { title: "Documents", desc: "Fee & document clearance", href: "/registrar/dashboard/documents", icon: FileText },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <Sparkles className="h-3 w-3" />
                            Office of the Registrar
                        </Badge>
                        {currentSession && (
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20">
                                Session: {currentSession.name}
                            </Badge>
                        )}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                        Admissions & Academic Records Center
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Manage student admissions, registration numbers, semester promotions, and document verification.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <RefreshButton />
                    <Link
                        href="/registrar/dashboard/students/import"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <Upload className="h-4 w-4 mr-1.5" />
                        Import Students
                    </Link>
                    <Link
                        href="/registrar/dashboard/admissions"
                        className={buttonVariants({ size: "sm" })}
                    >
                        <UserPlus className="h-4 w-4 mr-1.5" />
                        Confirm Admission
                    </Link>
                </div>
            </div>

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

            {/* Middle Grid: Department Enrollment + Quick Modules & Semester Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Building2 className="h-4 w-4 text-primary" />
                                Enrollment by Department
                            </CardTitle>
                            <CardDescription>
                                Active vs pending-activation student counts across departments
                            </CardDescription>
                        </div>
                        <Link
                            href="/registrar/dashboard/registrations"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                            Registry
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent className="space-y-3.5">
                        {departmentEnrollment.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No department enrollment data available.
                            </p>
                        ) : (
                            departmentEnrollment.map((dept) => {
                                const pct = Math.round((dept.totalStudents / maxDeptTotal) * 100);
                                return (
                                    <div key={dept.id} className="space-y-1.5">
                                        <div className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="secondary" className="font-mono text-[11px]">
                                                    {dept.code}
                                                </Badge>
                                                <span className="font-medium">{dept.name}</span>
                                            </div>
                                            <span className="text-muted-foreground">
                                                <strong className="text-foreground">{dept.totalStudents}</strong> total •{" "}
                                                {dept.activeStudents} active • {dept.pendingStudents} pending
                                            </span>
                                        </div>
                                        <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                                            <div
                                                className="h-full bg-primary rounded-full transition-all"
                                                style={{
                                                    width: `${Math.max(pct, dept.totalStudents > 0 ? 4 : 0)}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Registrar Modules</CardTitle>
                            <CardDescription>Quick access to workflows</CardDescription>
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
                            <CardTitle className="text-base">Semester Distribution</CardTitle>
                            <CardDescription>Students across semesters</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-2">
                            {semesterDistribution.map((sem) => (
                                <div
                                    key={sem.id}
                                    className="p-2.5 rounded-lg border bg-card/50 flex items-center justify-between"
                                >
                                    <span className="text-xs font-medium">{sem.name}</span>
                                    <Badge variant="secondary" className="text-xs">
                                        {sem.studentCount}
                                    </Badge>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Bottom Grid: Recent Admissions & Recent Students */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <div>
                            <CardTitle className="text-base">Recent Admissions</CardTitle>
                            <CardDescription>Latest fee & document verification statuses</CardDescription>
                        </div>
                        <Link
                            href="/registrar/dashboard/documents"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            Verify Docs
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentAdmissions.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No admissions recorded yet.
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
                                                {adm.departmentCode} • {adm.semesterName} • Roll: {adm.roll ?? "N/A"}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            {adm.isDocumentVerified ? (
                                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                            ) : (
                                                <Clock className="h-4 w-4 text-amber-500" />
                                            )}
                                            <Badge
                                                variant="outline"
                                                className={`text-[11px] ${statusBadgeClass(adm.status)}`}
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
                            <CardTitle className="text-base">Recently Added Students</CardTitle>
                            <CardDescription>Newest student records in the system</CardDescription>
                        </div>
                        <Link
                            href="/registrar/dashboard/students"
                            className={buttonVariants({ variant: "ghost", size: "sm" })}
                        >
                            All Students
                            <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentStudents.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-6 text-center">
                                No students found.
                            </p>
                        ) : (
                            <div className="divide-y">
                                {recentStudents.map((s) => (
                                    <div
                                        key={s.id}
                                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium truncate">
                                                {s.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {s.departmentCode} • {s.semesterName} • {formatDate(s.createdAt)}
                                            </p>
                                        </div>
                                        <Badge
                                            variant="outline"
                                            className={`text-[11px] shrink-0 ${statusBadgeClass(s.status)}`}
                                        >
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
