"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
    IdCard,
    Search,
    Download,
    CheckCircle2,
    Clock,
    ExternalLink,
} from "lucide-react";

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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import RefreshButton from "@/components/shared/RefreshButton";
import { IDepartment } from "@/types/department";
import { ISemester } from "@/types/semester";
import { RegistrarRegistrationRecord } from "@/types/registrar-dashboard";

interface Props {
    records: RegistrarRegistrationRecord[];
    departments: IDepartment[];
    semesters: ISemester[];
}

export default function RegistrationsManagement({
    records,
    departments,
    semesters,
}: Props) {
    const [searchQuery, setSearchQuery] = useState("");
    const [deptFilter, setDeptFilter] = useState("ALL");
    const [semFilter, setSemFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const sortedSemesters = useMemo(
        () => [...semesters].sort((a, b) => a.number - b.number),
        [semesters]
    );

    const filtered = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return records.filter((r) => {
            const matchesDept = deptFilter === "ALL" || r.departmentId === deptFilter;
            const matchesSem = semFilter === "ALL" || r.semesterId === semFilter;
            const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
            const matchesQuery =
                !q ||
                r.name.toLowerCase().includes(q) ||
                (r.roll ?? "").toLowerCase().includes(q) ||
                (r.registrationNo ?? "").toLowerCase().includes(q);
            return matchesDept && matchesSem && matchesStatus && matchesQuery;
        });
    }, [records, searchQuery, deptFilter, semFilter, statusFilter]);

    const handleExportCsv = () => {
        if (filtered.length === 0) {
            toast.error("No registration records to export");
            return;
        }
        const headers = [
            "Name",
            "Roll",
            "Registration No",
            "Department",
            "Semester",
            "Session",
            "Batch",
            "Portal Account",
            "Status",
        ];
        const rows = filtered.map((r) => [
            `"${r.name.replace(/"/g, '""')}"`,
            r.roll ?? "N/A",
            r.registrationNo ?? "N/A",
            r.departmentCode,
            r.semesterName,
            r.session ?? "N/A",
            r.batch ?? "N/A",
            r.isAccountVerified ? "Verified" : "Unverified",
            r.status,
        ]);
        const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `student-registrations-${new Date().toISOString().split("T")[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Registration registry exported");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <IdCard className="h-3 w-3" />
                            Academic Registry
                        </Badge>
                    </div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        Student Registrations & Roll Registry
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Track board roll numbers, registration IDs, session cohorts, and portal activation status.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <RefreshButton />
                    <Button size="sm" onClick={handleExportCsv}>
                        <Download className="h-4 w-4 mr-1.5" />
                        Export CSV
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <CardTitle className="text-base">Registration Records</CardTitle>
                            <CardDescription>
                                Showing {filtered.length} of {records.length} student registrations
                            </CardDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <div className="relative w-full sm:w-52">
                                <Search className="h-4 w-4 text-muted-foreground absolute left-2.5 top-2.5" />
                                <Input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Name, roll, or reg no..."
                                    className="pl-8 h-9"
                                />
                            </div>

                            <Select
                                value={deptFilter}
                                onValueChange={(v) => setDeptFilter(v ?? "ALL")}
                            >
                                <SelectTrigger className="w-[165px] h-9">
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
                                value={semFilter}
                                onValueChange={(v) => setSemFilter(v ?? "ALL")}
                            >
                                <SelectTrigger className="w-[155px] h-9">
                                    <SelectValue placeholder="Semester">
                                        {semFilter === "ALL"
                                            ? "All Semesters"
                                            : sortedSemesters.find((s) => s.id === semFilter)
                                                  ?.name ?? "Semester"}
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

                            <Select
                                value={statusFilter}
                                onValueChange={(v) => setStatusFilter(v ?? "ALL")}
                            >
                                <SelectTrigger className="w-[155px] h-9">
                                    <SelectValue placeholder="Status">
                                        {statusFilter === "ALL"
                                            ? "All Statuses"
                                            : statusFilter.replace(/_/g, " ")}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Statuses</SelectItem>
                                    <SelectItem value="ACTIVE">Active</SelectItem>
                                    <SelectItem value="PENDING_ACTIVATION">Pending Activation</SelectItem>
                                    <SelectItem value="SUSPENDED">Suspended</SelectItem>
                                    <SelectItem value="GRADUATED">Graduated</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {filtered.length === 0 ? (
                        <div className="text-center py-12 text-sm text-muted-foreground">
                            No registration records match the selected filters.
                        </div>
                    ) : (
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Student</TableHead>
                                        <TableHead>Roll No</TableHead>
                                        <TableHead>Reg. No</TableHead>
                                        <TableHead>Department</TableHead>
                                        <TableHead>Semester</TableHead>
                                        <TableHead>Session</TableHead>
                                        <TableHead>Portal</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Details</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filtered.map((r) => (
                                        <TableRow key={r.id}>
                                            <TableCell className="font-medium">{r.name}</TableCell>
                                            <TableCell className="font-mono text-sm">
                                                {r.roll ?? "—"}
                                            </TableCell>
                                            <TableCell className="font-mono text-sm">
                                                {r.registrationNo ?? "—"}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="font-mono text-xs">
                                                    {r.departmentCode}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-sm">{r.semesterName}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {r.session ?? "—"}
                                            </TableCell>
                                            <TableCell>
                                                {r.isAccountVerified ? (
                                                    <span className="inline-flex items-center gap-1 text-xs text-emerald-600">
                                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                                        Verified
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 text-xs text-amber-600">
                                                        <Clock className="h-3.5 w-3.5" />
                                                        Pending
                                                    </span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="text-[11px]">
                                                    {r.status.replace(/_/g, " ")}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Link
                                                    href={`/registrar/dashboard/students/${r.id}`}
                                                    className={buttonVariants({ variant: "ghost", size: "xs" })}
                                                >
                                                    View
                                                    <ExternalLink className="h-3 w-3 ml-1" />
                                                </Link>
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
