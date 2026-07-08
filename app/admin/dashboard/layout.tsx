"use client"

import { useState } from "react";
import AdminSidebar from "@/components/layout/AdminSidebar";
// import AdminHeader from "@/components/layout/AdminHeader";

export default function AdminDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="h-screen overflow-hidden bg-background flex pt-16 pl-[139px] pb-[111px] pr-0 flex-row gap-4">
            {/* سایدبار سمت راست */}
            <AdminSidebar isSidebarOpen={isSidebarOpen} />

            {/* بخش اصلی (سمت چپ سایدبار) */}
            <div className="flex flex-col flex-1 overflow-hidden w-full lg:w-4/5">
                
                {/* هدر بالای داشبورد */}
                {/* <AdminHeader toggleSidebar={toggleSidebar} /> */}
                
                {/* محتوای صفحات داشبورد */}
                <main className="flex-grow bg-backgroundDashboard p-6 rounded-lg shadow-sm overflow-y-auto relative">
                    {/* لایه تاریک برای موبایل وقتی سایدبار باز است */}
                    {isSidebarOpen && (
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
