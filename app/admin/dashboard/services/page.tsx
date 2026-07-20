"use client";

import DataTable from "@/components/common/datatable";
import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import { SERVICE_PAGE, SERVICE_PAGE_DATA_TABLE_COLUMNS } from "@/constants/ui";
import { API_URLS, ROUTES } from "@/constants/config";
import axiosClient from "@/src/lib/axiosClient";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Service {
    url: string;
    name: string;
    lab: string;
    creator: string;
    request_count: number;
    created_at: string;
    is_deleted: boolean;
}

type ServiceTab = "active" | "inactive";

export default function AdminServicesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
    const [activeTab, setActiveTab] = useState<ServiceTab>("active");
    const [isDeleting, setIsDeleting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const fetchServices = async (tab: ServiceTab) => {
        try {
            setIsLoading(true);
            const res = await axiosClient.get(API_URLS.ADMIN.SERVICES.GET_ALL, {
                params: { is_deleted: tab === "inactive" },
            });
            setServices(res.data.results ?? res.data);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        setSelectedKeys(new Set());
        fetchServices(activeTab);
    }, [activeTab]);

    const handleOnToggleSelect = (key: string) => {
        setSelectedKeys((prevKeys) => {
            const nextKeys = new Set(prevKeys);
            if (nextKeys.has(key)) {
                nextKeys.delete(key);
            } else {
                nextKeys.add(key);
            }
            return nextKeys;
        });
    };

    const handleCancelSelection = () => {
        setSelectedKeys(new Set());
    };

    const handleDeleteSelected = async () => {
    if (selectedKeys.size === 0) return;

    try {
        setIsDeleting(true);

        await Promise.all(
            Array.from(selectedKeys).map((code) =>
                axiosClient.delete(`${API_URLS.ADMIN.SERVICES.UPDATE_BASE}${code}/`)
            )
        );

        setSelectedKeys(new Set());
        await fetchServices(activeTab);
    } catch (err) {
        console.error("خطا در حذف:", err);
    } finally {
        setIsDeleting(false);
    }
};

    const tabs: { key: ServiceTab; label: string }[] = [
        { key: "active", label: "فعال" },
        { key: "inactive", label: "غیرفعال" },
    ];

    return (
        <div className="flex flex-col gap-6 pr-40">
            <div className="relative flex items-center justify-center">
                <h1 className="text-xl font-bold">{SERVICE_PAGE.TITLE}</h1>
                <Link href={ROUTES.ADMIN_DASHBOARD.CREATE_SERVICE}>
                    <Button className="absolute left-0 rounded-2xl" icon={<Icon>plus</Icon>}>
                        {SERVICE_PAGE.ADD_BUTTON}
                    </Button>
                </Link>
            </div>

            {/* تب فعال / غیرفعال */}
            <div className="flex items-center gap-2">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${
                            activeTab === tab.key
                                ? "border-b-2 border-sky-09 text-sky-09"
                                : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === "active" && selectedKeys.size > 0 && (
                <div className="flex items-center justify-end gap-6">
                    <Button
                        variant="outline"
                        className="w-[110px] h-[30px] rounded-full border-[#8B8B8B] text-[#8B8B8B] bg-white hover:bg-gray-50 hover:text-[#8B8B8B]"
                        onClick={handleCancelSelection}
                        disabled={isDeleting}
                    >
                        لغو
                    </Button>

                    <Button
                        className="w-[110px] h-[30px] rounded-full border border-[#FF3B3B] text-[#FF3B3B] bg-white hover:bg-red-50"
                        onClick={handleDeleteSelected}
                        disabled={isDeleting}
                    >
                        {isDeleting ? "در حال غیرفعال کردن..." : `غیرفعال کردن`}
                    </Button>
                </div>
            )}

            <DataTable
                selectionMode={activeTab === "active" ? "multiple" : undefined}
                selectedKeys={selectedKeys}
                onToggleSelect={handleOnToggleSelect}
                columns={SERVICE_PAGE_DATA_TABLE_COLUMNS}
                data={services.map((service) => {
                    const code = service.url.split("/").filter(Boolean).pop()!;

                    return {
                        key: code,

                        serviceName: (
                            <Link
                                href={`/admin/dashboard/services/${code}`}
                                className="text-sky-09 hover:underline cursor-pointer"
                            >
                                {service.name}
                            </Link>
                        ),

                        lab: service.lab,
                        creator: service.creator,
                        requestCount: service.request_count,
                        createdAt: (
                            <div className="flex flex-col items-center leading-5">
                                <span>
                                    -{service.created_at?.split(" ")[1]}
                                </span>
                                <span>{service.created_at?.split(" ")[0]}</span>
                            </div>
                        ),

                        actions: (
                            <Button variant="outline" className="rounded-3xl">
                                ویرایش
                            </Button>
                        ),
                    };
                })}
                pagination={true}
                pageSize={7}
                isLoading={isLoading}
            />
        </div>
    );
}