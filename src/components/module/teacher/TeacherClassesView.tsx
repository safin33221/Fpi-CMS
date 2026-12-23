"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    BookOpen,
    CalendarDays,
    ClipboardCheck,
    Clock,
    Download,
    GraduationCap,
    Loader2,
    MapPin,
    PenSquare,
    Presentation,
    Search,
    Users,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { getTeacherClassStudents } from "@/services/teacher/teacherDashboard";
import { ClassStudentsResponse, TeacherClassItem } from "@/types/teacher-dashboard";

interface Props {
    classes: TeacherClassItem[];
}

export default function TeacherClassesView({ classes }: Props) {
    const [searchQuery, setSearchQuery] = useState("");
    const [semesterFilter, setSemesterFilter] = useState<string>("ALL");
    const [rosterOpen, setRosterOpen] = useState(false);
    const [rosterLoading, setRosterLoading] = useState(false);
    const [rosterData, setRosterData] = useState<ClassStudentsResponse | null>(null);
    const [rosterSearch, setRosterSearch] = useState("");

    const semesterOptions = useMemo(() => {
        const map = new Map<string, { id: string; name: string; number: number }>();
        for (const cls of classes) {
            map.set(cls.semester.id, cls.semester);
        }
        return Array.from(map.values()).sort((a, b) => a.number - b.number);
    }, [classes]);

    const filteredClasses = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return classes.filter((cls) => {
            const matchesSemester =
                semesterFilter === "ALL" || cls.semester.id === semesterFilter;
            const matchesQuery =
                !q ||
                cls.subject.name.toLowerCase().includes(q) ||
                cls.subject.code.toLowerCase().includes(q) ||
                cls.department.name.toLowerCase().includes(q);
            return matchesSemester && matchesQuery;
        });
    }, [classes, searchQuery, semesterFilter]);

    const openRoster = async (subjectAssignmentId: string) => {
        setRosterOpen(true);
        setRosterLoading(true);
        setRosterSearch("");
        setRosterData(null);

        const res = await getTeacherClassStudents(subjectAssignmentId);
        setRosterLoading(false);
        if (!res) {
            toast.error("Failed to load class student roster");
            return;
        }
        setRosterData(res);
    };

    const filteredRosterStudents = useMemo(() => {
        if (!rosterData) return [];
        const q = rosterSearch.toLowerCase().trim();
        if (!q) return rosterData.students;
        return rosterData.students.filter(
            (s) =>
                s.name.toLowerCase().includes(q) ||
                (s.roll ?? "").toLowerCase().includes(q) ||
                (s.registrationNo ?? "").toLowerCase().includes(q)
        );
    }, [rosterData, rosterSearch]);

    const exportRosterCsv = () => {
        if (!rosterData) return;
        const headers = ["Roll", "Name", "Registration No", "Session", "Batch", "Phone", "Status"];
        const rows = filteredRosterStudents.map((s) => [
            s.roll ?? "",
            `"${s.name.replace(/"/g, '""')}"`,
            s.registrationNo ?? "",
            s.session ?? "",
            s.batch ?? "",
            s.phone ?? "",
            s.status,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${rosterData.subjectAssignment.subject.code}_students.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <Presentation className="h-4 w-4 text-primary" />
                        <span>TEACHER WORKSPACE</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        My Classes & Subjects
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Manage your assigned courses, view enrolled student rosters, and jump to attendance or marks.
                    </p>
                </div>

                <Badge variant="secondary" className="self-start sm:self-auto text-sm px-3 py-1">
                    {classes.length} Assigned {classes.length === 1 ? "Class" : "Classes"}
                </Badge>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by subject name, code, or department..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <Select
                    value={semesterFilter}
                    onValueChange={(v) => v && setSemesterFilter(v)}
                >
                    <SelectTrigger className="w-full sm:w-[220px]">
                        <SelectValue placeholder="Filter by semester" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All Semesters</SelectItem>
                        {semesterOptions.map((sem) => (
                            <SelectItem key={sem.id} value={sem.id}>
                                {sem.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Classes Grid */}
            {filteredClasses.length === 0 ? (
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-14 text-center">
                        <BookOpen className="h-10 w-10 text-muted-foreground mb-3" />
                        <h3 className="font-semibold text-base">No Classes Found</h3>
                        <p className="text-sm text-muted-foreground mt-1 max-w-md">
                            {classes.length === 0
                                ? "You do not have any subjects assigned yet. Contact your Department Head to assign subjects."
                                : "No classes match your current search or semester filter."}
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filteredClasses.map((cls) => (
                        <Card key={cls.subjectAssignmentId} className="flex flex-col justify-between hover:shadow-md transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between gap-2">
                                    <Badge variant="outline" className="font-mono text-xs">
                                        {cls.subject.code}
                                    </Badge>
                                    <Badge variant="secondary" className="text-xs">
                                        {cls.semester.name}
                                    </Badge>
                                </div>
                                <CardTitle className="text-lg mt-2 leading-snug">
                                    {cls.subject.name}
                                </CardTitle>
                                <CardDescription>
                                    {cls.department.name} ({cls.department.code})
                                    {cls.academicSession ? ` • ${cls.academicSession.name}` : ""}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                                <div className="space-y-3">
                                    {/* Metrics row */}
                                    <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-2.5 text-center">
                                        <div>
                                            <p className="text-[11px] text-muted-foreground">Students</p>
                                            <p className="text-sm font-bold">{cls.studentCount}</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] text-muted-foreground">Attendance</p>
                                            <p className="text-sm font-bold">{cls.attendanceSessionsCount} days</p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] text-muted-foreground">Marks</p>
                                            <p className="text-sm font-bold">{cls.marksEntriesCount}</p>
                                        </div>
                                    </div>

                                    {/* Marks structure */}
                                    {(cls.subject.credit || cls.subject.totalMarks) && (
                                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                            {cls.subject.credit !== null && (
                                                <Badge variant="outline" className="text-[11px]">
                                                    Credit: {cls.subject.credit}
                                                </Badge>
                                            )}
                                            {cls.subject.theoryMarks !== null && (
                                                <Badge variant="outline" className="text-[11px]">
                                                    Theory: {cls.subject.theoryMarks}
                                                </Badge>
                                            )}
                                            {cls.subject.practicalMarks !== null && (
                                                <Badge variant="outline" className="text-[11px]">
                                                    Practical: {cls.subject.practicalMarks}
                                                </Badge>
                                            )}
                                            {cls.subject.totalMarks !== null && (
                                                <Badge variant="outline" className="text-[11px]">
                                                    Total: {cls.subject.totalMarks}
                                                </Badge>
                                            )}
                                        </div>
                                    )}

                                    {/* Routine slots */}
                                    {cls.routines.length > 0 && (
                                        <div className="space-y-1.5 pt-1 border-t">
                                            <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                                                <CalendarDays className="h-3.5 w-3.5" />
                                                Weekly Schedule
                                            </p>
                                            <div className="space-y-1">
                                                {cls.routines.slice(0, 3).map((r) => (
                                                    <div
                                                        key={r.id}
                                                        className="flex items-center justify-between text-xs bg-background border rounded-md px-2.5 py-1.5"
                                                    >
                                                        <span className="font-medium flex items-center gap-1">
                                                            <Clock className="h-3 w-3 text-primary" />
                                                            {r.day.slice(0, 3)} {r.startTime}-{r.endTime}
                                                        </span>
                                                        <span className="text-muted-foreground flex items-center gap-1">
                                                            <MapPin className="h-3 w-3" />
                                                            {r.roomCode}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="pt-2 border-t flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="flex-1 gap-1.5"
                                        onClick={() => openRoster(cls.subjectAssignmentId)}
                                    >
                                        <Users className="h-3.5 w-3.5" />
                                        Roster
                                    </Button>
                                    <Link
                                        href={`/teacher/dashboard/attendance?classId=${cls.subjectAssignmentId}`}
                                        className={buttonVariants({
                                            variant: "default",
                                            size: "sm",
                                            className: "flex-1 gap-1.5",
                                        })}
                                    >
                                        <ClipboardCheck className="h-3.5 w-3.5" />
                                        Attendance
                                    </Link>
                                    <Link
                                        href={`/teacher/dashboard/marks?classId=${cls.subjectAssignmentId}`}
                                        className={buttonVariants({
                                            variant: "secondary",
                                            size: "sm",
                                            className: "flex-1 gap-1.5",
                                        })}
                                    >
                                        <PenSquare className="h-3.5 w-3.5" />
                                        Marks
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Student Roster Dialog */}
            <Dialog open={rosterOpen} onOpenChange={setRosterOpen}>
                <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            {rosterData
                                ? `${rosterData.subjectAssignment.subject.code} — ${rosterData.subjectAssignment.subject.name}`
                                : "Class Student Roster"}
                        </DialogTitle>
                        <DialogDescription>
                            {rosterData
                                ? `${rosterData.subjectAssignment.department.name} • ${rosterData.subjectAssignment.semester.name} • ${rosterData.students.length} enrolled students`
                                : "Loading enrolled students..."}
                        </DialogDescription>
                    </DialogHeader>

                    {rosterLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        </div>
                    ) : rosterData ? (
                        <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
                            <div className="flex flex-col sm:flex-row gap-2 justify-between">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search student by name, roll, or registration no..."
                                        value={rosterSearch}
                                        onChange={(e) => setRosterSearch(e.target.value)}
                                        className="pl-9"
                                    />
                                </div>
                                <Button variant="outline" size="sm" onClick={exportRosterCsv} className="gap-1.5">
                                    <Download className="h-4 w-4" />
                                    Export CSV
                                </Button>
                            </div>

                            <div className="border rounded-lg overflow-auto flex-1">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Roll</TableHead>
                                            <TableHead>Student Name</TableHead>
                                            <TableHead>Reg. No</TableHead>
                                            <TableHead>Session</TableHead>
                                            <TableHead>Phone</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredRosterStudents.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                                    No students found in this cohort.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            filteredRosterStudents.map((student) => (
                                                <TableRow key={student.id}>
                                                    <TableCell className="font-mono font-medium">
                                                        {student.roll ?? "—"}
                                                    </TableCell>
                                                    <TableCell className="font-medium">
                                                        {student.name}
                                                    </TableCell>
                                                    <TableCell className="font-mono text-xs">
                                                        {student.registrationNo ?? "—"}
                                                    </TableCell>
                                                    <TableCell>{student.session ?? "—"}</TableCell>
                                                    <TableCell>{student.phone ?? "—"}</TableCell>
                                                    <TableCell>
                                                        <Badge variant="outline" className="text-xs">
                                                            {student.status}
                                                        </Badge>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    ) : null}
                </DialogContent>
            </Dialog>
        </div>
    );
}
