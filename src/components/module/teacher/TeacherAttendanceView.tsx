"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import {
    Calendar,
    CheckCircle2,
    ClipboardCheck,
    Clock,
    Download,
    Loader2,
    Save,
    Search,
    Users,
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
import {
    getTeacherAttendanceSheet,
    saveTeacherAttendance,
} from "@/services/teacher/teacherDashboard";
import {
    AttendanceSheetStudent,
    AttendanceStatus,
    TeacherClassItem,
} from "@/types/teacher-dashboard";

interface Props {
    classes: TeacherClassItem[];
    initialClassId?: string;
}

export default function TeacherAttendanceView({ classes, initialClassId }: Props) {
    const defaultClassId =
        (initialClassId && classes.some((c) => c.subjectAssignmentId === initialClassId)
            ? initialClassId
            : classes[0]?.subjectAssignmentId) ?? "";

    const [selectedClassId, setSelectedClassId] = useState<string>(defaultClassId);
    const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [saving, setSaving] = useState<boolean>(false);
    const [isSaved, setIsSaved] = useState<boolean>(false);
    const [students, setStudents] = useState<AttendanceSheetStudent[]>([]);
    const [recentDates, setRecentDates] = useState<Array<{ date: string; count: number }>>([]);

    const selectedClass = useMemo(
        () => classes.find((c) => c.subjectAssignmentId === selectedClassId),
        [classes, selectedClassId]
    );

    const loadSheet = useCallback(async (classId: string, targetDate: string) => {
        if (!classId) return;
        setLoading(true);
        const sheet = await getTeacherAttendanceSheet(classId, targetDate);
        setLoading(false);
        if (!sheet) {
            toast.error("Failed to load attendance sheet");
            return;
        }
        setStudents(sheet.students);
        setIsSaved(sheet.isSaved);
        setRecentDates(sheet.recentDates);
    }, []);

    useEffect(() => {
        if (!selectedClassId || !date) return;
        let active = true;
        Promise.resolve().then(() => {
            if (active) {
                loadSheet(selectedClassId, date);
            }
        });
        return () => {
            active = false;
        };
    }, [selectedClassId, date, loadSheet]);

    const filteredStudents = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return students;
        return students.filter(
            (s) =>
                s.name.toLowerCase().includes(q) ||
                (s.roll ?? "").toLowerCase().includes(q) ||
                (s.registrationNo ?? "").toLowerCase().includes(q)
        );
    }, [students, searchQuery]);

    const stats = useMemo(() => {
        let present = 0;
        let absent = 0;
        let late = 0;
        for (const s of students) {
            if (s.status === "PRESENT") present += 1;
            else if (s.status === "ABSENT") absent += 1;
            else late += 1;
        }
        const total = students.length;
        const rate = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
        return { total, present, absent, late, rate };
    }, [students]);

    const updateStudentStatus = (studentId: string, status: AttendanceStatus) => {
        setStudents((prev) =>
            prev.map((s) => (s.id === studentId ? { ...s, status } : s))
        );
    };

    const updateStudentRemarks = (studentId: string, remarks: string) => {
        setStudents((prev) =>
            prev.map((s) => (s.id === studentId ? { ...s, remarks } : s))
        );
    };

    const markAll = (status: AttendanceStatus) => {
        setStudents((prev) => prev.map((s) => ({ ...s, status })));
        toast.success(`Marked all ${students.length} students as ${status.toLowerCase()}`);
    };

    const handleSave = async () => {
        if (!selectedClassId || students.length === 0) return;
        setSaving(true);
        const res = await saveTeacherAttendance({
            subjectAssignmentId: selectedClassId,
            date,
            records: students.map((s) => ({
                studentId: s.id,
                status: s.status,
                remarks: s.remarks || undefined,
            })),
        });
        setSaving(false);

        if (res.success) {
            toast.success(res.message);
            setIsSaved(true);
            loadSheet(selectedClassId, date);
        } else {
            toast.error(res.message);
        }
    };

    const exportCsv = () => {
        if (!selectedClass || students.length === 0) return;
        const headers = ["Roll", "Name", "Registration No", "Date", "Status", "Remarks"];
        const rows = students.map((s) => [
            s.roll ?? "",
            `"${s.name.replace(/"/g, '""')}"`,
            s.registrationNo ?? "",
            date,
            s.status,
            `"${(s.remarks ?? "").replace(/"/g, '""')}"`,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `attendance_${selectedClass.subject.code}_${date}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    if (classes.length === 0) {
        return (
            <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center">
                    <ClipboardCheck className="h-10 w-10 text-muted-foreground mb-3" />
                    <h3 className="font-semibold text-base">No Assigned Classes</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-md">
                        You need at least one assigned subject to record student attendance.
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <ClipboardCheck className="h-4 w-4 text-primary" />
                        <span>CLASSROOM ACTIVITIES</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Student Attendance
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Record, update, and export daily roll-call for your assigned classes.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={exportCsv} disabled={students.length === 0} className="gap-1.5">
                        <Download className="h-4 w-4" />
                        Export CSV
                    </Button>
                    <Button onClick={handleSave} disabled={saving || loading || students.length === 0} className="gap-1.5">
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        Save Attendance
                    </Button>
                </div>
            </div>

            {/* Class & Date Selector */}
            <Card>
                <CardContent className="p-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2 space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">
                                Select Class / Subject
                            </label>
                            <Select
                                value={selectedClassId}
                                onValueChange={(v) => v && setSelectedClassId(v)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Choose a class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {classes.map((cls) => (
                                        <SelectItem key={cls.subjectAssignmentId} value={cls.subjectAssignmentId}>
                                            [{cls.subject.code}] {cls.subject.name} — {cls.semester.name} ({cls.department.code})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                Session Date
                            </label>
                            <Input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                    </div>

                    {recentDates.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t text-xs">
                            <span className="text-muted-foreground font-medium">Recent saved dates:</span>
                            {recentDates.map((d) => (
                                <Button
                                    key={d.date}
                                    type="button"
                                    variant={d.date === date ? "default" : "outline"}
                                    size="sm"
                                    className="h-7 text-xs px-2.5"
                                    onClick={() => setDate(d.date)}
                                >
                                    {d.date} ({d.count})
                                </Button>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Live Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Total</p>
                            <p className="text-2xl font-bold">{stats.total}</p>
                        </div>
                        <Users className="h-5 w-5 text-muted-foreground" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Present</p>
                            <p className="text-2xl font-bold text-emerald-600">{stats.present}</p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Absent</p>
                            <p className="text-2xl font-bold text-rose-600">{stats.absent}</p>
                        </div>
                        <XCircle className="h-5 w-5 text-rose-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Late</p>
                            <p className="text-2xl font-bold text-amber-600">{stats.late}</p>
                        </div>
                        <Clock className="h-5 w-5 text-amber-600" />
                    </CardContent>
                </Card>
                <Card className="col-span-2 sm:col-span-1">
                    <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground">Attendance Rate</p>
                        <p className="text-2xl font-bold text-primary">{stats.rate}%</p>
                    </CardContent>
                </Card>
            </div>

            {/* Attendance Sheet */}
            <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">Roll-Call Sheet</CardTitle>
                            <Badge variant={isSaved ? "default" : "outline"} className="text-xs">
                                {isSaved ? "Saved in Database" : "Not Saved Yet"}
                            </Badge>
                        </div>
                        <CardDescription>
                            {selectedClass
                                ? `${selectedClass.subject.name} • ${selectedClass.semester.name} • ${date}`
                                : ""}
                        </CardDescription>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="relative w-full sm:w-60">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search roll or name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 h-9"
                            />
                        </div>
                        <Button variant="outline" size="sm" onClick={() => markAll("PRESENT")}>
                            All Present
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => markAll("ABSENT")}>
                            All Absent
                        </Button>
                    </div>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <div className="flex items-center justify-center py-14">
                            <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        </div>
                    ) : (
                        <div className="border rounded-lg overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[100px]">Roll</TableHead>
                                        <TableHead>Student Name</TableHead>
                                        <TableHead className="hidden md:table-cell">Reg. No</TableHead>
                                        <TableHead className="w-[260px]">Status</TableHead>
                                        <TableHead className="hidden sm:table-cell">Remarks</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                                No students found for this class.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredStudents.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell className="font-mono font-semibold">
                                                    {student.roll ?? "—"}
                                                </TableCell>
                                                <TableCell className="font-medium">
                                                    {student.name}
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">
                                                    {student.registrationNo ?? "—"}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-1.5">
                                                        {(["PRESENT", "ABSENT", "LATE"] as AttendanceStatus[]).map((status) => {
                                                            const active = student.status === status;
                                                            const activeClass =
                                                                status === "PRESENT"
                                                                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                                                    : status === "ABSENT"
                                                                    ? "bg-rose-600 text-white hover:bg-rose-700"
                                                                    : "bg-amber-500 text-white hover:bg-amber-600";
                                                            return (
                                                                <Button
                                                                    key={status}
                                                                    type="button"
                                                                    size="sm"
                                                                    variant={active ? "default" : "outline"}
                                                                    className={`h-7 px-2.5 text-xs ${active ? activeClass : ""}`}
                                                                    onClick={() => updateStudentStatus(student.id, status)}
                                                                >
                                                                    {status === "PRESENT"
                                                                        ? "Present"
                                                                        : status === "ABSENT"
                                                                        ? "Absent"
                                                                        : "Late"}
                                                                </Button>
                                                            );
                                                        })}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="hidden sm:table-cell">
                                                    <Input
                                                        placeholder="Optional note..."
                                                        value={student.remarks}
                                                        onChange={(e) =>
                                                            updateStudentRemarks(student.id, e.target.value)
                                                        }
                                                        className="h-8 text-xs"
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
