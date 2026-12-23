import StudentManagement from "@/components/module/student/StudentManagement";
import StudentManagementHeader from "@/components/module/student/StudentManagementHeader";
import { getAllStudent } from "@/services/student/student";

export const dynamic = "force-dynamic";

export default async function AdminStudentsPage() {
    const students = await getAllStudent().catch(() => []);

    return (
        <div className="space-y-4">
            <StudentManagementHeader />
            <StudentManagement students={students ?? []} />
        </div>
    );
}
