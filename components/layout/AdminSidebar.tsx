"use client"

import { Icon } from "@/components/common/icon";
import { ROUTES } from "@/constants/config";
import { ADMIN_DASHBOARD } from "@/constants/ui";
import { useAuth } from "@/src/lib/auth/AuthContext";
import { cn } from "@/src/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import logo from "@/public/images/landing/logo.png";

type MenuItem = {
    href: string;
    label: string;
    icon: string;
    solid?: boolean;
};

const MENU_ITEMS: MenuItem[] = [
    { href: ROUTES.ADMIN_DASHBOARD.CUSTOMERS,
      label: ADMIN_DASHBOARD.CUSTOMERS,
      icon: "/icons/server/User_light.svg" },
    { href: ROUTES.ADMIN_DASHBOARD.SERVICES,
      label: ADMIN_DASHBOARD.SERVICES,
      icon: "/icons/server/Atom_light.svg" },
    { href: ROUTES.ADMIN_DASHBOARD.REQUESTS,
      label: ADMIN_DASHBOARD.REQUESTS,
      icon: "/icons/server/notebook_light.svg" },
    { href: ROUTES.ADMIN_DASHBOARD.STAFF,
      label: ADMIN_DASHBOARD.STAFF,
      icon: "/icons/server/User_alt_duotone.svg" },
    { href: ROUTES.ADMIN_DASHBOARD.LABS,
      label: ADMIN_DASHBOARD.LABS, 
      icon: "/icons/server/Chemistry _light.svg" },
    { href: ROUTES.ADMIN_DASHBOARD.CREATE_VPS,
      label: ADMIN_DASHBOARD.CREATE_VPS, 
      icon: "/icons/server/Server_light.svg" },
    { href: ROUTES.ADMIN_DASHBOARD.NOTIFICATIONS,
      label: ADMIN_DASHBOARD.NOTIFICATIONS,
      icon: "/icons/server/Chat.svg" },
];

export default function AdminSidebar({ isSidebarOpen }: { isSidebarOpen: boolean }) {
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const logoutClickHandler = () => {
        logout();
        router.push(ROUTES.AUTH.SIGNIN);
    };

    return (
        <aside
            className={`${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
                 } fixed top-0 right-0 z-40 w-56 bg-backgroundDashboard shadow-e2 flex flex-col p-4 mt-3 lg:static lg:translate-x-0 lg:w-[240px] lg:sticky lg:top-0 transition-transform duration-300 rounded-lg`}
        >
            <Link href={ROUTES.ADMIN_DASHBOARD.ROOT} className="flex justify-center mb-8">
                <Image src={logo} alt="لوگوی خوارزمی" height={90} className="h-[90px] w-auto" />
            </Link>

            <div className="flex flex-col gap-1 text-center mb-8">
                <span className="font-bold text-body1">{`${user?.firstName || ""} ${user?.lastName || ""}`}</span>
                <span className="text-body2 font-bold text-sky-08">
                    {user?.type === "admin" ? ADMIN_DASHBOARD.MANAGER_ROLE_TEXT : ""}
                </span>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
                {MENU_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);

                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={cn(
                                    "flex items-center gap-4 px-4 py-4 rounded-lg text-base font-normal transition",
                                    isActive
                                        ? "bg-sky-09 text-white"
                                        : "text-black hover:bg-sky-09 hover:text-white"
                                )}
                            >
                                <Image src={item.icon} alt={item.label} width={20} height={10}/>
                                <span>{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-4">
                <button
                    className="w-full flex items-center gap-4 px-4 py-4 rounded-lg text-base font-normal text-red-500 hover:bg-red-50 transition"
                    onClick={logoutClickHandler}
                >
                    <Icon>log-out</Icon>
                    <span>{ADMIN_DASHBOARD.LOGOUT}</span>
                </button>
            </div>
        </aside>
    );
}