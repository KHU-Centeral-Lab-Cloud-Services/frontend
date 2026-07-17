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
    name: string;
    lab: string;
    creator: string;
    request_count: number;
    created_at: string;
    url: string;
}

export default function AdminServicesPage() {

    const [services, setServices] = useState<Service[]>([]);
    const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());

    const fetchServices = async () => {
        const res = await axiosClient.get(API_URLS.ADMIN.SERVICES.GET_ALL);
        setServices(res.data.results);
    };

    useEffect(() => {
        fetchServices();
    }, []);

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

            <DataTable
                selectionMode="multiple"
                selectedKeys={selectedKeys}
                onToggleSelect={handleOnToggleSelect}
                columns={SERVICE_PAGE_DATA_TABLE_COLUMNS}
                data={services.map((service) => {
                    const code = service.url.split("/").filter(Boolean).pop();

                    return {
                        key: code ?? service.url,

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

                        createdAt: service.created_at,

                        actions: (
                            <Button
                                variant="outline"
                                className="rounded-3xl"
                            >
                                ویرایش
                            </Button>
                        ),
                    };
                })}
                pagination={true}
                pageSize={7}
            />
        </div>
    );
}