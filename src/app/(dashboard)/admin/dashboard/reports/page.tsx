import AdminReportsCenter from "@/components/module/admin/reports/AdminReportsCenter";
import { getAdminReport } from "@/services/admin-dashboard/adminDashboard";
import { getAllDepartment } from "@/services/department/getDepartment";
import { IDepartment } from "@/types/department";

export const dynamic = "force-dynamic";

export default async function ReportsPage() {
    const [initialReport, departments] = await Promise.all([
        getAdminReport({ type: "departments" }),
        getAllDepartment(),
    ]);

    return (
        <AdminReportsCenter
            initialReport={initialReport}
            departments={(departments as IDepartment[] | null) ?? []}
        />
    );
}
