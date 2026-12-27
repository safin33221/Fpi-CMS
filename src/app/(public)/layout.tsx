export const dynamic = "force-dynamic";

import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { Footer } from "@/components/common/Footer";
import NavbarWarper from "@/components/shared/NavbarWarper";
import Navbar from "@/components/shared/Navbar";
import { getDefaultDashboard } from "@/lib/auth-utils";
import { isPublicPortalEnabled } from "@/lib/public-portal";
import { getCookies } from "@/services/auth/tokenHandler";
import { myProfile } from "@/services/user/my-profile";
import { IUser } from "@/types/user";

interface PublicLayoutProps {
    children: ReactNode;
}

export default async function PublicLayout({
    children,
}: PublicLayoutProps) {
    if (!isPublicPortalEnabled()) {
        const accessToken = await getCookies("accessToken");
        if (accessToken) {
            const user: IUser | null = await myProfile();
            if (user?.role) {
                redirect(getDefaultDashboard(user.role));
            }
        }
        redirect("/login");
    }

    return (
        <>
            <NavbarWarper />

            <Navbar />
            <main>{children}</main>

            <Footer />
        </>
    );
}