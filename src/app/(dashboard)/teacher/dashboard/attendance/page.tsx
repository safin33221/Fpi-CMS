import TeacherAttendanceView from "@/components/module/teacher/TeacherAttendanceView";
import { getTeacherClasses } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

interface Props {
    searchParams: Promise<{ classId?: string; mode?: string }>;
}

export default async function TeacherAttendancePage({ searchParams }: Props) {
    const [{ classId, mode }, classes] = await Promise.all([
        searchParams,
        getTeacherClasses(),
    ]);

    return (
        <TeacherAttendanceView
            classes={classes}
            initialClassId={classId}
            initialMode={mode === "manual" ? "manual" : "qr"}
        />
    );
}
