"use client";

import { useMemo, useState } from "react";
import {
    BarChart3,
    Users,
    Building2,
    BookOpen,
    DoorOpen,
    TrendingUp,
    AlertTriangle,
    GraduationCap,
    Filter,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import RefreshButton from "@/components/shared/RefreshButton";
import { AdminOverviewData } from "@/types/admin-dashboard";

interface Props {
    data: AdminOverviewData | null;
}

const ROLE_COLORS: Record<string, string> = {
    ADMIN: "#2563eb",
    PRINCIPAL: "#7c3aed",
    REGISTRAR: "#0891b2",
    DEPARTMENT_HEAD: "#059669",
    TEACHER: "#4f46e5",
    ACCOUNTANT: "#d97706",
    EXAM_CONTROLLER: "#db2777",
};

export default function AdminAnalyticsView({ data }: Props) {
    const [selectedDepartment, setSelectedDepartment] = useState<string>("ALL");

    const filteredDepartments = useMemo(() => {
        if (!data) return [];
        if (selectedDepartment === "ALL") return data.departmentsSummary;
        return data.departmentsSummary.filter((d) => d.id === selectedDepartment);
    }, [data, selectedDepartment]);

    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Analytics Unavailable</h2>
                    <p className="text-sm text-muted-foreground max-w-md">
                        Could not load institutional analytics from the backend. Please try refreshing.
                    </p>
                    <RefreshButton />
                </CardContent>
            </Card>
        );
    }

    const { kpis, curriculumMetrics, studentsBySemester, staffByRole, roomsByBuilding } = data;

    const studentTeacherRatio =
        kpis.totalTeachers > 0
            ? (kpis.totalStudents / kpis.totalTeachers).toFixed(1)
            : "N/A";

    const admissionRate =
        kpis.admissions.total > 0
            ? Math.round((kpis.admissions.confirmed / kpis.admissions.total) * 100)
            : 0;

    const avgRoomCapacity =
        kpis.totalRooms > 0
            ? Math.round(kpis.totalRoomCapacity / kpis.totalRooms)
            : 0;

    const maxDeptStudents = Math.max(
        1,
        ...filteredDepartments.map((d) => d.studentCount)
    );
    const maxSemesterStudents = Math.max(
        1,
        ...studentsBySemester.map((s) => s.studentCount)
    );
    const totalRoleCount = Math.max(
        1,
        staffByRole.reduce((acc, r) => acc + r.count, 0)
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <BarChart3 className="h-3 w-3" />
                            Institutional Intelligence
                        </Badge>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                        Campus Analytics & Insights
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Cross-departmental enrollment trends, faculty ratios, and infrastructure utilization.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        <Select
                            value={selectedDepartment}
                            onValueChange={(val) => setSelectedDepartment(val ?? "ALL")}
                        >
                            <SelectTrigger className="w-[210px]">
                                <SelectValue placeholder="Filter Department">
                                    {selectedDepartment === "ALL"
                                        ? "All Departments"
                                        : (() => {
                                              const d = data.departmentsSummary.find(
                                                  (dept) => dept.id === selectedDepartment
                                              );
                                              return d ? `${d.code} — ${d.name}` : "Filter Department";
                                          })()}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">All Departments</SelectItem>
                                {data.departmentsSummary.map((dept) => (
                                    <SelectItem key={dept.id} value={dept.id}>
                                        {dept.code} — {dept.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <RefreshButton />
                </div>
            </div>

            {/* Key Ratios Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                Student : Faculty Ratio
                            </p>
                            <Users className="h-4 w-4 text-indigo-600" />
                        </div>
                        <p className="text-2xl font-bold mt-2">
                            {studentTeacherRatio === "N/A" ? "N/A" : `${studentTeacherRatio} : 1`}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {kpis.totalStudents} students across {kpis.totalTeachers} teachers
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                Admission Confirmation
                            </p>
                            <TrendingUp className="h-4 w-4 text-emerald-600" />
                        </div>
                        <p className="text-2xl font-bold mt-2">{admissionRate}%</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {kpis.admissions.confirmed} confirmed of {kpis.admissions.total} total
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                Curriculum Credit Load
                            </p>
                            <BookOpen className="h-4 w-4 text-violet-600" />
                        </div>
                        <p className="text-2xl font-bold mt-2">
                            {curriculumMetrics.totalCredits} Cr
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {curriculumMetrics.theorySubjects} theory • {curriculumMetrics.practicalSubjects} practical
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                Avg. Room Capacity
                            </p>
                            <DoorOpen className="h-4 w-4 text-amber-600" />
                        </div>
                        <p className="text-2xl font-bold mt-2">{avgRoomCapacity} Seats</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {kpis.totalRoutines} scheduled routine slots
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Row 1: Department Comparison + Staff Role Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-primary" />
                            Department Enrollment & Faculty Strength
                        </CardTitle>
                        <CardDescription>
                            Comparison of enrolled students vs assigned faculty per department
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {filteredDepartments.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No department data available.
                            </p>
                        ) : (
                            filteredDepartments.map((dept) => {
                                const studentPct = Math.round(
                                    (dept.studentCount / maxDeptStudents) * 100
                                );
                                return (
                                    <div key={dept.id} className="space-y-1.5">
                                        <div className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono font-semibold text-primary">
                                                    {dept.code}
                                                </span>
                                                <span className="font-medium">{dept.name}</span>
                                            </div>
                                            <span className="text-muted-foreground">
                                                {dept.studentCount} students • {dept.teacherCount} faculty • {dept.subjectCount} subjects
                                            </span>
                                        </div>
                                        <div className="h-3 w-full rounded-full bg-muted overflow-hidden flex">
                                            <div
                                                className="h-full bg-primary rounded-full transition-all"
                                                style={{
                                                    width: `${Math.max(studentPct, dept.studentCount > 0 ? 3 : 0)}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </CardContent>
                </Card>

                {/* Staff Role Breakdown */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <Users className="h-4 w-4 text-primary" />
                            Workforce by Role
                        </CardTitle>
                        <CardDescription>
                            Distribution of {totalRoleCount} non-student accounts
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {staffByRole.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No staff role data available.
                            </p>
                        ) : (
                            staffByRole.map((item) => {
                                const pct = Math.round((item.count / totalRoleCount) * 100);
                                const color = ROLE_COLORS[item.role] ?? "#64748b";
                                return (
                                    <div key={item.role} className="space-y-1">
                                        <div className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="h-2.5 w-2.5 rounded-full shrink-0"
                                                    style={{ backgroundColor: color }}
                                                />
                                                <span className="font-medium">
                                                    {item.role.replace(/_/g, " ")}
                                                </span>
                                            </div>
                                            <span className="font-semibold">
                                                {item.count} ({pct}%)
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                                            <div
                                                className="h-full rounded-full transition-all"
                                                style={{ width: `${pct}%`, backgroundColor: color }}
                                            />
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Charts Row 2: Semester Distribution + Building Infrastructure */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <GraduationCap className="h-4 w-4 text-primary" />
                            Semester-Wise Student & Subject Load
                        </CardTitle>
                        <CardDescription>
                            Active enrollment and curriculum mappings across semesters
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {studentsBySemester.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No semester records found.
                            </p>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {studentsBySemester.map((sem) => {
                                    const barHeight = Math.round(
                                        (sem.studentCount / maxSemesterStudents) * 100
                                    );
                                    return (
                                        <div
                                            key={sem.id}
                                            className="p-3 rounded-lg border bg-card/50 flex flex-col justify-between gap-2"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-semibold">
                                                    {sem.name}
                                                </span>
                                                <Badge variant="secondary" className="text-[10px]">
                                                    S{sem.number}
                                                </Badge>
                                            </div>
                                            <div className="h-20 w-full bg-muted/60 rounded-md flex items-end p-1">
                                                <div
                                                    className="w-full bg-primary/85 rounded-sm transition-all"
                                                    style={{
                                                        height: `${Math.max(barHeight, sem.studentCount > 0 ? 10 : 4)}%`,
                                                    }}
                                                />
                                            </div>
                                            <div className="text-xs">
                                                <p className="font-bold">{sem.studentCount} students</p>
                                                <p className="text-[11px] text-muted-foreground">
                                                    {sem.subjectAssignmentCount} subjects
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <DoorOpen className="h-4 w-4 text-primary" />
                            Campus Buildings & Room Utilization
                        </CardTitle>
                        <CardDescription>
                            Classroom capacity and scheduled routine density by building
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {roomsByBuilding.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-8 text-center">
                                No buildings or rooms configured yet.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {roomsByBuilding.map((bldg) => (
                                    <div
                                        key={bldg.buildingName}
                                        className="p-3 rounded-lg border bg-card/50 flex flex-wrap items-center justify-between gap-3"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold">
                                                {bldg.buildingName}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {bldg.activeRooms} of {bldg.roomCount} rooms active
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4 text-xs">
                                            <div className="text-right">
                                                <p className="font-bold text-sm">
                                                    {bldg.totalCapacity}
                                                </p>
                                                <p className="text-muted-foreground">Seats</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-sm text-primary">
                                                    {bldg.scheduledSlots}
                                                </p>
                                                <p className="text-muted-foreground">Routine Slots</p>
                                            </div>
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
