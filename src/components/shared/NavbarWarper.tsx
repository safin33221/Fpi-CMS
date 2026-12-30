import { getDefaultDashboard } from "@/lib/auth-utils";
import { getCookies } from "@/services/auth/tokenHandler";
import { myProfile } from "@/services/user/my-profile";
import type { IUser } from "@/types/user";
import UtilityBar from "./UtilityBar";

export default async function NavbarWarper() {
  const accessToken = await getCookies("accessToken");
  const user: IUser | null = accessToken ? await myProfile() : null;
  const hasAuthCookie = Boolean(accessToken && user);
  const defaultDashboard = user?.role ? getDefaultDashboard(user.role) : "/login";

  return (
    <UtilityBar
      user={user}
      hasAuthCookie={hasAuthCookie}
      defaultDashboard={defaultDashboard}
    />
  );
}
