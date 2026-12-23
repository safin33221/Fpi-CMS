import AdminOverviewDashboard from "@/components/module/admin/overview/AdminOverviewDashboard";
import { getAdminOverview } from "@/services/admin-dashboard/adminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
    const overview = await getAdminOverview();

    return <AdminOverviewDashboard data={overview} />;
}
