"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "react-hot-toast";
import {
    CalendarRange,
    CheckCircle2,
    Plus,
    Search,
    Edit2,
    Trash2,
    Star,
    Layers,
    Loader2,
    Power,
    Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { IAcademicSession } from "@/types/academicSession";
import AddAcademicSessionDialog from "./AddAcademicSessionDialog";
import EditAcademicSessionDialog from "./EditAcademicSessionDialog";
import { toggleSessionStatus } from "@/services/academicSession/toggleSessionStatus";
import { setCurrentAcademicSession } from "@/services/academicSession/setCurrentAcademicSession";
import { deleteAcademicSession } from "@/services/academicSession/deleteAcademicSession";

interface Props {
    sessions: IAcademicSession[];
}

export default function AcademicSessionManagement({ sessions }: Props) {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<"ALL" | "RUNNING" | "COMPLETED">("ALL");
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [editingSession, setEditingSession] = useState<IAcademicSession | null>(null);
    const [sessionToDelete, setSessionToDelete] = useState<IAcademicSession | null>(null);

    const [isActionPending, startTransition] = useTransition();

    const runningSessions = useMemo(() => {
        return sessions.filter((s) => s.isActive);
    }, [sessions]);

    const latestAdmissionSession = useMemo(() => {
        return sessions.find((s) => s.isCurrent && s.isActive);
    }, [sessions]);

    const filteredSessions = useMemo(() => {
        return sessions.filter((s) => {
            const matchesQuery = s.name.toLowerCase().includes(searchQuery.toLowerCase());
            let matchesStatus = true;
            if (statusFilter === "RUNNING") {
                matchesStatus = s.isActive;
            } else if (statusFilter === "COMPLETED") {
                matchesStatus = !s.isActive;
            }
            return matchesQuery && matchesStatus;
        });
    }, [sessions, searchQuery, statusFilter]);

    const handleToggleRunning = (session: IAcademicSession) => {
        startTransition(async () => {
            const res = await toggleSessionStatus(session.id);
            if (res.success) {
                toast.success(res.message);
            } else {
                toast.error(res.message);
            }
        });
    };

    const handleSetLatestAdmission = (session: IAcademicSession) => {
        startTransition(async () => {
            const res = await setCurrentAcademicSession(session.id);
            if (res.success) {
                toast.success(res.message);
            } else {
                toast.error(res.message);
            }
        });
    };

    const handleDelete = () => {
        if (!sessionToDelete) return;
        startTransition(async () => {
            const res = await deleteAcademicSession(sessionToDelete.id);
            if (res.success) {
                toast.success(res.message);
                setSessionToDelete(null);
            } else {
                toast.error(res.message);
            }
        });
    };

    // Helper to calculate BTEB batch label
    const getBatchSemesterHint = (name: string) => {
        const match = name.match(/(\d{4})/);
        if (!match) return "";
        const startYear = parseInt(match[1], 10);
        const currentYear = new Date().getFullYear();
        const diff = currentYear - startYear;

        if (diff === 0) return "1st & 2nd Semester (Year 1)";
        if (diff === 1) return "3rd & 4th Semester (Year 2)";
        if (diff === 2) return "5th & 6th Semester (Year 3)";
        if (diff === 3) return "7th & 8th Semester (Year 4)";
        if (diff > 3) return "Graduated / Passed Out Batch";
        return "Upcoming Academic Session";
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
                <div>
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground flex items-center gap-2.5">
                        <CalendarRange className="h-6 w-6 text-primary" />
                        Academic Sessions &amp; Running Batches
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Manage all concurrent polytechnic academic sessions from 1st to 8th semester.
                    </p>
                </div>
                <Button
                    onClick={() => setAddDialogOpen(true)}
                    className="gap-2 shadow-xs shrink-0"
                >
                    <Plus className="h-4 w-4" />
                    Add Session
                </Button>
            </div>

            {/* Polytechnic Real-World Context Notice */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
              
                <div className="text-xs space-y-1">
                    <p className="font-bold text-foreground">
                        BTEB Multi-Session Structure:
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                        At any given time, 4 separate batches attend classes concurrently on campus (1st/2nd, 3rd/4th, 5th/6th, and 7th/8th semesters). Keep each active batch marked as <strong>&quot;Running&quot;</strong> so class routines and attendance remain active simultaneously.
                    </p>
                </div>
            </div>

            {/* Metric / Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border bg-emerald-500/10 border-emerald-500/20 p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                            Active Running Sessions
                        </p>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300 mt-2">
                        {runningSessions.length} {runningSessions.length === 1 ? "Batch" : "Batches"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                        Currently active in campus classes &amp; routines
                    </p>
                </div>

                <div className="rounded-xl border bg-card p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-primary uppercase tracking-wider">
                            Latest Admission Session
                        </p>
                        <Star className="h-4 w-4 text-primary fill-primary/30" />
                    </div>
                    <p className="text-2xl font-bold text-primary mt-2">
                        {latestAdmissionSession ? latestAdmissionSession.name : "Not Set"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                        Most recently admitted 1st semester batch
                    </p>
                </div>

                <div className="rounded-xl border bg-card p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Total Recorded Sessions
                        </p>
                        <Layers className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-2xl font-bold mt-2">{sessions.length}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                        All past and current batch records in database
                    </p>
                </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-muted/30 p-3 rounded-xl border border-border/40">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search session (e.g. 2024)..."
                        className="pl-9 h-9 text-xs bg-background"
                    />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {(
                        [
                            { key: "ALL", label: "All Sessions" },
                            { key: "RUNNING", label: "Running Batches" },
                            { key: "COMPLETED", label: "Graduated / Archived" },
                        ] as const
                    ).map((f) => (
                        <button
                            key={f.key}
                            type="button"
                            onClick={() => setStatusFilter(f.key)}
                            className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
                                statusFilter === f.key
                                    ? "bg-primary text-primary-foreground shadow-xs"
                                    : "bg-background text-muted-foreground hover:text-foreground border border-border/60"
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sessions Table */}
            <div className="rounded-xl border bg-card shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 border-b text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            <tr>
                                <th className="px-5 py-3.5">Session Name</th>
                                <th className="px-5 py-3.5">Estimated Semester / Year</th>
                                <th className="px-5 py-3.5 text-center">Campus Status</th>
                                <th className="px-5 py-3.5 text-center">Routines &amp; Sections</th>
                                <th className="px-5 py-3.5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60">
                            {filteredSessions.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-5 py-12 text-center text-muted-foreground"
                                    >
                                        <CalendarRange className="h-10 w-10 mx-auto text-muted-foreground/40 mb-2" />
                                        <p className="font-semibold text-foreground">
                                            No academic sessions found
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Click &quot;Add Session&quot; above to create a new academic session.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredSessions.map((s) => (
                                    <tr
                                        key={s.id}
                                        className={`hover:bg-muted/30 transition-colors ${
                                            s.isActive ? "bg-emerald-500/[0.02]" : ""
                                        }`}
                                    >
                                        {/* Name & Indicators */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                                                        s.isActive
                                                            ? "bg-primary text-primary-foreground shadow-xs"
                                                            : "bg-muted text-muted-foreground"
                                                    }`}
                                                >
                                                    {s.name.slice(2, 4) || "S"}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-bold text-foreground text-sm">
                                                            Session {s.name}
                                                        </span>
                                                        {s.isCurrent && (
                                                            <Badge
                                                                variant="outline"
                                                                className="bg-primary/10 text-primary border-primary/20 text-[10px] font-semibold gap-1"
                                                            >
                                                                <Star className="h-2.5 w-2.5 fill-primary" />
                                                                Latest Admission
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-[11px] text-muted-foreground mt-0.5">
                                                        ID: {s.id.slice(0, 8)}...
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Semester / Year Hint */}
                                        <td className="px-5 py-4">
                                            <span className="text-xs font-semibold text-foreground/80 bg-muted/60 px-2.5 py-1 rounded-md border border-border/40">
                                                {getBatchSemesterHint(s.name)}
                                            </span>
                                        </td>

                                        {/* Running Status Toggle */}
                                        <td className="px-5 py-4 text-center">
                                            <button
                                                type="button"
                                                onClick={() => handleToggleRunning(s)}
                                                disabled={isActionPending}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                                    s.isActive
                                                        ? "bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800"
                                                        : "bg-muted text-muted-foreground border border-border hover:bg-muted/80"
                                                }`}
                                            >
                                                <Power className="h-3 w-3" />
                                                {s.isActive ? "Running" : "Archived"}
                                            </button>
                                        </td>

                                        {/* Routine & Section Count */}
                                        <td className="px-5 py-4 text-center">
                                            <span className="text-xs text-muted-foreground">
                                                {s._count?.routines ?? 0} routines · {s._count?.sections ?? 0} sections
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1.5">
                                                {!s.isCurrent && s.isActive && (
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleSetLatestAdmission(s)}
                                                        disabled={isActionPending}
                                                        className="text-[11px] h-7 px-2 text-muted-foreground hover:text-foreground"
                                                        title="Mark as the primary 1st semester admission session"
                                                    >
                                                        <Star className="h-3 w-3 mr-1" />
                                                        Set Latest
                                                    </Button>
                                                )}

                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => setEditingSession(s)}
                                                    className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer"
                                                >
                                                    <Edit2 className="h-3.5 w-3.5" />
                                                </Button>

                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => setSessionToDelete(s)}
                                                    className="h-8 w-8 text-destructive/80 hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Session Dialog */}
            <AddAcademicSessionDialog
                open={addDialogOpen}
                onOpenChange={setAddDialogOpen}
            />

            {/* Edit Session Dialog */}
            <EditAcademicSessionDialog
                session={editingSession}
                open={!!editingSession}
                onOpenChange={(open) => !open && setEditingSession(null)}
            />

            {/* Delete Confirmation Alert Dialog */}
            <AlertDialog
                open={!!sessionToDelete}
                onOpenChange={(open) => !open && setSessionToDelete(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-lg font-bold">
                            Delete Academic Session?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-sm">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-foreground">
                                &quot;Session {sessionToDelete?.name}&quot;
                            </span>
                            ?
                            <br />
                            <span className="text-xs text-muted-foreground mt-2 block">
                                Note: If any class routines or sections are linked to this session, it will be automatically deactivated instead of permanently deleted to preserve academic records.
                            </span>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isActionPending}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            disabled={isActionPending}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {isActionPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                "Yes, Delete"
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
