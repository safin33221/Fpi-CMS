import DepartmentAttendanceView from "@/components/module/departmentHead/attendance/DepartmentAttendanceView";
import { getAllSemester } from "@/services/semester/getAllSemester";
import { getAllStudent } from "@/services/student/student";
import { getAllSubjectAssignments } from "@/services/subject-assignment/getAllSubjectAssignments";
import { myProfile } from "@/services/user/my-profile";
import { ISubjectAssignment } from "@/types/assignment";
import { ISemester } from "@/types/semester";
import { IStudent } from "@/types/student";
import { IUser } from "@/types/user";

export const dynamic = "force-dynamic";

export default async function DepartmentAttendancePage() {
    const profile: IUser = await myProfile();
    const departmentId = profile?.teacher?.department?.id;
    const departmentName = profile?.teacher?.department?.name ?? "Department";

    const [students, semesters, assignments] = await Promise.all([
        departmentId
            ? getAllStudent({ departmentId }).catch(() => [])
            : Promise.resolve([]),
        getAllSemester().catch(() => []),
        getAllSubjectAssignments().catch(() => []),
    ]);

    return (
        <DepartmentAttendanceView
            departmentName={departmentName}
            students={(students as IStudent[]) ?? []}
            semesters={(semesters as ISemester[]) ?? []}
            assignments={(assignments as ISubjectAssignment[]) ?? []}
        />
    );
}
