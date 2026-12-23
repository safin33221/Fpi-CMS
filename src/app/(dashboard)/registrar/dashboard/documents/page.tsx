import DocumentVerificationManagement from "@/components/module/register/documents/DocumentVerificationManagement";
import { getAllDepartment } from "@/services/department/getDepartment";
import { getRegistrarDocuments } from "@/services/registrar/registrarDashboard";
import { IDepartment } from "@/types/department";

export const dynamic = "force-dynamic";

export default async function RegistrarDocumentsPage() {
    const [records, departments] = await Promise.all([
        getRegistrarDocuments(),
        getAllDepartment(),
    ]);

    return (
        <DocumentVerificationManagement
            initialRecords={records}
            departments={(departments as IDepartment[] | null) ?? []}
        />
    );
}
