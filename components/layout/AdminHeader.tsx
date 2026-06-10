"use client"

import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import Link from "next/link";
import Image from "next/image";
import icon from '@/public/images/icon.png';
import AuthButton from "../ui/AuthButton";

export default function AdminHeader({ toggleSidebar }: { toggleSidebar: () => void }) {
    // گرفتن تاریخ روز (اختیاری)
    const today = new Date().toLocaleDateString('fa-IR');

    return (
        <header className="bg-backgroundDashboard shadow-sm rounded-lg mb-4 p-4 flex justify-between items-center w-full">
            {/* دکمه منوی موبایل و لوگو */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={toggleSidebar} className="lg:hidden text-gray-600 focus:outline-none">
                    <Icon>menu</Icon>
                </Button>
                
                <div className="hidden lg:flex items-center gap-6">
                    <Link href="/">
                        <Image height={40} src={icon} alt="icon" />
                    </Link>
                    <nav className="flex gap-4 text-sm font-medium">
                        <Link href="/vps">خرید ماشین مجازی</Link>
                        <Link href="/pricing">لیست قیمت ها</Link>
                    </nav>
                </div>
            </div>

            {/* تاریخ و حساب کاربری */}
            <div className="flex items-center gap-6">
                <span className="text-sm text-gray-500 hidden md:block">تاریخ امروز : {today}</span>
                <AuthButton />
            </div>
        </header>
    );
}
