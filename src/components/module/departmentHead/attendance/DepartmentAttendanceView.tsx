"use client";

import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import {
    ClipboardCheck,
    Download,
    Printer,
    Search,
    CheckCircle2,
    XCircle,
    Clock,
    Users,
    Calendar,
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
import { IStudent } from "@/types/student";
import { ISemester } from "@/types/semester";
import { ISubjectAssignment } from "@/types/assignment";

type AttendanceMark = "PRESENT" | "ABSENT" | "LATE";

interface Props {
    departmentName: string;
    students: IStudent[];
    semesters: ISemester[];
    assignments: ISubjectAssignment[];
}

export default function DepartmentAttendanceView({
    departmentName,
    students,
    semesters,
    assignments,
}: Props) {
    const sortedSemesters = useMemo(
        () => [...semesters].sort((a, b) => a.number - b.number),
        [semesters]
    );

    const [selectedSemesterId, setSelectedSemesterId] = useState<string>(
        sortedSemesters[0]?.id ?? "ALL"
    );
    const [selectedSubjectId, setSelectedSubjectId] = useState<string>("ALL");
    const [sessionDate, setSessionDate] = useState<string>(
        new Date().toISOString().split("T")[0]
    );
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [marks, setMarks] = useState<Record<string, AttendanceMark>>({});

    const semesterAssignments = useMemo(() => {
        if (selectedSemesterId === "ALL") return assignments;
        return assignments.filter((a) => a.semesterId === selectedSemesterId);
    }, [assignments, selectedSemesterId]);

    const filteredStudents = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return students.filter((s) => {
            const matchesSem =
                selectedSemesterId === "ALL" || s.semesterId === selectedSemesterId;
            const matchesQuery =
                !q ||
                s.name.toLowerCase().includes(q) ||
                (s.roll ?? "").toLowerCase().includes(q) ||
                (s.registrationNo ?? "").toLowerCase().includes(q);
            return matchesSem && matchesQuery;
        });
    }, [students, selectedSemesterId, searchQuery]);

    const getMark = (studentId: string): AttendanceMark =>
        marks[studentId] ?? "PRESENT";

    const setStudentMark = (studentId: string, mark: AttendanceMark) => {
        setMarks((prev) => ({ ...prev, [studentId]: mark }));
    };

    const markAllPresent = () => {
        const next: Record<string, AttendanceMark> = { ...marks };
        for (const s of filteredStudents) {
            next[s.id] = "PRESENT";
        }
        setMarks(next);
        toast.success(`Marked ${filteredStudents.length} students present`);
    };

    const stats = useMemo(() => {
        let present = 0;
        let absent = 0;
        let late = 0;
        for (const s of filteredStudents) {
            const m = marks[s.id] ?? "PRESENT";
            if (m === "PRESENT") present += 1;
            else if (m === "ABSENT") absent += 1;
            else late += 1;
        }
        const total = filteredStudents.length;
        const rate = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
        return { total, present, absent, late, rate };
    }, [filteredStudents, marks]);

    const selectedSubjectLabel = useMemo(() => {
        if (selectedSubjectId === "ALL") return "All Subjects";
        const found = assignments.find((a) => a.id === selectedSubjectId);
        return found ? `${found.subject.code} - ${found.subject.name}` : "Subject";
    }, [assignments, selectedSubjectId]);

    const handleExportCsv = () => {
        if (filteredStudents.length === 0) {
            toast.error("No students to export");
            return;
        }
        const header = ["Roll", "Registration No", "Student Name", "Semester", "Subject", "Date", "Status"];
        const rows = filteredStudents.map((s) => [
            s.roll ?? "N/A",
            s.registrationNo ?? "N/A",
            `"${s.name.replace(/"/g, '""')}"`,
            s.semester?.name ?? "N/A",
            `"${selectedSubjectLabel.replace(/"/g, '""')}"`,
            sessionDate,
            getMark(s.id),
        ]);
        const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `attendance-${sessionDate}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Attendance sheet exported to CSV");
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between print:hidden">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <ClipboardCheck className="h-3 w-3" />
                            Attendance Oversight
                        </Badge>
                    </div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        {departmentName} Attendance Register
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Manage semester roll-call sheets, monitor attendance rates, and export session records.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" size="sm" onClick={markAllPresent}>
                        <CheckCircle2 className="h-4 w-4 mr-1.5 text-emerald-600" />
                        Mark All Present
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => window.print()}>
                        <Printer className="h-4 w-4 mr-1.5" />
                        Print Sheet
                    </Button>
                    <Button size="sm" onClick={handleExportCsv}>
                        <Download className="h-4 w-4 mr-1.5" />
                        Export CSV
                    </Button>
                </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Cohort Size
                            </p>
                            <p className="text-2xl font-bold mt-1">{stats.total}</p>
                        </div>
                        <Users className="h-5 w-5 text-primary" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Present
                            </p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">
                                {stats.present}
                            </p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Absent / Late
                            </p>
                            <p className="text-2xl font-bold text-rose-600 mt-1">
                                {stats.absent} / {stats.late}
                            </p>
                        </div>
                        <XCircle className="h-5 w-5 text-rose-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Attendance Rate
                            </p>
                            <p className="text-2xl font-bold mt-1">{stats.rate}%</p>
                        </div>
                        <Clock className="h-5 w-5 text-indigo-600" />
                    </CardContent>
                </Card>
            </div>

            {/* Filters & Student Roll-Call Table */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <CardTitle className="text-base">
                                Session Roll-Call Sheet ({sessionDate})
                            </CardTitle>
                            <CardDescription>
                                {selectedSubjectLabel} • {filteredStudents.length} students listed
                            </CardDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 print:hidden">
                            <div className="relative w-full sm:w-48">
                                <Search className="h-4 w-4 text-muted-foreground absolute left-2.5 top-2.5" />
                                <Input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search name or roll..."
                                    className="pl-8 h-9"
                                />
                            </div>

                            <Select
                                value={selectedSemesterId}
                                onValueChange={(val) => {
                                    setSelectedSemesterId(val ?? "ALL");
                                    setSelectedSubjectId("ALL");
                                }}
                            >
                                <SelectTrigger className="w-[165px] h-9">
                                    <SelectValue placeholder="Semester">
                                        {selectedSemesterId === "ALL"
                                            ? "All Semesters"
                                            : sortedSemesters.find(
                                                  (s) => s.id === selectedSemesterId
                                              )?.name ?? "Semester"}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Semesters</SelectItem>
                                    {sortedSemesters.map((sem) => (
                                        <SelectItem key={sem.id} value={sem.id}>
                                            {sem.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={selectedSubjectId}
                                onValueChange={(val) => setSelectedSubjectId(val ?? "ALL")}
                            >
                                <SelectTrigger className="w-[200px] h-9">
                                    <SelectValue placeholder="Subject">
                                        {selectedSubjectId === "ALL"
                                            ? "All Subjects"
                                            : (() => {
                                                  const a = semesterAssignments.find(
                                                      (item) => item.id === selectedSubjectId
                                                  );
                                                  return a
                                                      ? `${a.subject.code} — ${a.subject.name}`
                                                      : "Subject";
                                              })()}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Subjects</SelectItem>
                                    {semesterAssignments.map((a) => (
                                        <SelectItem key={a.id} value={a.id}>
                                            {a.subject.code} — {a.subject.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <div className="relative">
                                <Calendar className="h-4 w-4 text-muted-foreground absolute left-2.5 top-2.5 pointer-events-none" />
                                <Input
                                    type="date"
                                    value={sessionDate}
                                    onChange={(e) => setSessionDate(e.target.value)}
                                    className="pl-8 h-9 w-[150px]"
                                />
                            </div>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {filteredStudents.length === 0 ? (
                        <div className="text-center py-12 text-sm text-muted-foreground">
                            No students found for the selected semester or search filter.
                        </div>
                    ) : (
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-12">#</TableHead>
                                        <TableHead>Roll</TableHead>
                                        <TableHead>Student Name</TableHead>
                                        <TableHead>Semester</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right print:hidden">
                                            Mark Attendance
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.map((student, idx) => {
                                        const currentMark = getMark(student.id);
                                        return (
                                            <TableRow key={student.id}>
                                                <TableCell className="text-xs text-muted-foreground">
                                                    {idx + 1}
                                                </TableCell>
                                                <TableCell className="font-mono text-sm font-medium">
                                                    {student.roll ?? "N/A"}
                                                </TableCell>
                                                <TableCell className="font-medium">
                                                    {student.name}
                                                </TableCell>
                                                <TableCell className="text-sm text-muted-foreground">
                                                    {student.semester?.name ?? "N/A"}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            currentMark === "PRESENT"
                                                                ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                                                                : currentMark === "LATE"
                                                                ? "bg-amber-500/10 text-amber-700 border-amber-500/20"
                                                                : "bg-rose-500/10 text-rose-700 border-rose-500/20"
                                                        }
                                                    >
                                                        {currentMark}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right print:hidden">
                                                    <div className="inline-flex items-center gap-1">
                                                        <Button
                                                            type="button"
                                                            size="xs"
                                                            variant={currentMark === "PRESENT" ? "default" : "outline"}
                                                            onClick={() => setStudentMark(student.id, "PRESENT")}
                                                        >
                                                            Present
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            size="xs"
                                                            variant={currentMark === "LATE" ? "secondary" : "outline"}
                                                            onClick={() => setStudentMark(student.id, "LATE")}
                                                        >
                                                            Late
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            size="xs"
                                                            variant={currentMark === "ABSENT" ? "destructive" : "outline"}
                                                            onClick={() => setStudentMark(student.id, "ABSENT")}
                                                        >
                                                            Absent
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
