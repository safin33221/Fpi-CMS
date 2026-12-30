import { AcademicDepartments } from "@/components/module/public/home/AcademicDepartments";
import Hero from "@/components/module/public/home/Hero";
import { InstitutionalMetrics } from "@/components/module/public/home/InstitutionalMetrics";
import { NoticeBoard } from "@/components/module/public/home/NoticeBoard";
import { PrincipalMessage } from "@/components/module/public/home/PrincipalMessage";
import { QuickServices } from "@/components/module/public/home/QuickServices";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <InstitutionalMetrics />
      <PrincipalMessage />
      <NoticeBoard />
      <AcademicDepartments />
      <QuickServices />
    </div>
  );
}
