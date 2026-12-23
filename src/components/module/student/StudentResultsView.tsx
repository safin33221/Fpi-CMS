"use client";

import { useMemo, useState } from "react";
import {
    AlertTriangle,
    Award,
    CheckCircle2,
    Download,
    Search,
    TrendingUp,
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
import { StudentResultsData } from "@/types/student-dashboard";

interface Props {
    data: StudentResultsData | null;
}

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

export default function StudentResultsView({ data }: Props) {
    const [examFilter, setExamFilter] = useState<string>("ALL");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const filteredResults = useMemo(() => {
        if (!data) return [];
        const q = searchQuery.toLowerCase().trim();
        return data.results.filter((r) => {
            const matchesExam = examFilter === "ALL" || r.examType === examFilter;
            const matchesQuery =
                !q ||
                r.subjectName.toLowerCase().includes(q) ||
                r.subjectCode.toLowerCase().includes(q);
            return matchesExam && matchesQuery;
        });
    }, [data, examFilter, searchQuery]);

    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-2">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Results</h2>
                    <p className="text-sm text-muted-foreground">
                        Could not fetch your exam marks and results from the server.
                    </p>
                </CardContent>
            </Card>
        );
    }

    const { student, summary } = data;

    const exportCsv = () => {
        const headers = [
            "Subject Code",
            "Subject Name",
            "Exam Type",
            "Theory",
            "Practical",
            "Total",
            "Max Marks",
            "Grade",
        ];
        const rows = filteredResults.map((r) => [
            r.subjectCode,
            `"${r.subjectName.replace(/"/g, '""')}"`,
            r.examType,
            r.theoryMarks,
            r.practicalMarks,
            r.totalMarks,
            r.maxTotalMarks,
            getGrade(r.totalMarks, r.maxTotalMarks).label,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `results_${student.roll ?? "student"}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <Award className="h-4 w-4 text-primary" />
                        <span>RECORDS & FINANCE</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Academic Results & Marksheet
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        {student.name} • {student.departmentName} • {student.semesterName}
                    </p>
                </div>

                <Button variant="outline" size="sm" onClick={exportCsv} disabled={filteredResults.length === 0} className="gap-1.5">
                    <Download className="h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Assessments</p>
                            <p className="text-2xl font-bold">{summary.totalAssessments}</p>
                        </div>
                        <Award className="h-5 w-5 text-muted-foreground" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Average Score</p>
                            <p className="text-2xl font-bold text-primary">{summary.avgPercentage}%</p>
                        </div>
                        <TrendingUp className="h-5 w-5 text-primary" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Highest Score</p>
                            <p className="text-2xl font-bold text-emerald-600">{summary.highestPercentage}%</p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground">Pass Rate</p>
                        <p className="text-2xl font-bold">{summary.passRate}%</p>
                    </CardContent>
                </Card>
            </div>

            {/* Results Table */}
            <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
                    <div>
                        <CardTitle className="text-lg">Published Marks</CardTitle>
                        <CardDescription>Subject-wise theory, practical, and total scores</CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="relative w-full sm:w-56">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search subject..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 h-9"
                            />
                        </div>
                        <Select
                            value={examFilter}
                            onValueChange={(v) => v && setExamFilter(v)}
                        >
                            <SelectTrigger className="w-[170px] h-9">
                                <SelectValue placeholder="All Exams" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">All Exam Types</SelectItem>
                                <SelectItem value="CLASS_TEST">Class Test</SelectItem>
                                <SelectItem value="MID_TERM">Mid-Term Exam</SelectItem>
                                <SelectItem value="FINAL">Final Exam</SelectItem>
                                <SelectItem value="PRACTICAL">Practical</SelectItem>
                                <SelectItem value="ASSIGNMENT">Assignment</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="border rounded-lg overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Exam Type</TableHead>
                                    <TableHead>Theory</TableHead>
                                    <TableHead>Practical</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Grade</TableHead>
                                    <TableHead className="hidden md:table-cell">Instructor</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredResults.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                                            No exam marks published yet.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredResults.map((res) => {
                                        const grade = getGrade(res.totalMarks, res.maxTotalMarks);
                                        return (
                                            <TableRow key={res.id}>
                                                <TableCell>
                                                    <span className="font-mono text-xs text-muted-foreground mr-1.5">
                                                        [{res.subjectCode}]
                                                    </span>
                                                    <span className="font-medium">{res.subjectName}</span>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="text-xs">
                                                        {res.examType.replace("_", " ")}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>{res.theoryMarks}</TableCell>
                                                <TableCell>{res.practicalMarks}</TableCell>
                                                <TableCell className="font-bold">
                                                    {res.totalMarks} / {res.maxTotalMarks}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={grade.cls}>{grade.label}</Badge>
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                                                    {res.teacherName}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
