import RegistrarOverviewDashboard from "@/components/module/register/overview/RegistrarOverviewDashboard";
import { getRegistrarOverview } from "@/services/registrar/registrarDashboard";

export const dynamic = "force-dynamic";

export default async function RegistrarDashboardPage() {
    const overview = await getRegistrarOverview();

    return <RegistrarOverviewDashboard data={overview} />;
}
