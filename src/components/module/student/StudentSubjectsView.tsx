"use client";

import { useMemo, useState } from "react";
import {
    BookOpen,
    CalendarDays,
    ClipboardCheck,
    Clock,
    Mail,
    MapPin,
    Search,
    User,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { StudentSubjectItem } from "@/types/student-dashboard";

interface Props {
    subjects: StudentSubjectItem[];
}

export default function StudentSubjectsView({ subjects }: Props) {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredSubjects = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return subjects;
        return subjects.filter(
            (s) =>
                s.subject.name.toLowerCase().includes(q) ||
                s.subject.code.toLowerCase().includes(q) ||
                s.teachers.some((t) => t.name.toLowerCase().includes(q))
        );
    }, [subjects, searchQuery]);

    const totalCredits = useMemo(
        () => subjects.reduce((acc, s) => acc + (s.subject.credit ?? 0), 0),
        [subjects]
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <BookOpen className="h-4 w-4 text-primary" />
                        <span>ACADEMIC PORTAL</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        My Enrolled Subjects
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        View your semester curriculum, assigned instructors, marks distribution, and class schedules.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                        {subjects.length} Subjects
                    </Badge>
                    <Badge variant="outline" className="text-sm px-3 py-1">
                        {totalCredits} Total Credits
                    </Badge>
                </div>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search subject code, title, or instructor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                />
            </div>

            {/* Subjects Grid */}
            {filteredSubjects.length === 0 ? (
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-14 text-center">
                        <BookOpen className="h-10 w-10 text-muted-foreground mb-3" />
                        <h3 className="font-semibold text-base">No Subjects Found</h3>
                        <p className="text-sm text-muted-foreground mt-1 max-w-md">
                            {subjects.length === 0
                                ? "No subjects have been assigned to your department and semester yet."
                                : "No subjects match your search query."}
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filteredSubjects.map((item) => (
                        <Card key={item.subjectAssignmentId} className="flex flex-col justify-between hover:shadow-md transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between gap-2">
                                    <Badge variant="outline" className="font-mono text-xs">
                                        {item.subject.code}
                                    </Badge>
                                    {item.subject.credit !== null && (
                                        <Badge variant="secondary" className="text-xs">
                                            {item.subject.credit} Credits
                                        </Badge>
                                    )}
                                </div>
                                <CardTitle className="text-lg mt-2 leading-snug">
                                    {item.subject.name}
                                </CardTitle>
                                <CardDescription>
                                    {item.department.name} • {item.semester.name}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                {/* Marks Distribution */}
                                <div className="flex flex-wrap gap-2 text-xs">
                                    {item.subject.theoryMarks !== null && (
                                        <Badge variant="outline">Theory: {item.subject.theoryMarks}</Badge>
                                    )}
                                    {item.subject.practicalMarks !== null && (
                                        <Badge variant="outline">Practical: {item.subject.practicalMarks}</Badge>
                                    )}
                                    {item.subject.totalMarks !== null && (
                                        <Badge variant="outline">Total: {item.subject.totalMarks}</Badge>
                                    )}
                                </div>

                                {/* Attendance & Latest Mark */}
                                <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/50 p-2.5 text-center">
                                    <div>
                                        <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                                            <ClipboardCheck className="h-3 w-3" />
                                            Attendance
                                        </p>
                                        <p className="text-sm font-bold mt-0.5">
                                            {item.attendanceSummary.rate !== null
                                                ? `${item.attendanceSummary.rate}%`
                                                : "—"}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground">Latest Mark</p>
                                        <p className="text-sm font-bold mt-0.5">
                                            {item.latestMark ? item.latestMark.totalMarks : "—"}
                                        </p>
                                    </div>
                                </div>

                                {/* Instructors */}
                                <div className="space-y-1.5 pt-2 border-t">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Course Instructor(s)
                                    </p>
                                    {item.teachers.length === 0 ? (
                                        <p className="text-xs text-muted-foreground italic">
                                            Not assigned yet
                                        </p>
                                    ) : (
                                        item.teachers.map((t) => (
                                            <div key={t.id} className="text-xs space-y-0.5">
                                                <p className="font-medium flex items-center gap-1.5">
                                                    <User className="h-3.5 w-3.5 text-primary" />
                                                    {t.name}
                                                    <span className="text-muted-foreground font-normal">
                                                        ({t.designation})
                                                    </span>
                                                </p>
                                                <p className="text-muted-foreground flex items-center gap-1.5 pl-5">
                                                    <Mail className="h-3 w-3" />
                                                    {t.email}
                                                </p>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* Routine */}
                                {item.routines.length > 0 && (
                                    <div className="space-y-1.5 pt-2 border-t">
                                        <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                                            <CalendarDays className="h-3.5 w-3.5" />
                                            Class Schedule
                                        </p>
                                        <div className="space-y-1">
                                            {item.routines.slice(0, 3).map((r) => (
                                                <div
                                                    key={r.id}
                                                    className="flex items-center justify-between text-xs border rounded-md px-2.5 py-1.5"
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
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
