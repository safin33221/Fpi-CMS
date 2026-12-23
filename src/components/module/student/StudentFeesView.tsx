"use client";

import {
    AlertTriangle,
    BadgeCheck,
    CheckCircle2,
    Clock,
    FileCheck,
    Printer,
    Wallet,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { StudentFeesData } from "@/types/student-dashboard";

interface Props {
    data: StudentFeesData | null;
}

const feeStatusBadge = (status: "PAID" | "PENDING" | "DUE") => {
    if (status === "PAID") {
        return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
    }
    if (status === "PENDING") {
        return "bg-amber-500/10 text-amber-700 border-amber-500/20";
    }
    return "bg-rose-500/10 text-rose-700 border-rose-500/20";
};

export default function StudentFeesView({ data }: Props) {
    if (!data) {
        return (
            <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="flex flex-col items-center justify-center py-14 text-center space-y-2">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <h2 className="text-lg font-semibold">Unable to Load Fee Ledger</h2>
                    <p className="text-sm text-muted-foreground">
                        Could not fetch your fee & payment verification status.
                    </p>
                </CardContent>
            </Card>
        );
    }

    const { student, admissionStatus, summary, feeItems } = data;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <Wallet className="h-4 w-4 text-primary" />
                        <span>RECORDS & FINANCE</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Fees & Payment Status
                    </h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                        {student.name} • {student.departmentName} • {student.semesterName} (Session {student.sessionName})
                    </p>
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.print()}
                    className="gap-1.5 self-start sm:self-auto"
                >
                    <Printer className="h-4 w-4" />
                    Print Summary
                </Button>
            </div>

            {/* Verification Banner */}
            <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <BadgeCheck className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold text-sm">
                                Admission & Office Verification Status
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                Admission: <span className="font-medium text-foreground">{admissionStatus.status}</span>
                                {" • "}
                                Fee Verification:{" "}
                                <span className="font-medium text-foreground">
                                    {admissionStatus.isFeeVerified ? "Verified" : "Pending"}
                                </span>
                                {" • "}
                                Documents:{" "}
                                <span className="font-medium text-foreground">
                                    {admissionStatus.isDocumentVerified ? "Verified" : "Pending"}
                                </span>
                            </p>
                        </div>
                    </div>
                    <Badge
                        className={
                            admissionStatus.isFeeVerified
                                ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                                : "bg-amber-500/10 text-amber-700 border-amber-500/20"
                        }
                    >
                        {admissionStatus.isFeeVerified ? "Fee Cleared" : "Verification Pending"}
                    </Badge>
                </CardContent>
            </Card>

            {/* Summary KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-5 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Total Billed</p>
                            <p className="text-2xl font-bold mt-1">৳ {summary.totalBilled.toLocaleString()}</p>
                        </div>
                        <FileCheck className="h-6 w-6 text-muted-foreground" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-5 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Total Paid / Verified</p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">
                                ৳ {summary.totalPaid.toLocaleString()}
                            </p>
                        </div>
                        <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-5 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-muted-foreground">Outstanding Due</p>
                            <p className="text-2xl font-bold text-rose-600 mt-1">
                                ৳ {summary.totalDue.toLocaleString()}
                            </p>
                        </div>
                        <Clock className="h-6 w-6 text-rose-600" />
                    </CardContent>
                </Card>
            </div>

            {/* Fee Breakdown Table */}
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Fee Breakdown</CardTitle>
                    <CardDescription>
                        Contact the Accounts Office for payment receipts or fee clearance updates.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Fee Title</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Semester</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Paid</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {feeItems.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.title}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="text-xs">
                                                {item.category}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {item.semesterName}
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            ৳ {item.amount.toLocaleString()}
                                        </TableCell>
                                        <TableCell className="text-emerald-600 font-medium">
                                            ৳ {item.paidAmount.toLocaleString()}
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={feeStatusBadge(item.status)}>
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
