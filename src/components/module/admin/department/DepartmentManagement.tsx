"use client";

import { useState } from "react";
import ManagementTable from "@/components/shared/ManagementTable";
import { IDepartment } from "@/types/department";
import { DepartmentColumns } from "./DepartmentColumns";
import DepartmentLeadershipDialog, {
    TeacherOption,
} from "./DepartmentLeadershipDialog";

interface DepartmentManagementProps {
    departments: IDepartment[];
    teachers?: TeacherOption[];
}

export default function DepartmentManagement({
    departments,
    teachers = [],
}: DepartmentManagementProps) {
    const [editingDepartment, setEditingDepartment] =
        useState<IDepartment | null>(null);

    return (
        <div>
            <ManagementTable
                data={departments}
                columns={DepartmentColumns}
                getRowKey={(row) => row.id}
                onEdit={(row) => setEditingDepartment(row)}
            />

            <DepartmentLeadershipDialog
                department={editingDepartment}
                teachers={teachers}
                open={Boolean(editingDepartment)}
                onOpenChange={(open) => {
                    if (!open) setEditingDepartment(null);
                }}
            />
        </div>
    );
}
