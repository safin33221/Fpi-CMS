"use client"

import {
    BadgeCheck,
    Building2,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Phone,
    User,
} from "lucide-react";

import { columns } from "@/components/shared/ManagementTable";

import { IStudent } from "@/types/student";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const StudentColumns: columns<IStudent>[] = [
    {
        header: "Student",
        accessor: (student) => (
            <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {student.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">
                        {student.name}
                    </p>

                    <p className="text-xs text-muted-foreground truncate">
                        {student.user?.email ??
                            student.user?.loginId}
                    </p>
                </div>
            </div>
        ),
    },

    {
        header: "Academic",
        accessor: (student) => (
            <div className="space-y-0.5 tabular-nums">
                <p className="font-medium text-foreground">
                    Roll: {student.roll ?? "Pending"}
                </p>

                <p className="text-xs text-muted-foreground">
                    Reg: {student.registrationNo ?? "Pending"}
                </p>
            </div>
        ),
    },

    {
        header: "Department",
        accessor: (student) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-indigo-500/10 p-1.5 text-indigo-600">
                    <Building2 size={13} />
                </div>

                <div>
                    <p className="font-medium">
                        {student.department.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {student.department.code}
                    </p>
                </div>
            </div>
        ),
    },

    {
        header: "Semester",
        accessor: (student) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-violet-500/10 p-1.5 text-violet-600">
                    <GraduationCap size={13} />
                </div>

                <div>
                    <p className="font-medium">
                        {student.semester.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        Semester {student.semester.number}
                    </p>
                </div>
            </div>
        ),
    },

    {
        header: "Session",
        accessor: (student) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-orange-500/10 p-1.5 text-orange-600">
                    <CalendarDays size={13} />
                </div>

                <span className="font-medium">
                    {student.session}
                </span>
            </div>
        ),
    },

    {
        header: "Phone",
        accessor: (student) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-emerald-500/10 p-1.5 text-emerald-600">
                    <Phone size={13} />
                </div>

                <span>{student.phone}</span>
            </div>
        ),
    },

    {
        header: "Gender",
        accessor: (student) => (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-sky-500/10 p-1.5 text-sky-600">
                    <User size={13} />
                </div>

                <span>{student.user?.gender}</span>
            </div>
        ),
    },

    {
        header: "Shift",
        accessor: (student) => {
            const isDay = student.shift === "DAY";
            return (
                <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                        isDay
                            ? "bg-amber-100 text-amber-800"
                            : "bg-sky-100 text-sky-800"
                    }`}
                >
                    {isDay ? "Day" : "Morning"}
                </span>
            );
        },
    },

    {
        header: "Status",
        accessor: (student) => {
            const status = student.status;
            if (status === "TRANSFERRED_OUT" || status === "TRANSFERRED") {
                return (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                        Transferred Out
                    </div>
                );
            }
            if (status === "DROPPED_OUT" || status === "DROPPED") {
                return (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                        Dropped Out
                    </div>
                );
            }
            if (status === "GRADUATED") {
                return (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                        Graduated
                    </div>
                );
            }
            if (status === "ACTIVE" || student.user?.isActive) {
                return (
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                        <BadgeCheck size={13} />
                        Active
                    </div>
                );
            }
            return (
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {status === "PENDING_ACTIVATION" ? "Pending" : status}
                </div>
            );
        },
    },
    {
        header: "Admission",
        accessor: (student) =>
            student.status === "PENDING_ACTIVATION" ? (
                <Button size="sm" className="h-8 rounded-lg">
                    <Link href={`/registrar/dashboard/students/${student.id}`}>
                        Take Admission
                    </Link>
                </Button>
            ) : (
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 size={13} />
                    Admitted
                </div>
            ),
    },
];