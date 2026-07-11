"use client"

import { useState } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/layout/AdminSidebar";
// import AdminHeader from "@/components/layout/AdminHeader";
import { ROUTES } from "@/constants/config";

const NO_SIDEBAR_ROUTES: string[] = [
    ROUTES.ADMIN_DASHBOARD.CREATE_SERVICE,
];

export default function AdminDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();
    const hideSidebar = NO_SIDEBAR_ROUTES.some((route) => pathname.startsWith(route));


    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="h-screen overflow-hidden bg-background flex pl-[139px] pb-[111px] pr-0 flex-row">
            {/* سایدبار سمت راست */}
            {!hideSidebar && <AdminSidebar isSidebarOpen={isSidebarOpen} />}

            {/* بخش اصلی (سمت چپ سایدبار) */}
            <div className={`flex flex-col flex-1 overflow-hidden w-full ${hideSidebar ? "" : "lg:w-4/5"}`}>
                
                {/* هدر بالای داشبورد */}
                {/* <AdminHeader toggleSidebar={toggleSidebar} /> */}
                
                {/* محتوای صفحات داشبورد */}
                <main className="flex-grow bg-backgroundDashboard rounded-lg shadow-sm overflow-y-auto relative">
                    {/* لایه تاریک برای موبایل وقتی سایدبار باز است */}
                    {isSidebarOpen && !hideSidebar && (
                        <div
                            className="absolute inset-0 bg-black/20 z-30 lg:hidden rounded-lg"
                            onClick={toggleSidebar}
                        />
                    )}
                    
                    {children}
                </main>
            </div>
        </div>
    );
}
