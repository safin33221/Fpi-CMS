"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
    BadgeCheck,
    Building2,
    Clock,
    GraduationCap,
    Loader2,
    UserRound,
} from "lucide-react";

import { columns } from "@/components/shared/ManagementTable";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { updateTeacherShift } from "@/services/staff/update-teacher-shift";
import { ITeacher } from "@/types/teacher";

function TeacherShiftCell({ teacher }: { teacher: ITeacher }) {
    const [shift, setShift] = useState<"MORNING" | "DAY" | "UNASSIGNED">(
        teacher.primaryShift ?? "UNASSIGNED"
    );
    const [saving, setSaving] = useState(false);

    const handleChange = async (value: string | null) => {
        if (!value) return;
        const nextVal = value as "MORNING" | "DAY" | "UNASSIGNED";
        const previous = shift;
        setShift(nextVal);
        setSaving(true);

        const res = await updateTeacherShift(
            teacher.id,
            nextVal === "UNASSIGNED" ? null : nextVal
        );
        setSaving(false);

        if (!res.success) {
            setShift(previous);
            toast.error(res.message);
            return;
        }
        toast.success(res.message);
    };

    const pillClass =
        shift === "MORNING"
            ? "border-amber-200 bg-amber-50 text-amber-800"
            : shift === "DAY"
              ? "border-indigo-200 bg-indigo-50 text-indigo-800"
              : "border-slate-200 bg-slate-50 text-slate-600";

    return (
        <div className="flex items-center gap-2">
            <Select value={shift} onValueChange={handleChange} disabled={saving}>
                <SelectTrigger className={`h-8 w-[165px] text-xs font-semibold ${pillClass}`}>
                    <div className="flex items-center gap-1.5">
                        {saving ? (
                            <Loader2 size={12} className="animate-spin" />
                        ) : (
                            <Clock size={12} />
                        )}
                        <SelectValue />
                    </div>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="MORNING">1st Shift (Morning)</SelectItem>
                    <SelectItem value="DAY">2nd Shift (Day)</SelectItem>
                    <SelectItem value="UNASSIGNED">Remove Shift (Unassigned)</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}

export const TeacherTableColumns: columns<ITeacher>[] = [
    {
        header: "Teacher",
        accessor: (teacher) => (
            <div className="flex items-center gap-3">
                <div
                    className="
                        flex h-10 w-10 items-center justify-center
                        rounded-xl
                        bg-linear-to-br
                        from-blue-500
                        via-indigo-500
                        to-violet-500
                        text-sm font-semibold
                        text-white
                        shadow-md
                    "
                >
                    {teacher?.user?.name.charAt(0).toUpperCase()}
                </div>

                <div>
                    <p className="font-medium">
                        {teacher?.user?.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {teacher?.user?.loginId}
                    </p>
                </div>
            </div>
        ),
    },

    {
        header: "Designation",
        accessor: (teacher) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-emerald-500/10 p-1.5 text-emerald-600">
                    <BadgeCheck size={13} />
                </div>

                <span className="font-medium">
                    {teacher.designation}
                </span>
            </div>
        ),
    },

    {
        header: "Qualification",
        accessor: (teacher) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-amber-500/10 p-1.5 text-amber-600">
                    <GraduationCap size={13} />
                </div>

                <span className="font-medium">
                    {teacher.qualification ?? "-"}
                </span>
            </div>
        ),
    },

    {
        header: "Department",
        accessor: (teacher) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-indigo-500/10 p-1.5 text-indigo-600">
                    <Building2 size={13} />
                </div>

                <span className="font-medium">
                    {teacher.department?.name ?? "-"}
                </span>
            </div>
        ),
    },

    {
        header: "Shift",
        accessor: (teacher) => <TeacherShiftCell teacher={teacher} />,
    },

    {
        header: "Teacher ID",
        accessor: (teacher) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-sky-500/10 p-1.5 text-sky-600">
                    <UserRound size={13} />
                </div>

                <span className="font-medium">
                    {teacher.teacherId}
                </span>
            </div>
        ),
    },
];
