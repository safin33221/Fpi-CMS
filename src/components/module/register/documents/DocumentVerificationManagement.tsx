"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "react-hot-toast";
import {
    FileText,
    Search,
    CheckCircle2,
    Clock,
    ShieldCheck,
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
import RefreshButton from "@/components/shared/RefreshButton";
import { verifyAdmissionDocumentAction } from "@/services/registrar/registrarDashboard";
import { IDepartment } from "@/types/department";
import { RegistrarDocumentRecord } from "@/types/registrar-dashboard";

interface Props {
    initialRecords: RegistrarDocumentRecord[];
    departments: IDepartment[];
}

export default function DocumentVerificationManagement({
    initialRecords,
    departments,
}: Props) {
    const [records, setRecords] = useState<RegistrarDocumentRecord[]>(initialRecords);
    const [searchQuery, setSearchQuery] = useState("");
    const [deptFilter, setDeptFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [isPending, startTransition] = useTransition();

    const filtered = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return records.filter((r) => {
            const matchesDept = deptFilter === "ALL" || r.departmentId === deptFilter;
            const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
            const matchesQuery =
                !q ||
                r.studentName.toLowerCase().includes(q) ||
                (r.roll ?? "").toLowerCase().includes(q) ||
                (r.registrationNo ?? "").toLowerCase().includes(q);
            return matchesDept && matchesStatus && matchesQuery;
        });
    }, [records, searchQuery, deptFilter, statusFilter]);

    const stats = useMemo(() => {
        const total = records.length;
        const docsVerified = records.filter((r) => r.isDocumentVerified).length;
        const feesVerified = records.filter((r) => r.isFeeVerified).length;
        return { total, docsVerified, feesVerified, pendingDocs: total - docsVerified };
    }, [records]);

    const handleToggleVerify = (
        record: RegistrarDocumentRecord,
        field: "isDocumentVerified" | "isFeeVerified"
    ) => {
        const nextVal = !record[field];
        startTransition(async () => {
            const res = await verifyAdmissionDocumentAction(record.id, {
                [field]: nextVal,
            });
            if (!res.success) {
                toast.error(res.message);
                return;
            }
            setRecords((prev) =>
                prev.map((r) => (r.id === record.id ? { ...r, [field]: nextVal } : r))
            );
            toast.success(
                `${field === "isDocumentVerified" ? "Document" : "Fee"} verification ${
                    nextVal ? "approved" : "revoked"
                }`
            );
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <FileText className="h-3 w-3" />
                            Clearance & Verification
                        </Badge>
                    </div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        Document & Fee Verification Center
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Review and verify student academic documents and admission fee clearance.
                    </p>
                </div>

                <RefreshButton />
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Documents Verified
                            </p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">
                                {stats.docsVerified} / {stats.total}
                            </p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Pending Document Check
                            </p>
                            <p className="text-2xl font-bold text-amber-600 mt-1">
                                {stats.pendingDocs}
                            </p>
                        </div>
                        <Clock className="h-5 w-5 text-amber-600" />
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground uppercase font-medium">
                                Fee Clearance Verified
                            </p>
                            <p className="text-2xl font-bold mt-1">
                                {stats.feesVerified} / {stats.total}
                            </p>
                        </div>
                        <ShieldCheck className="h-5 w-5 text-primary" />
                    </CardContent>
                </Card>
            </div>

            {/* Table */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <CardTitle className="text-base">Admission Verification Queue</CardTitle>
                            <CardDescription>
                                {filtered.length} record(s) displayed
                            </CardDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <div className="relative w-full sm:w-52">
                                <Search className="h-4 w-4 text-muted-foreground absolute left-2.5 top-2.5" />
                                <Input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search student or roll..."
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
                                value={statusFilter}
                                onValueChange={(v) => setStatusFilter(v ?? "ALL")}
                            >
                                <SelectTrigger className="w-[155px] h-9">
                                    <SelectValue placeholder="Status">
                                        {statusFilter === "ALL"
                                            ? "All Statuses"
                                            : statusFilter}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Statuses</SelectItem>
                                    <SelectItem value="PENDING">Pending</SelectItem>
                                    <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                                    <SelectItem value="REJECTED">Rejected</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {filtered.length === 0 ? (
                        <div className="text-center py-12 text-sm text-muted-foreground">
                            No admission verification records found.
                        </div>
                    ) : (
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Student</TableHead>
                                        <TableHead>Roll</TableHead>
                                        <TableHead>Department</TableHead>
                                        <TableHead>Semester</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Document Check</TableHead>
                                        <TableHead>Fee Check</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filtered.map((r) => (
                                        <TableRow key={r.id}>
                                            <TableCell className="font-medium">
                                                {r.studentName}
                                            </TableCell>
                                            <TableCell className="font-mono text-sm">
                                                {r.roll ?? "—"}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="font-mono text-xs">
                                                    {r.departmentCode}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-sm">{r.semesterName}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="text-[11px]">
                                                    {r.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    type="button"
                                                    size="xs"
                                                    disabled={isPending}
                                                    variant={r.isDocumentVerified ? "default" : "outline"}
                                                    onClick={() =>
                                                        handleToggleVerify(r, "isDocumentVerified")
                                                    }
                                                >
                                                    {r.isDocumentVerified ? "Verified" : "Verify Docs"}
                                                </Button>
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    type="button"
                                                    size="xs"
                                                    disabled={isPending}
                                                    variant={r.isFeeVerified ? "default" : "outline"}
                                                    onClick={() => handleToggleVerify(r, "isFeeVerified")}
                                                >
                                                    {r.isFeeVerified ? "Verified" : "Verify Fee"}
                                                </Button>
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
