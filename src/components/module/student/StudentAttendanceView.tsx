"use client";

import { useMemo, useState } from "react";
import {
    AlertTriangle,
    CheckCircle2,
    ClipboardCheck,
    Clock,
    Download,
    Search,
    XCircle,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { StudentAttendanceData } from "@/types/student-dashboard";

interface Props {
    data: StudentAttendanceData | null;
}

const statusBadge = (status: string) => {
    if (status === "PRESENT") return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
    if (status === "ABSENT") return "bg-rose-500/10 text-rose-700 border-rose-500/20";
    return "bg-amber-500/10 text-amber-700 border-amber-500/20";
};

export default function StudentAttendanceView({ data }: Props) {
    const [subjectFilter, setSubjectFilter] = useState<string>("ALL");
    const [statusFilter, setStatusFilter] = useState<string>("ALL");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const filteredRecords = useMemo(() => {
        if (!data) return [];
        const q = searchQuery.toLowerCase().trim();
        return data.records.filter((r) => {
            const matchesSub =
                subjectFilter === "ALL" || r.subjectAssignmentId === subjectFilter;
            const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
            const matchesQuery =
                !q ||
                r.subjectName.toLowerCase().includes(q) ||
                r.subjectCode.toLowerCase().includes(q) ||
                r.date.includes(q);
            return matchesSub && matchesStatus && matchesQuery;
        });
    }, [data, subjectFilter, statusFilter, searchQuery]);

    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-2">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Attendance</h2>
                    <p className="text-sm text-muted-foreground">
                        Could not fetch your attendance records from the server.
                    </p>
                </CardContent>
            </Card>
        );
    }

    const { summary, subjectBreakdown } = data;

    const exportCsv = () => {
        const headers = ["Date", "Subject Code", "Subject Name", "Teacher", "Status", "Remarks"];
        const rows = filteredRecords.map((r) => [
            r.date,
            r.subjectCode,
            `"${r.subjectName.replace(/"/g, '""')}"`,
            `"${r.teacherName.replace(/"/g, '""')}"`,
            r.status,
            `"${r.remarks.replace(/"/g, '""')}"`,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "my_attendance_report.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <ClipboardCheck className="h-4 w-4 text-primary" />
                        <span>ACADEMIC PORTAL</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        My Attendance Report
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Track your overall and subject-wise attendance percentage across the semester.
                    </p>
                </div>

                <Button variant="outline" size="sm" onClick={exportCsv} disabled={filteredRecords.length === 0} className="gap-1.5">
                    <Download className="h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <Card>
                    <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground">Overall Rate</p>
                        <p className="text-2xl font-bold text-primary">{summary.overallRate}%</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Total Classes</p>
                            <p className="text-2xl font-bold">{summary.total}</p>
                        </div>
                        <ClipboardCheck className="h-5 w-5 text-muted-foreground" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Present</p>
                            <p className="text-2xl font-bold text-emerald-600">{summary.present}</p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Absent</p>
                            <p className="text-2xl font-bold text-rose-600">{summary.absent}</p>
                        </div>
                        <XCircle className="h-5 w-5 text-rose-600" />
                    </CardContent>
                </Card>
                <Card className="col-span-2 sm:col-span-1">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Late</p>
                            <p className="text-2xl font-bold text-amber-600">{summary.late}</p>
                        </div>
                        <Clock className="h-5 w-5 text-amber-600" />
                    </CardContent>
                </Card>
            </div>

            {/* Subject-wise Breakdown */}
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Subject-Wise Attendance</CardTitle>
                    <CardDescription>Minimum 75% attendance is recommended for board exams</CardDescription>
                </CardHeader>
                <CardContent>
                    {subjectBreakdown.length === 0 ? (
                        <p className="text-sm text-muted-foreground py-6 text-center">
                            No subjects found for your semester.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {subjectBreakdown.map((sub) => (
                                <div key={sub.subjectAssignmentId} className="rounded-lg border p-3.5 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <Badge variant="outline" className="font-mono text-[11px] mb-1">
                                                {sub.subjectCode}
                                            </Badge>
                                            <p className="font-medium text-sm truncate">{sub.subjectName}</p>
                                        </div>
                                        <Badge
                                            className={
                                                sub.total === 0
                                                    ? "bg-muted text-muted-foreground"
                                                    : sub.rate >= 75
                                                    ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                                                    : "bg-rose-500/10 text-rose-700 border-rose-500/20"
                                            }
                                        >
                                            {sub.total > 0 ? `${sub.rate}%` : "N/A"}
                                        </Badge>
                                    </div>
                                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${
                                                sub.rate >= 75 ? "bg-emerald-500" : "bg-rose-500"
                                            }`}
                                            style={{ width: `${sub.rate}%` }}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <span>Present: {sub.present} • Late: {sub.late}</span>
                                        <span>Absent: {sub.absent} • Total: {sub.total}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Detailed Log */}
            <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
                    <div>
                        <CardTitle className="text-lg">Attendance History</CardTitle>
                        <CardDescription>Complete date-by-date log</CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="relative w-full sm:w-52">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search date or subject..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 h-9"
                            />
                        </div>
                        <Select
                            value={subjectFilter}
                            onValueChange={(v) => v && setSubjectFilter(v)}
                        >
                            <SelectTrigger className="w-[170px] h-9">
                                <SelectValue placeholder="All Subjects" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">All Subjects</SelectItem>
                                {subjectBreakdown.map((sub) => (
                                    <SelectItem key={sub.subjectAssignmentId} value={sub.subjectAssignmentId}>
                                        {sub.subjectCode} — {sub.subjectName}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select
                            value={statusFilter}
                            onValueChange={(v) => v && setStatusFilter(v)}
                        >
                            <SelectTrigger className="w-[130px] h-9">
                                <SelectValue placeholder="All Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">All Status</SelectItem>
                                <SelectItem value="PRESENT">Present</SelectItem>
                                <SelectItem value="ABSENT">Absent</SelectItem>
                                <SelectItem value="LATE">Late</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Subject</TableHead>
                                    <TableHead className="hidden md:table-cell">Instructor</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="hidden sm:table-cell">Remarks</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredRecords.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                            No attendance records found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredRecords.map((rec) => (
                                        <TableRow key={rec.id}>
                                            <TableCell className="font-mono text-xs font-medium">
                                                {rec.date}
                                            </TableCell>
                                            <TableCell>
                                                <span className="font-mono text-xs text-muted-foreground mr-1.5">
                                                    [{rec.subjectCode}]
                                                </span>
                                                <span className="font-medium text-sm">{rec.subjectName}</span>
                                            </TableCell>
                                            <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                                                {rec.teacherName}
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={statusBadge(rec.status)}>
                                                    {rec.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="hidden sm:table-cell text-xs text-muted-foreground">
                                                {rec.remarks || "—"}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
