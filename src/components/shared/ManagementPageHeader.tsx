"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ManagementPageHeaderProps {
    title: string;
    description?: string;

    action?: {
        icon: LucideIcon;
        label: string;
        onClick: () => void;
    };

    secondaryAction?: React.ReactNode;
    children?: React.ReactNode;
}

export default function ManagementPageHeader({
    title,
    description,
    action,
    secondaryAction,
    children,
}: ManagementPageHeaderProps) {
    const Icon = action?.icon;

    return (
        <div className="space-y-4 pb-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <h1 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-foreground truncate">
                        {title}
                    </h1>

                    {description && (
                        <p className="mt-1 max-w-2xl text-[13px] md:text-sm text-muted-foreground leading-relaxed">
                            {description}
                        </p>
                    )}
                </div>

                {(action || secondaryAction) && (
                    <div className="flex items-center gap-2 shrink-0">
                        {secondaryAction}

                        {action && (
                            <Button
                                onClick={action.onClick}
                                size="default"
                                className="h-9 px-3.5"
                            >
                                {Icon && <Icon className="h-4 w-4" />}
                                {action.label}
                            </Button>
                        )}
                    </div>
                )}
            </div>

            {children && (
                <div className="rounded-xl border border-border bg-card p-3.5 md:p-4">
                    {children}
                </div>
            )}
        </div>
    );
}
