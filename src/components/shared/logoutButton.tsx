"use client";

import { logoutUser } from "@/services/auth/logout";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface LogoutButtonProps {
    compact?: boolean;
    className?: string;
}

export default function LogoutButton({ compact = false, className }: LogoutButtonProps) {
    const router = useRouter();
    const [isPending, setIsPending] = useState(false);

    const handleLogout = async () => {
        setIsPending(true);
        try {
            const result = await logoutUser();
            if (result.success) {
                router.replace("/login");
            } else {
                console.error("Logout failed");
            }
        } catch (error) {
            console.error("Unexpected error during logout:", error);
        } finally {
            setIsPending(false);
        }
    };

    return (
        <button
            type="button"
            title={compact ? "Logout" : undefined}
            className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors duration-150 hover:bg-[#FFF1F2] hover:text-[#BE123C] disabled:opacity-50",
                compact && "justify-center px-2",
                className
            )}
            onClick={handleLogout}
            disabled={isPending}
        >
            <LogOut className="h-4 w-4 shrink-0" />
            {!compact && (
                <span>{isPending ? "Signing out..." : "Sign out"}</span>
            )}
        </button>
    );
}
