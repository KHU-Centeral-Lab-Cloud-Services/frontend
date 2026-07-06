"use client"

import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import { ROUTES } from "@/constants/config";
import { USER_DASHBOARD } from "@/constants/ui";
import { useAuth } from "@/src/lib/auth/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UserDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    const logoutClickHandler = () => {
        logout();
        router.push(ROUTES.AUTH.SIGNIN)
    }

    return (
        <div className="min-h-screen overflow-auto bg-background flex p-4 flex-row gap-4">
            <header className="lg:hidden w-full bg-background fixed top-0 left-0 z-50 shadow-md p-4 flex justify-between items-center">
                <Button
                    variant="ghost"
                    onClick={toggleSidebar}
                    className="text-gray-600 focus:outline-none"
                >
                    <Icon>menu</Icon>
                </Button>
            </header>
            <div className="mt-16 lg:mt-0"></div>
            <aside
                className={`${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
                    } fixed top-0 right-0 z-40 w-64 bg-backgroundDashboard shadow-md p-4 lg:static lg:translate-x-0 lg:w-1/5 lg:sticky lg:top-0 transition-transform duration-300 rounded-lg`}
            >
                <div className="flex flex-col gap-4 p-4 text-center mb-4">
                    <span className="text-bold">{`${user?.firstName || ""} ${user?.lastName || ""}`}</span>
                    <span>{user?.email}</span>
                </div>
                <nav className="space-y-1">
                    <Link href={ROUTES.USER_DASHBOARD.BUY}>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-2 py-6 rounded-lg hover:bg-gray-200 transition"
                        >
                            <Icon>home-alt</Icon>
                            <span>{USER_DASHBOARD.ROOT_LINK_TEXT}</span>
                        </Button>
                    </Link>
                    {/* <Link href={ROUTES.USER_DASHBOARD.BUY}>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-2 py-6 rounded-lg hover:bg-gray-200 transition"
                        >
                            <Icon>cart</Icon>
                            {USER_DASHBOARD.BUY}
                        </Button>
                    </Link>                     */}
                    <Link href={ROUTES.USER_DASHBOARD.MY_VPS}>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-2 py-6 rounded-lg hover:bg-gray-200 transition"
                        >
                            <Icon>bar-chart-square</Icon>
                            {USER_DASHBOARD.MY_VPS}
                        </Button>
                    </Link>
                    {/* <Link href={ROUTES.USER_DASHBOARD.PROFILE}>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-2 py-6 rounded-lg hover:bg-gray-200 transition"
                        >
                            <Icon>user</Icon>
                            <span>{USER_DASHBOARD.PROFILE_LINK_TEXT}</span>
                        </Button>
                    </Link> */}

                    <div className="flex-1">
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-base text-black text-right font-normal flex items-center gap-4 px-2 py-6 rounded-lg hover:bg-gray-200 transition"
                            onClick={logoutClickHandler}
                        >
                            <Icon>log-out</Icon>
                            {USER_DASHBOARD.LOGOUT}
                        </Button>
                    </div>
                </nav>
            </aside>
            {/* بخش اصلی صفحه */}
            <main className="flex-grow bg-backgroundDashboard p-6 lg:max-w-[80%] rounded-lg shadow-md overflow-auto">
                {' '}
                {/* فاصله محتوا از هدر */}
                {children}
            </main>
        </div>
    )
}