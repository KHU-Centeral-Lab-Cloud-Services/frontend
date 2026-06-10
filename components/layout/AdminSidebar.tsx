"use client"

import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import { ROUTES } from "@/constants/config";
import { ADMIN_DASHBOARD } from "@/constants/ui";
import { useAuth } from "@/lib/auth/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminSidebar({ isSidebarOpen }: { isSidebarOpen: boolean }) {
    const { user, logout } = useAuth();
    const router = useRouter();

    const logoutClickHandler = () => {
        logout();
        router.push(ROUTES.AUTH.SIGNIN);
    };

    return (
        <aside
            className={`${
                isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
            } fixed top-0 right-0 z-40 w-64 bg-backgroundDashboard shadow-md h-full flex flex-col p-4 lg:static lg:translate-x-0 lg:w-1/5 lg:sticky lg:top-0 transition-transform duration-300 rounded-lg`}
        >
            <div className="flex flex-col gap-4 p-4 text-center mb-4 border-b pb-6">
                <span className="font-bold">{`${user?.firstName || ""} ${user?.lastName || ""}`}</span>
                <span className="text-sm text-gray-500">{user?.email}</span>
            </div>
            
            <nav className="space-y-2 flex-1">
                <Link href={ROUTES.ADMIN_DASHBOARD.ROOT}>
                    <Button variant="ghost" className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-4 py-6 rounded-lg hover:bg-gray-200 transition">
                        <Icon>home-alt</Icon>
                        <span>{ADMIN_DASHBOARD.ROOT_LINK_TEXT}</span>
                    </Button>
                </Link>
                <Link href={ROUTES.ADMIN_DASHBOARD.ALL_VPS}>
                    <Button variant="ghost" className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-4 py-6 rounded-lg hover:bg-gray-200 transition">
                        <Icon>server</Icon>
                        <span>{ADMIN_DASHBOARD.ALL_VPS}</span>
                    </Button>
                </Link>
                <Link href={ROUTES.ADMIN_DASHBOARD.CREATE_VPS}>
                    <Button variant="ghost" className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-4 py-6 rounded-lg hover:bg-gray-200 transition">
                        <Icon>plus</Icon>
                        <span>{ADMIN_DASHBOARD.CREATE_VPS}</span>
                    </Button>
                </Link>
            </nav>

            <div className="mt-auto pt-4 border-t">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-base text-red-500 hover:text-red-600 text-right font-normal flex items-center gap-4 px-4 py-6 rounded-lg hover:bg-red-50 transition"
                    onClick={logoutClickHandler}
                >
                    <Icon>log-out</Icon>
                    <span>{ADMIN_DASHBOARD.LOGOUT}</span>
                </Button>
            </div>
        </aside>
    );
}
