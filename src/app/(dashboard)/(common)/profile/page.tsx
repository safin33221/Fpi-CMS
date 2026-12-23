import AboutCard from "@/components/module/common/profile/AboutCard";
import ProfileHero from "@/components/module/common/profile/ProfileHero";
import SecurityCard from "@/components/module/common/profile/SecurityCard";
import StudentCard from "@/components/module/common/profile/StudentCard";
import TeacherCard from "@/components/module/common/profile/TeacherCard";
import TimelineCard from "@/components/module/common/profile/TimelineCard";
import MobileProfileView from "@/components/mobile/MobileProfileView";

import { myProfile } from "@/services/user/my-profile";
import { UserRole } from "@/types/enum";
import { IUser } from "@/types/user";

export default async function ProfilePage() {
  const user: IUser = await myProfile();

  if (
    user &&
    (user.role === UserRole.STUDENT || user.role === UserRole.TEACHER)
  ) {
    return <MobileProfileView user={user} />;
  }

  return (
    <div className="mx-auto space-y-8">
      <ProfileHero user={user} />

      <div className="grid gap-8 xl:grid-cols-12">
        <aside className="space-y-8 xl:col-span-4">
          <AboutCard user={user} />
          <SecurityCard user={user} />
        </aside>

        <main className="space-y-8 xl:col-span-8">
          {user.student && <StudentCard user={user} />}
          {user.teacher && <TeacherCard user={user} />}
          <TimelineCard user={user} />
        </main>
      </div>
    </div>
  );
}
