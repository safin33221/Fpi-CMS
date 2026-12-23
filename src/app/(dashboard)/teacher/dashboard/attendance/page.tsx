import TeacherAttendanceView from "@/components/module/teacher/TeacherAttendanceView";
import { getAllRooms } from "@/services/room/getAllRooms";
import { getTeacherClasses } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

interface Props {
    searchParams: Promise<{ classId?: string; mode?: string }>;
}

export default async function TeacherAttendancePage({ searchParams }: Props) {
    const [{ classId, mode }, classes, rooms] = await Promise.all([
        searchParams,
        getTeacherClasses(),
        getAllRooms().catch(() => []),
    ]);

    return (
        <TeacherAttendanceView
            classes={classes}
            rooms={rooms}
            initialClassId={classId}
            initialMode={mode === "manual" ? "manual" : "qr"}
        />
    );
}
