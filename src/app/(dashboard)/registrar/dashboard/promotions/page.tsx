import SemesterPromotionManagement from "@/components/module/register/promotions/SemesterPromotionManagement";
import { getAllDepartment } from "@/services/department/getDepartment";
import { getRegistrarRegistrations } from "@/services/registrar/registrarDashboard";
import { getAllSemester } from "@/services/semester/getAllSemester";
import { IDepartment } from "@/types/department";
import { ISemester } from "@/types/semester";

export const dynamic = "force-dynamic";

export default async function RegistrarPromotionsPage() {
    const [records, departments, semesters] = await Promise.all([
        getRegistrarRegistrations(),
        getAllDepartment(),
        getAllSemester().catch(() => []),
    ]);

    return (
        <SemesterPromotionManagement
            initialRecords={records}
            departments={(departments as IDepartment[] | null) ?? []}
            semesters={(semesters as ISemester[]) ?? []}
        />
    );
}
