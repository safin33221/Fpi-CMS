import StudentOverview from "@/components/module/student/StudentOverview";
import {
  getStudentFees,
  getStudentOverview,
} from "@/services/student/studentDashboard";

export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
  const [overview, fees] = await Promise.all([
    getStudentOverview(),
    getStudentFees(),
  ]);

  return <StudentOverview data={overview} fees={fees} />;
}
