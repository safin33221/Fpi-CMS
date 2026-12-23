import DepartmentManagement from "@/components/module/admin/department/DepartmentManagement";
import DepartmentManagementHeader from "@/components/module/admin/department/DepartmentManagementHeader";
import { TeacherOption } from "@/components/module/admin/department/DepartmentLeadershipDialog";
import { getAllDepartment } from "@/services/department/getDepartment";
import { getAllStaff } from "@/services/staff/getStaff";
import { IDepartment } from "@/types/department";
import { IUser } from "@/types/user";

export const dynamic = "force-dynamic";

export default async function Page() {
    const [departments, staff]: [IDepartment[], IUser[]] = await Promise.all([
        getAllDepartment(),
        getAllStaff().catch(() => []),
    ]);

    const teachers: TeacherOption[] = (staff || [])
        .filter((u) => Boolean(u.teacher))
        .map((u) => ({
            id: u.teacher!.id,
            teacherId: u.teacher!.teacherId,
            name: u.name,
            designation: u.teacher!.designation,
            departmentId: u.teacher!.departmentId,
        }));

    return (
        <div className="space-y-4">
            <DepartmentManagementHeader />
            <DepartmentManagement
                departments={departments || []}
                teachers={teachers}
            />
        </div>
    );
}
