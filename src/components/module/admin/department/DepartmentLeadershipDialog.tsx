"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Info, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "react-hot-toast";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { IDepartment } from "@/types/department";
import { updateDepartmentLeadership } from "@/services/department/updateDepartmentLeadership";

export interface TeacherOption {
    id: string;
    teacherId: string;
    name: string;
    designation: string;
    departmentId: string;
}

interface DepartmentLeadershipDialogProps {
    department: IDepartment | null;
    teachers: TeacherOption[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const UNASSIGNED = "__UNASSIGNED__";

export default function DepartmentLeadershipDialog({
    department,
    teachers,
    open,
    onOpenChange,
}: DepartmentLeadershipDialogProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const [headId, setHeadId] = useState<string>(UNASSIGNED);
    const [morningCiId, setMorningCiId] = useState<string>(UNASSIGNED);
    const [dayCiId, setDayCiId] = useState<string>(UNASSIGNED);

    useEffect(() => {
        if (!department) return;
        setHeadId(department.headId || UNASSIGNED);
        setMorningCiId(department.morningCiId || UNASSIGNED);
        setDayCiId(department.dayCiId || UNASSIGNED);
    }, [department]);

    if (!department) return null;

    // Only show teachers belonging to this department
    const departmentTeachers = teachers
        .filter((t) => t.departmentId === department.id)
        .sort((a, b) => a.name.localeCompare(b.name));

    const getTeacherLabel = (selectedId: string) => {
        if (selectedId === UNASSIGNED) return "Not Assigned";
        const found = teachers.find((t) => t.id === selectedId);
        if (found) {
            return `${found.name} (${found.teacherId})`;
        }
        const fallback =
            department.head?.id === selectedId
                ? department.head
                : department.morningCi?.id === selectedId
                  ? department.morningCi
                  : department.dayCi?.id === selectedId
                    ? department.dayCi
                    : null;
        if (fallback?.user?.name) {
            return `${fallback.user.name} (${fallback.teacherId})`;
        }
        return "Not Assigned";
    };

    const handleSave = () => {
        startTransition(async () => {
            try {
                await updateDepartmentLeadership(department.id, {
                    headId: headId === UNASSIGNED ? null : headId,
                    morningCiId: morningCiId === UNASSIGNED ? null : morningCiId,
                    dayCiId: dayCiId === UNASSIGNED ? null : dayCiId,
                });
                toast.success(`Updated leadership for ${department.name}`);
                onOpenChange(false);
                router.refresh();
            } catch (error: unknown) {
                const message =
                    error instanceof Error
                        ? error.message
                        : "Failed to update department leadership";
                toast.error(message);
            }
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[520px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-primary" />
                        Department Leadership — {department.code}
                    </DialogTitle>
                    <DialogDescription>
                        Assign the overall Department Head and shift-scoped Chief Instructors (CI) for{" "}
                        <span className="font-medium text-foreground">{department.name}</span>.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    <div className="rounded-lg border border-sky-200 bg-sky-50/70 dark:border-sky-900/50 dark:bg-sky-950/30 px-3 py-2.5 text-xs text-sky-800 dark:text-sky-200 flex items-start gap-2">
                        <Info className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>
                            The same teacher can be selected as both <strong>Department Head</strong> and a{" "}
                            <strong>Shift CI</strong> simultaneously, or you can assign three separate teachers.
                        </span>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dept-head-select">Department Head (All Shifts)</Label>
                        <Select value={headId} onValueChange={(val) => setHeadId(val ?? UNASSIGNED)}>
                            <SelectTrigger id="dept-head-select">
                                <SelectValue placeholder="Select Department Head">
                                    {getTeacherLabel(headId)}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={UNASSIGNED}>Not Assigned</SelectItem>
                                {departmentTeachers.length === 0 ? (
                                    <SelectItem value="__NO_TEACHERS__" disabled>
                                        No teachers in this department
                                    </SelectItem>
                                ) : (
                                    departmentTeachers.map((t) => (
                                        <SelectItem key={t.id} value={t.id}>
                                            {t.name} ({t.teacherId})
                                        </SelectItem>
                                    ))
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="morning-ci-select">Morning Shift CI</Label>
                        <Select
                            value={morningCiId}
                            onValueChange={(val) => setMorningCiId(val ?? UNASSIGNED)}
                        >
                            <SelectTrigger id="morning-ci-select">
                                <SelectValue placeholder="Select Morning Shift CI">
                                    {getTeacherLabel(morningCiId)}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={UNASSIGNED}>Not Assigned</SelectItem>
                                {departmentTeachers.length === 0 ? (
                                    <SelectItem value="__NO_TEACHERS__" disabled>
                                        No teachers in this department
                                    </SelectItem>
                                ) : (
                                    departmentTeachers.map((t) => (
                                        <SelectItem key={t.id} value={t.id}>
                                            {t.name} ({t.teacherId})
                                        </SelectItem>
                                    ))
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="day-ci-select">Day Shift CI</Label>
                        <Select value={dayCiId} onValueChange={(val) => setDayCiId(val ?? UNASSIGNED)}>
                            <SelectTrigger id="day-ci-select">
                                <SelectValue placeholder="Select Day Shift CI">
                                    {getTeacherLabel(dayCiId)}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={UNASSIGNED}>Not Assigned</SelectItem>
                                {departmentTeachers.length === 0 ? (
                                    <SelectItem value="__NO_TEACHERS__" disabled>
                                        No teachers in this department
                                    </SelectItem>
                                ) : (
                                    departmentTeachers.map((t) => (
                                        <SelectItem key={t.id} value={t.id}>
                                            {t.name} ({t.teacherId})
                                        </SelectItem>
                                    ))
                                )}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isPending}
                    >
                        Cancel
                    </Button>
                    <Button type="button" onClick={handleSave} disabled={isPending}>
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Leadership
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
