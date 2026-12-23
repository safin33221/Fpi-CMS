import AdminSystemSettings from "@/components/module/admin/settings/AdminSystemSettings";
import { getAllAcademicSessions } from "@/services/academicSession/getAllAcademicSessions";
import { getSystemHealth } from "@/services/admin-dashboard/adminDashboard";

export const dynamic = "force-dynamic";

export default async function SettingPage() {
    const [health, sessions] = await Promise.all([
        getSystemHealth(),
        getAllAcademicSessions(),
    ]);

    return <AdminSystemSettings health={health} sessions={sessions} />;
}
