import AuditLogTableView from "@/components/module/executive/AuditLogTableView";
import { getSystemAuditLogs } from "@/services/executive/executiveDashboard";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{
    page?: string;
    action?: string;
    entityType?: string;
    fromDate?: string;
    toDate?: string;
    search?: string;
  }>;
}

export default async function PrincipalAuditLogsPage({ searchParams }: Props) {
  const params = await searchParams;
  const data = await getSystemAuditLogs({
    page: params.page ? Number(params.page) : 1,
    action: params.action,
    entityType: params.entityType,
    fromDate: params.fromDate,
    toDate: params.toDate,
    search: params.search,
  });

  return (
    <AuditLogTableView
      initialData={data}
      basePath="/principal/dashboard/audit-logs"
      initialFilters={params}
    />
  );
}
