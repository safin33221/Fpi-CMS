"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import {
    Award,
    Download,
    Loader2,
    PenSquare,
    Save,
    Search,
    TrendingUp,
    Users,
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
    getTeacherMarksSheet,
    saveTeacherMarks,
} from "@/services/teacher/teacherDashboard";
import {
    ExamType,
    MarksSheetStudent,
    TeacherClassItem,
} from "@/types/teacher-dashboard";

interface Props {
    classes: TeacherClassItem[];
    initialClassId?: string;
}

const EXAM_TYPES: Array<{ value: ExamType; label: string }> = [
    { value: "CLASS_TEST", label: "Class Test" },
    { value: "MID_TERM", label: "Mid-Term Exam" },
    { value: "FINAL", label: "Final Exam" },
    { value: "PRACTICAL", label: "Practical Assessment" },
    { value: "ASSIGNMENT", label: "Assignment / Lab" },
];

const getGrade = (score: number, maxMarks: number) => {
    const pct = maxMarks > 0 ? (score / maxMarks) * 100 : score;
    if (pct >= 80) return { label: "A+", cls: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20" };
    if (pct >= 75) return { label: "A", cls: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20" };
    if (pct >= 70) return { label: "A-", cls: "bg-blue-500/10 text-blue-700 border-blue-500/20" };
    if (pct >= 65) return { label: "B+", cls: "bg-blue-500/10 text-blue-700 border-blue-500/20" };
    if (pct >= 60) return { label: "B", cls: "bg-indigo-500/10 text-indigo-700 border-indigo-500/20" };
    if (pct >= 50) return { label: "C", cls: "bg-amber-500/10 text-amber-700 border-amber-500/20" };
    if (pct >= 40) return { label: "D", cls: "bg-orange-500/10 text-orange-700 border-orange-500/20" };
    return { label: "F", cls: "bg-rose-500/10 text-rose-700 border-rose-500/20" };
};

export default function TeacherMarksView({ classes, initialClassId }: Props) {
    const defaultClassId =
        (initialClassId && classes.some((c) => c.subjectAssignmentId === initialClassId)
            ? initialClassId
            : classes[0]?.subjectAssignmentId) ?? "";

    const [selectedClassId, setSelectedClassId] = useState<string>(defaultClassId);
    const [examType, setExamType] = useState<ExamType>("MID_TERM");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [saving, setSaving] = useState<boolean>(false);
    const [isSaved, setIsSaved] = useState<boolean>(false);
    const [students, setStudents] = useState<MarksSheetStudent[]>([]);

    const selectedClass = useMemo(
        () => classes.find((c) => c.subjectAssignmentId === selectedClassId),
        [classes, selectedClassId]
    );

    const maxTotalMarks = selectedClass?.subject.totalMarks ?? 100;

    const loadSheet = useCallback(async (classId: string, type: ExamType) => {
        if (!classId) return;
        setLoading(true);
        const sheet = await getTeacherMarksSheet(classId, type);
        setLoading(false);
        if (!sheet) {
            toast.error("Failed to load marks sheet");
            return;
        }
        setStudents(sheet.students);
        setIsSaved(sheet.isSaved);
    }, []);

    useEffect(() => {
        if (!selectedClassId || !examType) return;
        let active = true;
        Promise.resolve().then(() => {
            if (active) {
                loadSheet(selectedClassId, examType);
            }
        });
        return () => {
            active = false;
        };
    }, [selectedClassId, examType, loadSheet]);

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
        if (students.length === 0) {
            return { total: 0, average: 0, highest: 0, passRate: 0 };
        }
        let sum = 0;
        let highest = 0;
        let passed = 0;
        const passThreshold = maxTotalMarks * 0.4;
        for (const s of students) {
            sum += s.totalMarks;
            if (s.totalMarks > highest) highest = s.totalMarks;
            if (s.totalMarks >= passThreshold) passed += 1;
        }
        return {
            total: students.length,
            average: Math.round((sum / students.length) * 10) / 10,
            highest,
            passRate: Math.round((passed / students.length) * 100),
        };
    }, [students, maxTotalMarks]);

    const updateMarksField = (
        studentId: string,
        field: "theoryMarks" | "practicalMarks",
        rawValue: string
    ) => {
        const num = Math.max(0, Number(rawValue) || 0);
        setStudents((prev) =>
            prev.map((s) => {
                if (s.id !== studentId) return s;
                const theoryMarks = field === "theoryMarks" ? num : s.theoryMarks;
                const practicalMarks = field === "practicalMarks" ? num : s.practicalMarks;
                return {
                    ...s,
                    theoryMarks,
                    practicalMarks,
                    totalMarks: theoryMarks + practicalMarks,
                };
            })
        );
    };

    const updateRemarks = (studentId: string, remarks: string) => {
        setStudents((prev) =>
            prev.map((s) => (s.id === studentId ? { ...s, remarks } : s))
        );
    };

    const handleSave = async () => {
        if (!selectedClassId || students.length === 0) return;
        setSaving(true);
        const res = await saveTeacherMarks({
            subjectAssignmentId: selectedClassId,
            examType,
            entries: students.map((s) => ({
                studentId: s.id,
                theoryMarks: s.theoryMarks,
                practicalMarks: s.practicalMarks,
                remarks: s.remarks || undefined,
            })),
        });
        setSaving(false);

        if (res.success) {
            toast.success(res.message);
            setIsSaved(true);
            loadSheet(selectedClassId, examType);
        } else {
            toast.error(res.message);
        }
    };

    const exportCsv = () => {
        if (!selectedClass || students.length === 0) return;
        const headers = [
            "Roll",
            "Name",
            "Registration No",
            "Exam Type",
            "Theory",
            "Practical",
            "Total",
            "Grade",
            "Remarks",
        ];
        const rows = students.map((s) => [
            s.roll ?? "",
            `"${s.name.replace(/"/g, '""')}"`,
            s.registrationNo ?? "",
            examType,
            s.theoryMarks,
            s.practicalMarks,
            s.totalMarks,
            getGrade(s.totalMarks, maxTotalMarks).label,
            `"${(s.remarks ?? "").replace(/"/g, '""')}"`,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `marks_${selectedClass.subject.code}_${examType}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    if (classes.length === 0) {
        return (
            <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center">
                    <PenSquare className="h-10 w-10 text-muted-foreground mb-3" />
                    <h3 className="font-semibold text-base">No Assigned Classes</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-md">
                        You need at least one assigned subject to enter student marks.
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
                        <PenSquare className="h-4 w-4 text-primary" />
                        <span>CLASSROOM ACTIVITIES</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Marks Entry & Grading
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Enter theory and practical marks, auto-calculate totals & grades, and export mark sheets.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={exportCsv} disabled={students.length === 0} className="gap-1.5">
                        <Download className="h-4 w-4" />
                        Export CSV
                    </Button>
                    <Button onClick={handleSave} disabled={saving || loading || students.length === 0} className="gap-1.5">
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        Save Marks
                    </Button>
                </div>
            </div>

            {/* Class & Exam Selector */}
            <Card>
                <CardContent className="p-4">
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
                            <label className="text-xs font-medium text-muted-foreground">
                                Assessment / Exam Type
                            </label>
                            <Select value={examType} onValueChange={(v) => setExamType(v as ExamType)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {EXAM_TYPES.map((t) => (
                                        <SelectItem key={t.value} value={t.value}>
                                            {t.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {selectedClass && (
                        <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t text-xs text-muted-foreground">
                            <span>Subject Marks Distribution:</span>
                            <Badge variant="outline">
                                Theory Max: {selectedClass.subject.theoryMarks ?? "N/A"}
                            </Badge>
                            <Badge variant="outline">
                                Practical Max: {selectedClass.subject.practicalMarks ?? "N/A"}
                            </Badge>
                            <Badge variant="secondary">
                                Total Max: {maxTotalMarks}
                            </Badge>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Students</p>
                            <p className="text-2xl font-bold">{stats.total}</p>
                        </div>
                        <Users className="h-5 w-5 text-muted-foreground" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Average Score</p>
                            <p className="text-2xl font-bold text-primary">{stats.average}</p>
                        </div>
                        <TrendingUp className="h-5 w-5 text-primary" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Highest Score</p>
                            <p className="text-2xl font-bold text-emerald-600">{stats.highest}</p>
                        </div>
                        <Award className="h-5 w-5 text-emerald-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground">Pass Rate (≥40%)</p>
                        <p className="text-2xl font-bold">{stats.passRate}%</p>
                    </CardContent>
                </Card>
            </div>

            {/* Marks Table */}
            <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">Marks Sheet</CardTitle>
                            <Badge variant={isSaved ? "default" : "outline"} className="text-xs">
                                {isSaved ? "Saved in Database" : "Not Saved Yet"}
                            </Badge>
                        </div>
                        <CardDescription>
                            {selectedClass
                                ? `${selectedClass.subject.name} • ${EXAM_TYPES.find((t) => t.value === examType)?.label}`
                                : ""}
                        </CardDescription>
                    </div>

                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search roll or name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 h-9"
                        />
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
                                        <TableHead className="w-[120px]">Theory</TableHead>
                                        <TableHead className="w-[120px]">Practical</TableHead>
                                        <TableHead className="w-[90px]">Total</TableHead>
                                        <TableHead className="w-[80px]">Grade</TableHead>
                                        <TableHead className="hidden md:table-cell">Remarks</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                                                No students found for this class.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredStudents.map((student) => {
                                            const grade = getGrade(student.totalMarks, maxTotalMarks);
                                            return (
                                                <TableRow key={student.id}>
                                                    <TableCell className="font-mono font-semibold">
                                                        {student.roll ?? "—"}
                                                    </TableCell>
                                                    <TableCell>
                                                        <p className="font-medium">{student.name}</p>
                                                        <p className="text-xs text-muted-foreground font-mono">
                                                            {student.registrationNo ?? ""}
                                                        </p>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Input
                                                            type="number"
                                                            min={0}
                                                            step="0.5"
                                                            value={student.theoryMarks}
                                                            onChange={(e) =>
                                                                updateMarksField(
                                                                    student.id,
                                                                    "theoryMarks",
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="h-8 w-24"
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Input
                                                            type="number"
                                                            min={0}
                                                            step="0.5"
                                                            value={student.practicalMarks}
                                                            onChange={(e) =>
                                                                updateMarksField(
                                                                    student.id,
                                                                    "practicalMarks",
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="h-8 w-24"
                                                        />
                                                    </TableCell>
                                                    <TableCell className="font-bold">
                                                        {student.totalMarks}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge className={grade.cls}>{grade.label}</Badge>
                                                    </TableCell>
                                                    <TableCell className="hidden md:table-cell">
                                                        <Input
                                                            placeholder="Optional note..."
                                                            value={student.remarks}
                                                            onChange={(e) =>
                                                                updateRemarks(student.id, e.target.value)
                                                            }
                                                            className="h-8 text-xs"
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })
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
