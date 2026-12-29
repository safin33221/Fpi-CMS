"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowRightLeft, Lock, Pencil, Plus, Unlock } from "lucide-react";

import ManagementTable, { columns } from "@/components/shared/ManagementTable";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    createStudentAction,
    transferOutStudentAction,
    updateStudentAction,
} from "@/services/student/studentActions";
import { IDepartment } from "@/types/department";
import { ISemester } from "@/types/semester";
import { IStudent } from "@/types/student";
import { StudentColumns } from "./StudentTableColumn";

interface Props {
    students: IStudent[];
    departments?: IDepartment[];
    semesters?: ISemester[];
    isAdmin?: boolean;
    lockedShift?: "MORNING" | "DAY";
}

export default function StudentManagement({
    students,
    departments = [],
    semesters = [],
    isAdmin = false,
    lockedShift,
}: Props) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [shiftFilter, setShiftFilter] = useState<"ALL" | "MORNING" | "DAY">(
        lockedShift ?? "ALL"
    );

    // Admit / Create modal
    const [admitOpen, setAdmitOpen] = useState(false);
    const [name, setName] = useState("");
    const [departmentId, setDepartmentId] = useState(departments[0]?.id ?? "");
    const [semesterId, setSemesterId] = useState(semesters[0]?.id ?? "");
    const [shift, setShift] = useState<"MORNING" | "DAY">("MORNING");
    const [roll, setRoll] = useState("");
    const [registrationNo, setRegistrationNo] = useState("");
    const [phone, setPhone] = useState("");
    const [session, setSession] = useState("");
    const [isTransferredIn, setIsTransferredIn] = useState(false);
    const [joinedSemester, setJoinedSemester] = useState(1);

    // Edit modal
    const [editStudent, setEditStudent] = useState<IStudent | null>(null);
    const [editName, setEditName] = useState("");
    const [editRoll, setEditRoll] = useState("");
    const [editRegNo, setEditRegNo] = useState("");
    const [editPhone, setEditPhone] = useState("");
    const [editShift, setEditShift] = useState<"MORNING" | "DAY">("MORNING");
    const [unlockShift, setUnlockShift] = useState(false);

    // Transfer-Out (TC) modal
    const [tcStudent, setTcStudent] = useState<IStudent | null>(null);
    const [tcNumber, setTcNumber] = useState("");
    const [transferDate, setTransferDate] = useState(
        () => new Date().toISOString().split("T")[0]
    );

    const filteredStudents = useMemo(() => {
        if (shiftFilter === "ALL") return students;
        return students.filter((s) => (s.shift ?? "MORNING") === shiftFilter);
    }, [students, shiftFilter]);

    const openEditModal = (student: IStudent) => {
        setEditStudent(student);
        setEditName(student.name);
        setEditRoll(student.roll ?? "");
        setEditRegNo(student.registrationNo ?? "");
        setEditPhone(student.phone ?? "");
        setEditShift(student.shift ?? "MORNING");
        setUnlockShift(false);
    };

    const openTcModal = (student: IStudent) => {
        setTcStudent(student);
        setTcNumber(student.tcNumber ?? "");
        setTransferDate(new Date().toISOString().split("T")[0]);
    };

    const handleCreateStudent = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !departmentId || !semesterId) {
            toast.error("Name, department, and semester are required");
            return;
        }
        startTransition(async () => {
            const res = await createStudentAction({
                name: name.trim(),
                departmentId,
                semesterId,
                shift,
                roll: roll.trim() || null,
                registrationNo: registrationNo.trim() || null,
                phone: phone.trim() || null,
                session: session.trim() || null,
                isTransferredIn,
                joinedSemester: isTransferredIn ? joinedSemester : 1,
            });
            if (!res.success) {
                toast.error(res.message);
                return;
            }
            toast.success(res.message);
            setAdmitOpen(false);
            setName("");
            setRoll("");
            setRegistrationNo("");
            setPhone("");
            setSession("");
            setIsTransferredIn(false);
            setJoinedSemester(1);
            router.refresh();
        });
    };

    const handleUpdateStudent = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editStudent) return;
        startTransition(async () => {
            const res = await updateStudentAction(editStudent.id, {
                name: editName.trim(),
                roll: editRoll.trim() || null,
                registrationNo: editRegNo.trim() || null,
                phone: editPhone.trim() || null,
                ...(isAdmin && unlockShift
                    ? { shift: editShift, overrideShift: true }
                    : {}),
            });
            if (!res.success) {
                toast.error(res.message);
                return;
            }
            toast.success(res.message);
            setEditStudent(null);
            router.refresh();
        });
    };

    const handleTransferOut = (e: React.FormEvent) => {
        e.preventDefault();
        if (!tcStudent || !tcNumber.trim()) {
            toast.error("TC number is required");
            return;
        }
        startTransition(async () => {
            const res = await transferOutStudentAction(tcStudent.id, {
                tcNumber: tcNumber.trim(),
                transferDate,
            });
            if (!res.success) {
                toast.error(res.message);
                return;
            }
            toast.success(res.message);
            setTcStudent(null);
            router.refresh();
        });
    };

    const tableColumns: columns<IStudent>[] = [
        ...StudentColumns,
        {
            header: "Actions",
            accessor: (student) => (
                <div className="flex items-center gap-1.5">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1"
                        onClick={() => openEditModal(student)}
                    >
                        <Pencil size={13} />
                        Edit
                    </Button>
                    {student.status !== "TRANSFERRED_OUT" && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-8 gap-1 text-amber-700 border-amber-200 hover:bg-amber-50"
                            onClick={() => openTcModal(student)}
                        >
                            <ArrowRightLeft size={13} />
                            TC
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <Label htmlFor="shift-filter" className="text-sm text-muted-foreground">
                        Shift:
                    </Label>
                    {lockedShift ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/70 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                            <Lock size={12} />
                            {lockedShift === "MORNING" ? "Morning Shift Only" : "Day Shift Only"}
                        </span>
                    ) : (
                        <select
                            id="shift-filter"
                            value={shiftFilter}
                            onChange={(e) =>
                                setShiftFilter(e.target.value as "ALL" | "MORNING" | "DAY")
                            }
                            className="rounded-md border bg-background px-3 py-1.5 text-sm"
                        >
                            <option value="ALL">All Shifts</option>
                            <option value="MORNING">Morning</option>
                            <option value="DAY">Day</option>
                        </select>
                    )}
                </div>

                {departments.length > 0 && semesters.length > 0 && (
                    <Button
                        type="button"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => {
                            setDepartmentId((prev) => prev || departments[0]?.id || "");
                            setSemesterId((prev) => prev || semesters[0]?.id || "");
                            setAdmitOpen(true);
                        }}
                    >
                        <Plus size={15} />
                        Admit Student
                    </Button>
                )}
            </div>

            <ManagementTable
                data={filteredStudents}
                columns={tableColumns}
                getRowKey={(row) => row.id}
            />

            {/* Admit Student Modal */}
            <Dialog open={admitOpen} onOpenChange={setAdmitOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Admit Student</DialogTitle>
                        <DialogDescription>
                            Board Roll &amp; Registration No. are optional for 1st-semester admissions.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreateStudent} className="space-y-3">
                        <div className="space-y-1">
                            <Label>Full Name *</Label>
                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Student full name"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <Label>Department *</Label>
                                <select
                                    value={departmentId}
                                    onChange={(e) => setDepartmentId(e.target.value)}
                                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                                    required
                                >
                                    {departments.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.name} ({d.code})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <Label>Semester *</Label>
                                <select
                                    value={semesterId}
                                    onChange={(e) => setSemesterId(e.target.value)}
                                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                                    required
                                >
                                    {semesters.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <Label>Shift *</Label>
                                <select
                                    value={shift}
                                    onChange={(e) =>
                                        setShift(e.target.value as "MORNING" | "DAY")
                                    }
                                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="MORNING">Morning</option>
                                    <option value="DAY">Day</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <Label>Session</Label>
                                <Input
                                    value={session}
                                    onChange={(e) => setSession(e.target.value)}
                                    placeholder="e.g. 2024-25"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <Label>Board Roll (Optional)</Label>
                                <Input
                                    value={roll}
                                    onChange={(e) => setRoll(e.target.value)}
                                    placeholder="Assign later if pending"
                                />
                            </div>
                            <div className="space-y-1">
                                <Label>Registration No. (Optional)</Label>
                                <Input
                                    value={registrationNo}
                                    onChange={(e) => setRegistrationNo(e.target.value)}
                                    placeholder="Assign later if pending"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <Label>Phone</Label>
                            <Input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="01XXXXXXXXX"
                            />
                        </div>

                        <div className="space-y-2 rounded-lg border p-3">
                            <div className="flex items-center gap-2.5">
                                <Checkbox
                                    checked={isTransferredIn}
                                    onCheckedChange={(v) => setIsTransferredIn(Boolean(v))}
                                />
                                <Label>Transferred In (TC Admission)</Label>
                            </div>
                            {isTransferredIn && (
                                <div className="space-y-1 pt-1">
                                    <Label className="text-xs text-muted-foreground">
                                        Joined Semester
                                    </Label>
                                    <select
                                        value={joinedSemester}
                                        onChange={(e) =>
                                            setJoinedSemester(Number(e.target.value))
                                        }
                                        className="w-full rounded-md border bg-background px-3 py-1.5 text-sm"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                            <option key={n} value={n}>
                                                Semester {n}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setAdmitOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isPending}>
                                {isPending ? "Saving..." : "Save Student"}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Edit Student Modal */}
            <Dialog open={Boolean(editStudent)} onOpenChange={() => setEditStudent(null)}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Edit Student</DialogTitle>
                        <DialogDescription>
                            Shift is locked after admission per BTEB rules.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleUpdateStudent} className="space-y-3">
                        <div className="space-y-1">
                            <Label>Full Name</Label>
                            <Input
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <Label>Board Roll</Label>
                                <Input
                                    value={editRoll}
                                    onChange={(e) => setEditRoll(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <Label>Registration No.</Label>
                                <Input
                                    value={editRegNo}
                                    onChange={(e) => setEditRegNo(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <Label>Phone</Label>
                            <Input
                                value={editPhone}
                                onChange={(e) => setEditPhone(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2 rounded-lg border p-3">
                            <div className="flex items-center justify-between">
                                <Label className="flex items-center gap-1.5">
                                    {unlockShift ? <Unlock size={13} /> : <Lock size={13} />}
                                    Shift
                                </Label>
                                {isAdmin && (
                                    <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                                        <Checkbox
                                            checked={unlockShift}
                                            onCheckedChange={(v) => setUnlockShift(Boolean(v))}
                                        />
                                        Admin Override
                                    </label>
                                )}
                            </div>
                            <select
                                value={editShift}
                                disabled={!isAdmin || !unlockShift}
                                onChange={(e) =>
                                    setEditShift(e.target.value as "MORNING" | "DAY")
                                }
                                className="w-full rounded-md border bg-background px-3 py-2 text-sm disabled:opacity-60"
                            >
                                <option value="MORNING">Morning</option>
                                <option value="DAY">Day</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setEditStudent(null)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isPending}>
                                {isPending ? "Updating..." : "Update Student"}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Transfer Out (TC) Modal */}
            <Dialog open={Boolean(tcStudent)} onOpenChange={() => setTcStudent(null)}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Transfer Out (TC)</DialogTitle>
                        <DialogDescription>
                            Mark {tcStudent?.name} as Transferred Out. Past records remain read-only.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleTransferOut} className="space-y-3">
                        <div className="space-y-1">
                            <Label>TC Number *</Label>
                            <Input
                                value={tcNumber}
                                onChange={(e) => setTcNumber(e.target.value)}
                                placeholder="e.g. FPI-TC-2026-042"
                                required
                            />
                        </div>
                        <div className="space-y-1">
                            <Label>Transfer Date</Label>
                            <Input
                                type="date"
                                value={transferDate}
                                onChange={(e) => setTransferDate(e.target.value)}
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setTcStudent(null)}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="destructive"
                                disabled={isPending}
                            >
                                {isPending ? "Processing..." : "Confirm Transfer Out"}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
