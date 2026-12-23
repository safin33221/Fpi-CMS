"use client";

import React from "react";
import { Inbox, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
        icon?: LucideIcon;
    };
    className?: string;
}

export default function EmptyState({
    icon: Icon = Inbox,
    title,
    description,
    action,
    className,
}: EmptyStateProps) {
    const ActionIcon = action?.icon;

    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center py-12 px-6 text-center",
                className
            )}
        >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-muted/60 text-muted-foreground">
                <Icon className="h-5 w-5" />
            </div>

            <h3 className="mt-3.5 text-[15px] font-semibold text-foreground">
                {title}
            </h3>

            {description && (
                <p className="mt-1 max-w-sm text-[13px] text-muted-foreground leading-relaxed">
                    {description}
                </p>
            )}

            {action && (
                <Button
                    onClick={action.onClick}
                    size="sm"
                    className="mt-4"
                >
                    {ActionIcon && <ActionIcon className="h-3.5 w-3.5" />}
                    {action.label}
                </Button>
            )}
        </div>
    );
}
