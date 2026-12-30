"use client";

import React from "react";
import {
    Blocks,
    Edit,
    Eye,
    MoreHorizontal,
    Shield,
    Trash,
} from "lucide-react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

export interface columns<T> {
    header: string;
    accessor: keyof T | ((row: T) => React.ReactNode);
    className?: string;
    sortKey?: string;
    align?: "left" | "right" | "center";
}

interface ManagementTableProps<T> {
    data: T[];
    columns: columns<T>[];
    onView?: (row: T) => void;
    onEdit?: (row: T) => void;
    onDelete?: (row: T) => void;
    onToggleBlock?: (row: T) => void;
    isRowBlocked?: (row: T) => boolean;
    updateRole?: (row: T) => void;
    getRowKey: (row: T) => string;
    EmptyMessage?: string;
    isRefreshing?: boolean;
    isLoading?: boolean;
    skeletonRows?: number;
    toolbar?: React.ReactNode;
    selectable?: boolean;
    selectedKeys?: string[];
    onSelectionChange?: (keys: string[]) => void;
    bulkActions?: React.ReactNode;
    onRowClick?: (row: T) => void;
}

export default function ManagementTable<T>({
    data = [],
    columns = [],
    onView,
    onEdit,
    onDelete,
    onToggleBlock,
    isRowBlocked,
    updateRole,
    EmptyMessage = "No records match your current criteria.",
    getRowKey,
    isRefreshing = false,
    isLoading = false,
    skeletonRows = 6,
    toolbar,
    selectable = false,
    selectedKeys = [],
    onSelectionChange,
    bulkActions,
    onRowClick,
}: ManagementTableProps<T>) {
    const hasAction = Boolean(
        onEdit || onView || onDelete || onToggleBlock || updateRole
    );

    const allSelected =
        data.length > 0 &&
        data.every((row) => selectedKeys.includes(getRowKey(row)));

    const toggleAll = (checked: boolean) => {
        if (!onSelectionChange) return;
        if (checked) {
            onSelectionChange(data.map((row) => getRowKey(row)));
        } else {
            onSelectionChange([]);
        }
    };

    const toggleRow = (key: string, checked: boolean) => {
        if (!onSelectionChange) return;
        if (checked) {
            onSelectionChange([...selectedKeys, key]);
        } else {
            onSelectionChange(selectedKeys.filter((k) => k !== key));
        }
    };

    const colSpan =
        columns.length + (hasAction ? 1 : 0) + (selectable ? 1 : 0);

    return (
        <div className="mt-3 overflow-hidden rounded-xl border border-border bg-card">
            {/* Unified Table Toolbar */}
            {toolbar && (
                <div className="border-b border-border px-4 py-3 bg-card">
                    {toolbar}
                </div>
            )}

            {/* Contextual Bulk Action Bar */}
            {selectable && selectedKeys.length > 0 && (
                <div className="flex items-center justify-between gap-3 border-b border-border bg-primary/5 px-4 py-2.5 text-xs">
                    <span className="font-medium text-foreground tabular-nums">
                        {selectedKeys.length} selected
                    </span>
                    <div className="flex items-center gap-2">
                        {bulkActions}
                        <Button
                            variant="ghost"
                            size="xs"
                            onClick={() => onSelectionChange?.([])}
                        >
                            Clear
                        </Button>
                    </div>
                </div>
            )}

            <div className="relative overflow-x-auto">
                <Table>
                    <TableHeader className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-xs">
                        <TableRow className="border-b border-border hover:bg-transparent">
                            {selectable && (
                                <TableHead className="w-10 px-4">
                                    <Checkbox
                                        checked={allSelected}
                                        onCheckedChange={(checked) =>
                                            toggleAll(Boolean(checked))
                                        }
                                        aria-label="Select all rows"
                                    />
                                </TableHead>
                            )}

                            {columns.map((col, idx) => (
                                <TableHead
                                    key={idx}
                                    className={cn(
                                        "h-10 px-4 text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
                                        col.align === "right" && "text-right",
                                        col.align === "center" && "text-center",
                                        col.className
                                    )}
                                >
                                    {col.header}
                                </TableHead>
                            ))}

                            {hasAction && (
                                <TableHead className="h-10 w-16 px-4 text-right text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                    Actions
                                </TableHead>
                            )}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {isLoading || isRefreshing ? (
                            Array.from({ length: skeletonRows }).map((_, idx) => (
                                <TableRow
                                    key={`skeleton-${idx}`}
                                    className="h-12 border-b border-border/60 hover:bg-transparent"
                                >
                                    {selectable && (
                                        <TableCell className="px-4">
                                            <Skeleton className="h-4 w-4 rounded" />
                                        </TableCell>
                                    )}
                                    {columns.map((__, cIdx) => (
                                        <TableCell key={cIdx} className="px-4 py-3">
                                            <Skeleton className="h-4 w-full max-w-[160px]" />
                                        </TableCell>
                                    ))}
                                    {hasAction && (
                                        <TableCell className="px-4 text-right">
                                            <Skeleton className="ml-auto h-7 w-7 rounded-md" />
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))
                        ) : data.length === 0 ? (
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={colSpan} className="p-0">
                                    <EmptyState
                                        title="No records found"
                                        description={EmptyMessage}
                                    />
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.map((item) => {
                                const rowKey = getRowKey(item);
                                const isSelected = selectedKeys.includes(rowKey);

                                return (
                                    <TableRow
                                        key={rowKey}
                                        data-state={isSelected ? "selected" : undefined}
                                        onClick={
                                            onRowClick
                                                ? () => onRowClick(item)
                                                : undefined
                                        }
                                        className={cn(
                                            "h-12 border-b border-border/60 transition-colors duration-150 hover:bg-slate-50/80",
                                            isSelected && "bg-primary/5",
                                            onRowClick && "cursor-pointer"
                                        )}
                                    >
                                        {selectable && (
                                            <TableCell
                                                className="px-4"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <Checkbox
                                                    checked={isSelected}
                                                    onCheckedChange={(checked) =>
                                                        toggleRow(rowKey, Boolean(checked))
                                                    }
                                                    aria-label="Select row"
                                                />
                                            </TableCell>
                                        )}

                                        {columns.map((col, idx) => (
                                            <TableCell
                                                key={idx}
                                                className={cn(
                                                    "px-4 py-2.5 text-[13px] text-foreground",
                                                    col.align === "right" &&
                                                        "text-right tabular-nums",
                                                    col.align === "center" && "text-center",
                                                    col.className
                                                )}
                                            >
                                                {typeof col.accessor === "function"
                                                    ? col.accessor(item)
                                                    : String(item[col.accessor] ?? "—")}
                                            </TableCell>
                                        ))}

                                        {hasAction && (
                                            <TableCell
                                                className="px-4 text-right"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger
                                                        render={
                                                            <Button
                                                                variant="ghost"
                                                                size="icon-sm"
                                                                aria-label="Row actions"
                                                            />
                                                        }
                                                    >
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </DropdownMenuTrigger>

                                                    <DropdownMenuContent
                                                        align="end"
                                                        className="w-44 rounded-lg border-border shadow-md"
                                                    >
                                                        {onView && (
                                                            <DropdownMenuItem
                                                                onClick={() => onView(item)}
                                                            >
                                                                <Eye className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                                                View details
                                                            </DropdownMenuItem>
                                                        )}

                                                        {onEdit && (
                                                            <DropdownMenuItem
                                                                onClick={() => onEdit(item)}
                                                            >
                                                                <Edit className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                                                Edit
                                                            </DropdownMenuItem>
                                                        )}

                                                        {updateRole && (
                                                            <DropdownMenuItem
                                                                onClick={() => updateRole(item)}
                                                            >
                                                                <Shield className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                                                Update role
                                                            </DropdownMenuItem>
                                                        )}

                                                        {onToggleBlock && isRowBlocked && (
                                                            <DropdownMenuItem
                                                                onClick={() =>
                                                                    onToggleBlock(item)
                                                                }
                                                            >
                                                                <Blocks
                                                                    className={cn(
                                                                        "mr-2 h-3.5 w-3.5",
                                                                        isRowBlocked(item)
                                                                            ? "text-emerald-600"
                                                                            : "text-destructive"
                                                                    )}
                                                                />
                                                                {isRowBlocked(item)
                                                                    ? "Unblock"
                                                                    : "Block"}
                                                            </DropdownMenuItem>
                                                        )}

                                                        {onDelete && (
                                                            <DropdownMenuItem
                                                                onClick={() => onDelete(item)}
                                                                className="text-destructive focus:text-destructive"
                                                            >
                                                                <Trash className="mr-2 h-3.5 w-3.5" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        )}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
