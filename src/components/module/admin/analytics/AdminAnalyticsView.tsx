"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Filter } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import RefreshButton from "@/components/shared/RefreshButton";
import { KpiCard } from "@/components/shared/KpiCard";
import { ChartCard, CleanBarChart, MinimalDonutChart } from "@/components/shared/ChartCard";
import EmptyState from "@/components/shared/EmptyState";
import { AdminOverviewData } from "@/types/admin-dashboard";

interface Props {
    data: AdminOverviewData | null;
}

const ROLE_COLORS: Record<string, string> = {
    ADMIN: "#3730A3",
    PRINCIPAL: "#6366F1",
    REGISTRAR: "#0369A1",
    DEPARTMENT_HEAD: "#0F766E",
    TEACHER: "#4F46E5",
    ACCOUNTANT: "#B45309",
    EXAM_CONTROLLER: "#BE123C",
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
            <Card className="border-destructive/30">
                <CardContent className="py-10">
                    <EmptyState
                        icon={AlertTriangle}
                        title="Analytics unavailable"
                        description="Could not load institutional analytics from the backend. Please try refreshing."
                    />
                    <div className="flex justify-center mt-2">
                        <RefreshButton />
                    </div>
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

    const maxSemesterStudents = Math.max(
        1,
        ...studentsBySemester.map((s) => s.studentCount)
    );
    const totalRoleCount = staffByRole.reduce((acc, r) => acc + r.count, 0);

    const deptChartData = filteredDepartments.map((dept) => ({
        label: `${dept.code} — ${dept.name}`,
        value: dept.studentCount,
        secondaryLabel: `${dept.teacherCount} faculty · ${dept.subjectCount} subjects`,
    }));

    const roleDonutSegments = staffByRole.map((item, idx) => ({
        label: item.role.replace(/_/g, " "),
        value: item.count,
        color:
            ROLE_COLORS[item.role] ??
            ["#3730A3", "#0F766E", "#0369A1", "#B45309", "#64748B"][idx % 5],
    }));

    return (
        <div className="space-y-6">
            {/* Clean Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        Campus Analytics & Insights
                    </h1>
                    <p className="text-[13px] md:text-sm text-muted-foreground mt-1">
                        Cross-departmental enrollment trends, faculty ratios, and infrastructure utilization.
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-2">
                        <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                        <Select
                            value={selectedDepartment}
                            onValueChange={(val) => setSelectedDepartment(val ?? "ALL")}
                        >
                            <SelectTrigger className="w-[210px] h-9">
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
                <KpiCard
                    label="Student : Faculty Ratio"
                    value={studentTeacherRatio === "N/A" ? "N/A" : `${studentTeacherRatio} : 1`}
                    subtext={`${kpis.totalStudents} students across ${kpis.totalTeachers} teachers`}
                />
                <KpiCard
                    label="Admission Confirmation"
                    value={`${admissionRate}%`}
                    subtext={`${kpis.admissions.confirmed} confirmed of ${kpis.admissions.total} total`}
                    trend={{
                        value: admissionRate >= 70 ? "On track" : "Needs review",
                        direction: admissionRate >= 70 ? "up" : "neutral",
                    }}
                />
                <KpiCard
                    label="Curriculum Credit Load"
                    value={`${curriculumMetrics.totalCredits} Cr`}
                    subtext={`${curriculumMetrics.theorySubjects} theory · ${curriculumMetrics.practicalSubjects} practical`}
                />
                <KpiCard
                    label="Avg. Room Capacity"
                    value={`${avgRoomCapacity} Seats`}
                    subtext={`${kpis.totalRoutines} scheduled routine slots`}
                />
            </div>

            {/* Charts Row 1: Department Comparison + Staff Role Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <ChartCard
                    title="Department Enrollment & Faculty"
                    description="Comparison of enrolled students and assigned faculty per department"
                    className="lg:col-span-2"
                >
                    <CleanBarChart data={deptChartData} />
                </ChartCard>

                <ChartCard
                    title="Workforce by Role"
                    description={`Distribution of ${totalRoleCount} non-student accounts`}
                >
                    <MinimalDonutChart
                        segments={roleDonutSegments}
                        centerLabel="Staff"
                        centerValue={totalRoleCount.toLocaleString()}
                    />
                </ChartCard>
            </div>

            {/* Charts Row 2: Semester Distribution + Building Infrastructure */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <ChartCard
                    title="Semester-Wise Student & Subject Load"
                    description="Active enrollment and curriculum mappings across semesters"
                >
                    {studentsBySemester.length === 0 ? (
                        <EmptyState
                            title="No semester records"
                            description="Semester distribution will appear once students are enrolled."
                        />
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {studentsBySemester.map((sem) => {
                                const barHeight = Math.round(
                                    (sem.studentCount / maxSemesterStudents) * 100
                                );
                                return (
                                    <div
                                        key={sem.id}
                                        className="p-3 rounded-lg border border-border bg-card flex flex-col justify-between gap-2"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-medium text-foreground">
                                                {sem.name}
                                            </span>
                                            <Badge variant="neutral" className="tabular-nums">
                                                S{sem.number}
                                            </Badge>
                                        </div>
                                        <div className="h-20 w-full bg-slate-100 rounded-md flex items-end p-1">
                                            <div
                                                className="w-full bg-primary rounded-sm transition-all duration-300"
                                                style={{
                                                    height: `${Math.max(barHeight, sem.studentCount > 0 ? 10 : 4)}%`,
                                                }}
                                            />
                                        </div>
                                        <div className="text-xs tabular-nums">
                                            <p className="font-semibold text-foreground">
                                                {sem.studentCount} students
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {sem.subjectAssignmentCount} subjects
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </ChartCard>

                <ChartCard
                    title="Campus Buildings & Room Utilization"
                    description="Classroom capacity and scheduled routine density by building"
                >
                    {roomsByBuilding.length === 0 ? (
                        <EmptyState
                            title="No buildings configured"
                            description="Rooms and buildings will appear here once added."
                        />
                    ) : (
                        <div className="divide-y divide-border">
                            {roomsByBuilding.map((bldg) => (
                                <div
                                    key={bldg.buildingName}
                                    className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                                >
                                    <div>
                                        <p className="text-[13px] font-medium text-foreground">
                                            {bldg.buildingName}
                                        </p>
                                        <p className="text-xs text-muted-foreground tabular-nums">
                                            {bldg.activeRooms} of {bldg.roomCount} rooms active
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-5 text-xs tabular-nums">
                                        <div className="text-right">
                                            <p className="font-semibold text-sm text-foreground">
                                                {bldg.totalCapacity.toLocaleString()}
                                            </p>
                                            <p className="text-muted-foreground">Seats</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-sm text-primary">
                                                {bldg.scheduledSlots}
                                            </p>
                                            <p className="text-muted-foreground">Routine Slots</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </ChartCard>
            </div>
        </div>
    );
}
