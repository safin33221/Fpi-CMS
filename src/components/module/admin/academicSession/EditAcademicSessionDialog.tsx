"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "react-hot-toast";
import { CalendarRange, Loader2 } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateAcademicSession } from "@/services/academicSession/updateAcademicSession";
import { IAcademicSession } from "@/types/academicSession";

interface Props {
    session: IAcademicSession | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function EditAcademicSessionDialog({
    session,
    open,
    onOpenChange,
}: Props) {
    const [name, setName] = useState(session?.name ?? "");
    const [startDate, setStartDate] = useState(
        session?.startDate ? session.startDate.split("T")[0] : ""
    );
    const [endDate, setEndDate] = useState(
        session?.endDate ? session.endDate.split("T")[0] : ""
    );
    const [isCurrent, setIsCurrent] = useState(session?.isCurrent ?? false);
    const [isActive, setIsActive] = useState(session?.isActive ?? true);
    const [error, setError] = useState<string | null>(null);
    const [prevSessionId, setPrevSessionId] = useState<string | null>(session?.id ?? null);

    const [isPending, startTransition] = useTransition();

    if (session && session.id !== prevSessionId) {
        setPrevSessionId(session.id);
        setName(session.name);
        setStartDate(session.startDate ? session.startDate.split("T")[0] : "");
        setEndDate(session.endDate ? session.endDate.split("T")[0] : "");
        setIsCurrent(session.isCurrent);
        setIsActive(session.isActive);
        setError(null);
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!session) return;
        setError(null);

        if (!name.trim()) {
            setError("Please enter an academic session name");
            return;
        }

        if (startDate && endDate && new Date(endDate) <= new Date(startDate)) {
            setError("End date must be after the start date");
            return;
        }

        startTransition(async () => {
            const res = await updateAcademicSession(session.id, {
                name: name.trim(),
                startDate: startDate || undefined,
                endDate: endDate || undefined,
                isCurrent,
                isActive,
            });

            if (res.success) {
                toast.success(res.message);
                onOpenChange(false);
            } else {
                setError(res.message);
                toast.error(res.message);
            }
        });
    };

    if (!session) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-xl md:max-w-2xl">
                <DialogHeader>
                    <div className="flex items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                            <CalendarRange className="h-5 w-5" />
                        </div>
                        <div>
                            <DialogTitle className="text-xl font-bold">
                                Edit Academic Session
                            </DialogTitle>
                            <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                                Update the session name, duration, or active status.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 py-2">
                    {error && (
                        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive font-medium">
                            {error}
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <Label htmlFor="edit-session-name" className="text-xs font-semibold">
                            Session Name
                        </Label>
                        <Input
                            id="edit-session-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="h-10 text-sm"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="edit-start-date" className="text-xs font-semibold">
                                Start Date
                            </Label>
                            <Input
                                id="edit-start-date"
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="h-10 text-sm"
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="edit-end-date" className="text-xs font-semibold">
                                End Date
                            </Label>
                            <Input
                                id="edit-end-date"
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="h-10 text-sm"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-3 pt-1">
                        <div className="flex items-center gap-3 p-3 rounded-lg border border-border/60 bg-muted/20">
                            <input
                                type="checkbox"
                                id="edit-is-current"
                                checked={isCurrent}
                                onChange={(e) => setIsCurrent(e.target.checked)}
                                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                            />
                            <Label
                                htmlFor="edit-is-current"
                                className="text-xs cursor-pointer select-none font-medium text-foreground"
                            >
                                <span className="font-semibold block">Current Session</span>
                                <span className="text-muted-foreground text-[11px]">
                                    Designates this session as the primary latest admission batch on campus.
                                </span>
                            </Label>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-lg border border-border/60 bg-muted/20">
                            <input
                                type="checkbox"
                                id="edit-is-active"
                                checked={isActive}
                                onChange={(e) => setIsActive(e.target.checked)}
                                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                            />
                            <Label
                                htmlFor="edit-is-active"
                                className="text-xs cursor-pointer select-none font-medium text-foreground"
                            >
                                <span className="font-semibold block">Active Status</span>
                                <span className="text-muted-foreground text-[11px]">
                                    When inactive, new class routines or subject assignments cannot be created for this session.
                                </span>
                            </Label>
                        </div>
                    </div>

                    <DialogFooter className="pt-2 gap-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isPending}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending} className="gap-2">
                            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

