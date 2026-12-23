import TeacherClassesView from "@/components/module/teacher/TeacherClassesView";
import { getTeacherClasses } from "@/services/teacher/teacherDashboard";

export const dynamic = "force-dynamic";

export default async function TeacherClassesPage() {
    const classes = await getTeacherClasses();

    return <TeacherClassesView classes={classes} />;
}
