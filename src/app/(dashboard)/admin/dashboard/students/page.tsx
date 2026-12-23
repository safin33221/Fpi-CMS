import StudentManagement from "@/components/module/student/StudentManagement";
import StudentManagementHeader from "@/components/module/student/StudentManagementHeader";
import { getAllDepartment } from "@/services/department/getDepartment";
import { getAllSemester } from "@/services/semester/getAllSemester";
import { getAllStudent } from "@/services/student/student";

export const dynamic = "force-dynamic";

export default async function AdminStudentsPage() {
    const [students, departments, semesters] = await Promise.all([
        getAllStudent().catch(() => []),
        getAllDepartment().catch(() => []),
        getAllSemester().catch(() => []),
    ]);

    return (
        <div className="space-y-4">
            <StudentManagementHeader />
            <StudentManagement
                students={students ?? []}
                departments={departments ?? []}
                semesters={semesters ?? []}
                isAdmin={true}
            />
        </div>
    );
}
