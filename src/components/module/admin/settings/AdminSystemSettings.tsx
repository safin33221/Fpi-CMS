"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
    ShieldCheck,
    Database,
    Users,
    CalendarRange,
    Lock,
    CheckCircle2,
    AlertTriangle,
    Activity,
    ArrowUpRight,
    KeyRound,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import RefreshButton from "@/components/shared/RefreshButton";
import AttendanceSecuritySettingsCard from "./AttendanceSecuritySettingsCard";
import { setCurrentAcademicSession } from "@/services/academicSession/setCurrentAcademicSession";
import { IAcademicSession } from "@/types/academicSession";
import { SystemHealthData } from "@/types/admin-dashboard";

interface Props {
    health: SystemHealthData | null;
    sessions: IAcademicSession[];
}

const ROLE_SCOPES: Record<string, string> = {
    ADMIN: "Full system administration, staff onboarding, departments, rooms & settings",
    PRINCIPAL: "Executive oversight, analytics, reports & academic governance",
    REGISTRAR: "Admissions verification, student directory, bulk import & promotions",
    DEPARTMENT_HEAD: "Department curriculum, teacher assignments & class routines",
    TEACHER: "Assigned classes, attendance marking, marks entry & routine",
    STUDENT: "Personal academic profile, routine, attendance, results & fees",
    ACCOUNTANT: "Fee collections, dues tracking, financial reports & transactions",
    EXAM_CONTROLLER: "Examination scheduling, grading & result publication",
};

export default function AdminSystemSettings({ health, sessions }: Props) {
    const currentId = health?.academicConfig.currentSession?.id ?? "";
    const [selectedSessionId, setSelectedSessionId] = useState<string>(currentId);
    const [isPending, startTransition] = useTransition();

    const handleSessionSwitch = () => {
        if (!selectedSessionId || selectedSessionId === currentId) {
            toast("Select a different session to switch");
            return;
        }
        startTransition(async () => {
            const res = await setCurrentAcademicSession(selectedSessionId);
            if (res.success) {
                toast.success(res.message);
            } else {
                toast.error(res.message);
            }
        });
    };

    if (!health) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">System Diagnostics Unavailable</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not retrieve system health metrics. Please ensure the backend service is running.
                    </p>
                    <RefreshButton />
                </CardContent>
            </Card>
        );
    }

    const activeSessions = sessions.filter((s) => s.isActive);
    const roleCountMap = new Map(health.roleBreakdown.map((r) => [r.role, r.count]));

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <ShieldCheck className="h-3 w-3" />
                            System Governance
                        </Badge>
                    </div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        System Settings & Health
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Infrastructure diagnostics, active academic term configuration, and RBAC governance.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <RefreshButton />
                    <Link
                        href="/change-password"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                        <Lock className="h-4 w-4 mr-1.5" />
                        Change Password
                    </Link>
                </div>
            </div>

            {/* System Health & Account Security */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                            <Database className="h-4 w-4 text-emerald-600" />
                            Database Connectivity
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                            <span className="text-xl font-bold">{health.database.status}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Query latency: <strong>{health.database.latencyMs} ms</strong> • Checked{" "}
                            {new Date(health.checkedAt).toLocaleTimeString()}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                            <Users className="h-4 w-4 text-primary" />
                            Account Status Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p className="text-xl font-bold">
                            {health.users.activeUsers} / {health.users.totalUsers} Active
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {health.users.verifiedUsers} verified • {health.users.inactiveUsers} suspended/inactive
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                            <KeyRound className="h-4 w-4 text-amber-600" />
                            Password Rotation Queue
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p className="text-xl font-bold">
                            {health.users.mustChangePasswordUsers} Accounts
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Users pending first-login temporary password reset
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Academic Session Configuration + Institute Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <CalendarRange className="h-4 w-4 text-primary" />
                            Active Academic Session Control
                        </CardTitle>
                        <CardDescription>
                            Switch the institute-wide current academic session used for routines and enrollments
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-3 rounded-lg border bg-muted/30 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-muted-foreground">Current Active Session</p>
                                <p className="font-semibold text-sm">
                                    {health.academicConfig.currentSession?.name ?? "None Selected"}
                                </p>
                            </div>
                            <Badge variant="secondary">
                                {health.academicConfig.activeSessions} of {health.academicConfig.totalSessions} active
                            </Badge>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                            <Select
                                value={selectedSessionId}
                                onValueChange={(val) => setSelectedSessionId(val ?? "")}
                            >
                                <SelectTrigger className="flex-1">
                                    <SelectValue placeholder="Select active session">
                                        {(() => {
                                            const s = activeSessions.find(
                                                (sess) => sess.id === selectedSessionId
                                            );
                                            return s
                                                ? `${s.name}${s.isCurrent ? " (Current)" : ""}`
                                                : "Select active session";
                                        })()}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    {activeSessions.map((s) => (
                                        <SelectItem key={s.id} value={s.id}>
                                            {s.name} {s.isCurrent ? "(Current)" : ""}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button
                                onClick={handleSessionSwitch}
                                disabled={isPending || !selectedSessionId || selectedSessionId === currentId}
                            >
                                {isPending ? "Updating..." : "Set as Current"}
                            </Button>
                        </div>

                        <div className="pt-1">
                            <Link
                                href="/admin/dashboard/academic-sessions"
                                className={buttonVariants({ variant: "link", className: "px-0 h-auto text-xs" })}
                            >
                                Open full Academic Session Manager
                                <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <Activity className="h-4 w-4 text-primary" />
                            Institute & Security Policy
                        </CardTitle>
                        <CardDescription>
                            Core ERP configuration and authentication standards
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex items-center justify-between py-1.5 border-b">
                            <span className="text-muted-foreground">Institution</span>
                            <span className="font-medium">Feni Polytechnic Institute</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5 border-b">
                            <span className="text-muted-foreground">ERP Platform</span>
                            <span className="font-medium">FPI Smart Campus ERP</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5 border-b">
                            <span className="text-muted-foreground">Authentication</span>
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20">
                                HttpOnly JWT Cookie
                            </Badge>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                            <span className="text-muted-foreground">First-Login Password Policy</span>
                            <Badge variant="outline">Enforced</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* RBAC Matrix */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Role-Based Access Control (RBAC) Matrix</CardTitle>
                    <CardDescription>
                        Active user distribution and module permissions across all 8 campus ERP roles
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-lg border overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Role</TableHead>
                                    <TableHead className="w-28 text-center">Users</TableHead>
                                    <TableHead>ERP Access Scope</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {Object.entries(ROLE_SCOPES).map(([role, scope]) => (
                                    <TableRow key={role}>
                                        <TableCell className="font-medium whitespace-nowrap">
                                            <Badge variant="secondary">{role.replace(/_/g, " ")}</Badge>
                                        </TableCell>
                                        <TableCell className="text-center font-semibold">
                                            {roleCountMap.get(role) ?? 0}
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {scope}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <AttendanceSecuritySettingsCard />
        </div>
    );
}
