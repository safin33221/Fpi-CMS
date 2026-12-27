"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "react-hot-toast";
import {
    ArrowUpCircle,
    Search,
    CheckSquare,
    Loader2,
    ArrowRight,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import RefreshButton from "@/components/shared/RefreshButton";
import { promoteStudentsAction } from "@/services/registrar/registrarDashboard";
import { IDepartment } from "@/types/department";
import { ISemester } from "@/types/semester";
import { RegistrarRegistrationRecord } from "@/types/registrar-dashboard";

interface Props {
    initialRecords: RegistrarRegistrationRecord[];
    departments: IDepartment[];
    semesters: ISemester[];
}

export default function SemesterPromotionManagement({
    initialRecords,
    departments,
    semesters,
}: Props) {
    const sortedSemesters = useMemo(
        () => [...semesters].sort((a, b) => a.number - b.number),
        [semesters]
    );

    const [records, setRecords] = useState<RegistrarRegistrationRecord[]>(initialRecords);
    const [deptFilter, setDeptFilter] = useState<string>("ALL");
    const [sourceSemesterId, setSourceSemesterId] = useState<string>(
        sortedSemesters[0]?.id ?? "ALL"
    );
    const [targetSemesterId, setTargetSemesterId] = useState<string>(
        sortedSemesters[1]?.id ?? ""
    );
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [isPending, startTransition] = useTransition();

    const filteredStudents = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return records.filter((r) => {
            const matchesDept = deptFilter === "ALL" || r.departmentId === deptFilter;
            const matchesSem =
                sourceSemesterId === "ALL" || r.semesterId === sourceSemesterId;
            const matchesQuery =
                !q ||
                r.name.toLowerCase().includes(q) ||
                (r.roll ?? "").toLowerCase().includes(q);
            return matchesDept && matchesSem && matchesQuery;
        });
    }, [records, deptFilter, sourceSemesterId, searchQuery]);

    const allVisibleSelected =
        filteredStudents.length > 0 &&
        filteredStudents.every((s) => selectedIds.has(s.id));

    const toggleSelectAll = () => {
        if (allVisibleSelected) {
            const next = new Set(selectedIds);
            for (const s of filteredStudents) next.delete(s.id);
            setSelectedIds(next);
        } else {
            const next = new Set(selectedIds);
            for (const s of filteredStudents) next.add(s.id);
            setSelectedIds(next);
        }
    };

    const toggleStudent = (id: string) => {
        const next = new Set(selectedIds);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSelectedIds(next);
    };

    const handlePromote = () => {
        const ids = Array.from(selectedIds);
        if (ids.length === 0) {
            toast.error("Select at least one student to promote");
            return;
        }
        if (!targetSemesterId) {
            toast.error("Select a target semester");
            return;
        }

        const targetSem = sortedSemesters.find((s) => s.id === targetSemesterId);

        startTransition(async () => {
            const res = await promoteStudentsAction({
                studentIds: ids,
                targetSemesterId,
            });

            if (!res.success) {
                toast.error(res.message);
                return;
            }

            toast.success(res.message);

            if (targetSem) {
                setRecords((prev) =>
                    prev.map((r) =>
                        selectedIds.has(r.id)
                            ? {
                                  ...r,
                                  semesterId: targetSem.id,
                                  semesterName: targetSem.name,
                                  semesterNumber: targetSem.number,
                              }
                            : r
                    )
                );
            }
            setSelectedIds(new Set());
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <ArrowUpCircle className="h-3 w-3" />
                            Cohort Progression
                        </Badge>
                    </div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        Semester Promotion Manager
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Select eligible student cohorts and batch-promote them to the next semester.
                    </p>
                </div>

                <RefreshButton />
            </div>

            {/* Promotion Action Bar */}
            <Card className="border-primary/20 bg-primary/5">
                <CardContent className="py-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-2 text-sm">
                        <CheckSquare className="h-4 w-4 text-primary" />
                        <span>
                            <strong>{selectedIds.size}</strong> student(s) selected for promotion
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">
                            Promote to:
                        </span>
                        <Select
                            value={targetSemesterId}
                            onValueChange={(v) => setTargetSemesterId(v ?? "")}
                        >
                            <SelectTrigger className="w-[180px] bg-background">
                                <SelectValue placeholder="Target Semester">
                                    {sortedSemesters.find((s) => s.id === targetSemesterId)
                                        ?.name ?? "Target Semester"}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                {sortedSemesters.map((s) => (
                                    <SelectItem key={s.id} value={s.id}>
                                        {s.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Button
                            onClick={handlePromote}
                            disabled={isPending || selectedIds.size === 0 || !targetSemesterId}
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                                    Promoting...
                                </>
                            ) : (
                                <>
                                    Promote Selected
                                    <ArrowRight className="h-4 w-4 ml-1.5" />
                                </>
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Student Selection Table */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <CardTitle className="text-base">Select Cohort Students</CardTitle>
                            <CardDescription>
                                {filteredStudents.length} students matching current filter
                            </CardDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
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
                                value={deptFilter}
                                onValueChange={(v) => setDeptFilter(v ?? "ALL")}
                            >
                                <SelectTrigger className="w-[175px] h-9">
                                    <SelectValue placeholder="Department">
                                        {deptFilter === "ALL"
                                            ? "All Departments"
                                            : (() => {
                                                  const d = departments.find(
                                                      (dept) => dept.id === deptFilter
                                                  );
                                                  return d ? `${d.code} — ${d.name}` : "Department";
                                              })()}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Departments</SelectItem>
                                    {departments.map((d) => (
                                        <SelectItem key={d.id} value={d.id}>
                                            {d.code} — {d.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={sourceSemesterId}
                                onValueChange={(v) => setSourceSemesterId(v ?? "ALL")}
                            >
                                <SelectTrigger className="w-[165px] h-9">
                                    <SelectValue placeholder="Current Semester">
                                        {sourceSemesterId === "ALL"
                                            ? "All Semesters"
                                            : sortedSemesters.find(
                                                  (s) => s.id === sourceSemesterId
                                              )?.name ?? "Current Semester"}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Semesters</SelectItem>
                                    {sortedSemesters.map((s) => (
                                        <SelectItem key={s.id} value={s.id}>
                                            {s.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {filteredStudents.length === 0 ? (
                        <div className="text-center py-12 text-sm text-muted-foreground">
                            No students found in this semester cohort.
                        </div>
                    ) : (
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-12">
                                            <Checkbox
                                                checked={allVisibleSelected}
                                                onCheckedChange={toggleSelectAll}
                                                aria-label="Select all visible students"
                                            />
                                        </TableHead>
                                        <TableHead>Roll</TableHead>
                                        <TableHead>Student Name</TableHead>
                                        <TableHead>Department</TableHead>
                                        <TableHead>Current Semester</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredStudents.map((s) => (
                                        <TableRow key={s.id}>
                                            <TableCell>
                                                <Checkbox
                                                    checked={selectedIds.has(s.id)}
                                                    onCheckedChange={() => toggleStudent(s.id)}
                                                    aria-label={`Select ${s.name}`}
                                                />
                                            </TableCell>
                                            <TableCell className="font-mono text-sm">
                                                {s.roll ?? "—"}
                                            </TableCell>
                                            <TableCell className="font-medium">{s.name}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="font-mono text-xs">
                                                    {s.departmentCode}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-sm">{s.semesterName}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="text-[11px]">
                                                    {s.status.replace(/_/g, " ")}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
