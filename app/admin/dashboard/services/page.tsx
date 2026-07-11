"use client";

import DataTable from "@/components/common/datatable";
import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { useModal } from "@/components/common/modal";
import { SERVICE_PAGE, SERVICE_PAGE_DATA_TABLE_COLUMNS } from "@/constants/ui";
import { API_URLS } from "@/constants/config";
import axiosClient from "@/src/lib/axiosClient";
//import { getToken } from "@/src/lib/auth/token";
import { FieldValues } from "react-hook-form";
import { useEffect, useState } from "react";
import { serviceNameValidator, serviceLabValidator } from "@/src/lib/validation";
interface Service {
    code: string;
    name: string;
    lab: string;
}

export default function AdminServicesPage() {
    const { Modal, open: openModal, close: closeModal } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });

    const [services, setServices] = useState<Service[]>([]);

    const fetchServices = async () => {
        //const token = await getToken();
        const res = await axiosClient.get(API_URLS.ADMIN.SERVICES.GET_ALL, {
            // headers: { Authorization: `Bearer ${token}` },
        });
        setServices(res.data.results);
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleAddServiceSubmit = async (data: FieldValues) => {
        //const token = await getToken();
        await axiosClient.post(
            API_URLS.ADMIN.SERVICES.CREATE,
            { name: data.name, lab: data.lab },
            //{ headers: { Authorization: `Bearer ${token}` } }
        );
        closeModal();
        fetchServices();
    };

    return (
        <div className="flex flex-col gap-6 pr-40">
            <div className="relative flex items-center justify-center">
                <h1 className="text-xl font-bold">{SERVICE_PAGE.TITLE}</h1>
                <Button className="absolute left-0 rounded-2xl" icon={<Icon>plus</Icon>} onClick={openModal}>
                    {SERVICE_PAGE.ADD_BUTTON}
                </Button>
            </div>

            <DataTable
                columns={SERVICE_PAGE_DATA_TABLE_COLUMNS}
                data={services.map((service) => ({
                    key: service.code,
                    name: service.name,
                    lab: service.lab,
                    actions: (
                        <Button variant="outline" size="sm" className="rounded-3xl">
                            مدیریت
                        </Button>
                    ),
                }))}
                pagination={true}
                pageSize={7}
            />

            <Modal>
                <div className="relative w-full max-w-[450px] bg-white rounded-lg px-8 py-6 flex flex-col gap-6">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute left-4 top-4 h-8 w-8 rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
                        onClick={closeModal}
                        aria-label="بستن"
                    >
                        <Icon size="sm">x</Icon>
                    </Button>

                    <h2 className="text-lg font-bold text-center pt-2">{SERVICE_PAGE.MODAL_TITLE}</h2>

                    <Form
                        className="space-y-6 bg-white"
                        onSubmit={handleAddServiceSubmit}
                        customSubmitButton={
                            <Button
                                type="submit"
                                className="flex w-full justify-center gap-4 bg-transparent p-0 shadow-none hover:bg-transparent h-auto"
                            >
                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={(e) => { e.preventDefault(); closeModal(); }}
                                    className="inline-flex h-8 w-28 items-center justify-center rounded-full bg-background text-primary text-sm font-medium shadow-sm"
                                >
                                    {SERVICE_PAGE.MODAL_CANCEL_BUTTON}
                                </span>
                                <span className="inline-flex h-8 w-28 items-center justify-center rounded-full bg-primary text-sky-01 text-sm font-medium shadow-e2">
                                    {SERVICE_PAGE.MODAL_SUBMIT_BUTTON}
                                </span>
                            </Button>
                        }
                    >
                        <Input
                            name="name"
                            label={SERVICE_PAGE.MODAL_NAME_LABEL}
                            placeholder={SERVICE_PAGE.MODAL_NAME_PLACEHOLDER}
                            validation={serviceNameValidator }
                        />
                        <Input
                            name="lab"
                            label={SERVICE_PAGE.MODAL_LAB_LABEL}
                            placeholder={SERVICE_PAGE.MODAL_LAB_PLACEHOLDER}
                            validation={serviceLabValidator}
                        />
                    </Form>
                </div>
            </Modal>
        </div>
    );
}