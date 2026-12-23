import ExecutiveOverviewView from "@/components/module/executive/ExecutiveOverviewView";
import { getExecutiveOverview } from "@/services/executive/executiveDashboard";

export const dynamic = "force-dynamic";

export default async function PrincipalDashboardPage() {
  const data = await getExecutiveOverview();

  return (
    <ExecutiveOverviewView
      data={data}
      auditLogsHref="/principal/dashboard/audit-logs"
    />
  );
}
