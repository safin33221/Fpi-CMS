import AdminAnalyticsView from "@/components/module/admin/analytics/AdminAnalyticsView";
import { getAdminOverview } from "@/services/admin-dashboard/adminDashboard";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
    const overview = await getAdminOverview();

    return <AdminAnalyticsView data={overview} />;
}
