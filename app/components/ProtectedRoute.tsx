"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { UserRole } from "@/lib/types";

export default function ProtectedRoute({
    allowedRoles,
    children,
}: {
    allowedRoles?: UserRole[];
    children: React.ReactNode;
}) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (loading) return;
        if (!user) {
            router.replace(`/login?redirect=${encodeURIComponent(pathname || "/dashboard/buyer")}`);
            return;
        }
        if ((user as any).status === "blocked") {
            router.replace("/unauthorized?reason=blocked");
            return;
        }
        if (allowedRoles && !allowedRoles.includes(user.role)) {
            router.replace("/unauthorized");
        }
    }, [user, loading, allowedRoles, pathname, router]);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
            </div>
        );
    }
    if (!user || (user as any).status === "blocked") return null;
    if (allowedRoles && !allowedRoles.includes(user.role)) return null;

    return <>{children}</>;
}