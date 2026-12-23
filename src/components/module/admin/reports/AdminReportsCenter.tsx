"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "react-hot-toast";
import {
    FileBarChart,
    Download,
    Printer,
    Building2,
    GraduationCap,
    Users,
    DoorOpen,
    ClipboardCheck,
    Search,
    Loader2,
    RefreshCw,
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
import { getAdminReport } from "@/services/admin-dashboard/adminDashboard";
import { AdminReportResult, AdminReportType, ReportRow } from "@/types/admin-dashboard";
import { IDepartment } from "@/types/department";

interface Props {
    initialReport: AdminReportResult | null;
    departments: IDepartment[];
}

const REPORT_TYPES: {
    type: AdminReportType;
    title: string;
    description: string;
    icon: typeof Building2;
}[] = [
    {
        type: "departments",
        title: "Department Summary",
        description: "Heads, students, teachers & subjects",
        icon: Building2,
    },
    {
        type: "students",
        title: "Student Directory",
        description: "Roll, registration, semester & status",
        icon: GraduationCap,
    },
    {
        type: "staff",
        title: "Staff & Faculty",
        description: "Roles, designations & departments",
        icon: Users,
    },
    {
        type: "rooms",
        title: "Rooms & Labs",
        description: "Buildings, capacities & scheduled slots",
        icon: DoorOpen,
    },
    {
        type: "admissions",
        title: "Admissions Log",
        description: "Fee/document checks & confirmation",
        icon: ClipboardCheck,
    },
];

const formatHeader = (key: string): string => {
    return key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())
        .trim();
};

const escapeCsvValue = (val: unknown): string => {
    const str = val === null || val === undefined ? "" : String(val);
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
};

export default function AdminReportsCenter({ initialReport, departments }: Props) {
    const [reportType, setReportType] = useState<AdminReportType>("departments");
    const [departmentFilter, setDepartmentFilter] = useState<string>("ALL");
    const [statusFilter, setStatusFilter] = useState<string>("ALL");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [report, setReport] = useState<AdminReportResult | null>(initialReport);
    const [isPending, startTransition] = useTransition();

    const loadReport = (
        nextType: AdminReportType,
        nextDept: string,
        nextStatus: string
    ) => {
        startTransition(async () => {
            const res = await getAdminReport({
                type: nextType,
                departmentId: nextDept,
                status: nextStatus,
            });
            if (!res) {
                toast.error("Failed to generate report");
                return;
            }
            setReport(res);
        });
    };

    const handleTypeChange = (type: AdminReportType) => {
        setReportType(type);
        setDepartmentFilter("ALL");
        setStatusFilter("ALL");
        setSearchQuery("");
        loadReport(type, "ALL", "ALL");
    };

    const filteredRows: ReportRow[] = useMemo(() => {
        if (!report?.rows) return [];
        const q = searchQuery.toLowerCase().trim();
        if (!q) return report.rows;
        return report.rows.filter((row) =>
            Object.values(row).some((val) =>
                String(val ?? "").toLowerCase().includes(q)
            )
        );
    }, [report, searchQuery]);

    const columns = useMemo(() => {
        if (!report?.rows || report.rows.length === 0) return [];
        return Object.keys(report.rows[0]);
    }, [report]);

    const handleExportCsv = () => {
        if (filteredRows.length === 0 || columns.length === 0) {
            toast.error("No data available to export");
            return;
        }

        const headerLine = columns.map(formatHeader).map(escapeCsvValue).join(",");
        const bodyLines = filteredRows.map((row) =>
            columns.map((col) => escapeCsvValue(row[col])).join(",")
        );
        const csvContent = [headerLine, ...bodyLines].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const dateTag = new Date().toISOString().split("T")[0];
        link.href = url;
        link.download = `fpi-${reportType}-report-${dateTag}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        toast.success("CSV report exported");
    };

    const handlePrint = () => {
        window.print();
    };

    const showDepartmentFilter =
        reportType === "students" ||
        reportType === "staff" ||
        reportType === "admissions";

    const showStatusFilter =
        reportType === "students" || reportType === "admissions";

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between print:hidden">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="gap-1 bg-primary/5 text-primary border-primary/20">
                            <FileBarChart className="h-3 w-3" />
                            Institutional Reporting
                        </Badge>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                        Reports & Data Export Center
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        Generate, filter, print, and export official campus ERP reports.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => loadReport(reportType, departmentFilter, statusFilter)}
                        disabled={isPending}
                    >
                        <RefreshCw className={`h-4 w-4 mr-1.5 ${isPending ? "animate-spin" : ""}`} />
                        Refresh
                    </Button>
                    <Button variant="outline" size="sm" onClick={handlePrint}>
                        <Printer className="h-4 w-4 mr-1.5" />
                        Print
                    </Button>
                    <Button size="sm" onClick={handleExportCsv} disabled={filteredRows.length === 0}>
                        <Download className="h-4 w-4 mr-1.5" />
                        Export CSV
                    </Button>
                </div>
            </div>

            {/* Report Type Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 print:hidden">
                {REPORT_TYPES.map((item) => {
                    const Icon = item.icon;
                    const active = reportType === item.type;
                    return (
                        <button
                            key={item.type}
                            type="button"
                            onClick={() => handleTypeChange(item.type)}
                            className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                                active
                                    ? "border-primary bg-primary/5 shadow-xs"
                                    : "bg-card hover:border-primary/40"
                            }`}
                        >
                            <div className="flex items-center justify-between mb-1.5">
                                <Icon
                                    className={`h-4 w-4 ${
                                        active ? "text-primary" : "text-muted-foreground"
                                    }`}
                                />
                                {active && (
                                    <Badge className="text-[10px] px-1.5 py-0">Active</Badge>
                                )}
                            </div>
                            <p className="text-sm font-semibold">{item.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                {item.description}
                            </p>
                        </button>
                    );
                })}
            </div>

            {/* Report Preview & Filters */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <CardTitle className="text-base">
                                {REPORT_TYPES.find((r) => r.type === reportType)?.title} Report
                            </CardTitle>
                            <CardDescription>
                                {report
                                    ? `${filteredRows.length} records shown • Generated ${new Date(report.generatedAt).toLocaleString()}`
                                    : "Select a report type to generate"}
                            </CardDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 print:hidden">
                            <div className="relative w-full sm:w-56">
                                <Search className="h-4 w-4 text-muted-foreground absolute left-2.5 top-2.5" />
                                <Input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search in report..."
                                    className="pl-8 h-9"
                                />
                            </div>

                            {showDepartmentFilter && (
                                <Select
                                    value={departmentFilter}
                                    onValueChange={(val) => {
                                        const next = val ?? "ALL";
                                        setDepartmentFilter(next);
                                        loadReport(reportType, next, statusFilter);
                                    }}
                                >
                                    <SelectTrigger className="w-[175px] h-9">
                                        <SelectValue placeholder="Department">
                                            {departmentFilter === "ALL"
                                                ? "All Departments"
                                                : (() => {
                                                      const d = departments.find(
                                                          (dept) => dept.id === departmentFilter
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
                            )}

                            {showStatusFilter && (
                                <Select
                                    value={statusFilter}
                                    onValueChange={(val) => {
                                        const next = val ?? "ALL";
                                        setStatusFilter(next);
                                        loadReport(reportType, departmentFilter, next);
                                    }}
                                >
                                    <SelectTrigger className="w-[160px] h-9">
                                        <SelectValue placeholder="Status">
                                            {statusFilter === "ALL"
                                                ? "All Statuses"
                                                : statusFilter.replace(/_/g, " ")}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ALL">All Statuses</SelectItem>
                                        {reportType === "students" ? (
                                            <>
                                                <SelectItem value="ACTIVE">Active</SelectItem>
                                                <SelectItem value="PENDING_ACTIVATION">Pending Activation</SelectItem>
                                                <SelectItem value="SUSPENDED">Suspended</SelectItem>
                                                <SelectItem value="GRADUATED">Graduated</SelectItem>
                                            </>
                                        ) : (
                                            <>
                                                <SelectItem value="PENDING">Pending</SelectItem>
                                                <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                                                <SelectItem value="REJECTED">Rejected</SelectItem>
                                            </>
                                        )}
                                    </SelectContent>
                                </Select>
                            )}
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {isPending ? (
                        <div className="flex items-center justify-center py-14 text-muted-foreground gap-2">
                            <Loader2 className="h-5 w-5 animate-spin text-primary" />
                            <span className="text-sm">Generating report...</span>
                        </div>
                    ) : filteredRows.length === 0 ? (
                        <div className="text-center py-12 text-sm text-muted-foreground">
                            No matching records found for this report.
                        </div>
                    ) : (
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-12">#</TableHead>
                                        {columns.map((col) => (
                                            <TableHead key={col} className="whitespace-nowrap">
                                                {formatHeader(col)}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredRows.map((row, idx) => (
                                        <TableRow key={idx}>
                                            <TableCell className="text-xs text-muted-foreground">
                                                {idx + 1}
                                            </TableCell>
                                            {columns.map((col) => (
                                                <TableCell key={col} className="whitespace-nowrap text-sm">
                                                    {String(row[col] ?? "—")}
                                                </TableCell>
                                            ))}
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
