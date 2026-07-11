"use client";

import DataTable from "@/components/common/datatable";
import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import { useToast } from "@/components/common/toast";
import { useConfirmModal } from "@/components/admin/ConfirmModal";
import { useLabModal } from "@/components/admin/labs/LabModal";
import {
    LAB_PAGE,
    LAB_PAGE_DATA_TABLE_COLUMNS,
    TOAST_MESSAGES,
} from "@/constants/ui";
import { labsService } from "@services/admin/labs";
import { Lab } from "@/types/labs";
import { ApiErrorResponse } from "@/types/api/error";
import { AxiosError } from "axios";
import moment from "jalali-moment";
import { FieldValues } from "react-hook-form";
import { useCallback, useEffect, useState } from "react";

function formatCreatedAt(createdAt?: string | Date) {
    if (!createdAt) {
        return { time: "—", date: "—" };
    }

    const formatted = moment(createdAt).locale("fa");
    return {
        time: formatted.format("HH:mm"),
        date: formatted.format("jYYYY/jMM/jDD"),
    };
}

function getErrorMessage(error: unknown) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    const message = axiosError.response?.data?.message;

    if (Array.isArray(message)) {
        return message[0];
    }

    return (
        message ||
        axiosError.response?.data?.error ||
        TOAST_MESSAGES.FAILED_REQUEST_DEFAULT_MESSAGE
    );
}

export default function AdminLabPage() {
    const { showToast } = useToast();
    const { LabModal, open: openLabModal, close: closeLabModal, isEditing, editingCode } = useLabModal();
    const { ConfirmModal, open: openConfirmModal, close: closeConfirmModal, isOpen: isConfirmModalOpen } = useConfirmModal();

    const [labs, setLabs] = useState<Lab[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingCode, setDeletingCode] = useState<string | null>(null);
    const [pendingDeleteCode, setPendingDeleteCode] = useState<string | null>(null);
    const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());

    const fetchLabs = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await labsService.getLabs();
            setLabs(Array.isArray(data) ? data : []);
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsLoading(false);
        }
    }, [showToast]);

    useEffect(() => {
        fetchLabs();
    }, [fetchLabs]);

    useEffect(() => {
        if (!isConfirmModalOpen) {
            setPendingDeleteCode(null);
        }
    }, [isConfirmModalOpen]);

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

    const handleLabSubmit = async (data: FieldValues) => {
        try {
            if (isEditing && editingCode) {
                await labsService.updateLab({
                    code: editingCode,
                    name: data.name as string,
                });
            } else {
                await labsService.createLab({
                    name: data.name as string,
                    code: (data.abbreviation as string).toUpperCase(),
                });
            }
            showToast(TOAST_MESSAGES.SUCCESSFUL_REQUEST_DEFAULT_MESSAGE, "success");
            closeLabModal();
            await fetchLabs();
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        }
    };

    const openDeleteConfirm = (lab: Lab) => {
        setPendingDeleteCode(lab.code);
        openConfirmModal({
            variant: "warning",
            title: LAB_PAGE.DELETE_MODAL_TITLE,
            description: `آیا از حذف آزمایشگاه «${lab.name}» اطمینان دارید؟`,
            submitText: LAB_PAGE.DELETE_BUTTON,
        });
    };

    const handleDeleteConfirm = async () => {
        if (!pendingDeleteCode) {
            return;
        }

        const code = pendingDeleteCode;
        setDeletingCode(code);

        try {
            await labsService.deleteLab(code);
            showToast(TOAST_MESSAGES.SUCCESSFUL_REQUEST_DEFAULT_MESSAGE, "success");
            setSelectedKeys((prevKeys) => {
                const nextKeys = new Set(prevKeys);
                nextKeys.delete(code);
                return nextKeys;
            });
            closeConfirmModal();
            await fetchLabs();
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setDeletingCode(null);
        }
    };

    return (
        <div className="flex flex-col gap-6 pr-40">
            <div className="relative flex items-center justify-center">
                <h1 className="text-xl font-bold">{LAB_PAGE.TITLE}</h1>
                <Button
                    className="absolute left-0 rounded-2xl"
                    icon={<Icon>plus</Icon>}
                    onClick={() => openLabModal()}
                >
                    {LAB_PAGE.ADD_BUTTON}
                </Button>
            </div>

            {isLoading ? (
                <p className="text-center text-gray-500">در حال بارگذاری...</p>
            ) : (
                <DataTable
                    selectionMode="multiple"
                    selectedKeys={selectedKeys}
                    onToggleSelect={handleOnToggleSelect}
                    columns={LAB_PAGE_DATA_TABLE_COLUMNS}
                    data={labs.map((lab) => {
                        const { time, date } = formatCreatedAt(lab.createdAt);

                        return {
                            key: lab.code,
                            name: lab.name,
                            manager: lab.manager ?? "—",
                            createdAt: (
                                <div className="flex flex-col leading-tight">
                                    <span>{time}</span>
                                    <span>{date}</span>
                                </div>
                            ),
                            actions: (
                                <div className="flex gap-2" >
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="rounded-3xl min-w-20"
                                        onClick={() =>
                                            openLabModal({
                                                defaultValues: {
                                                    name: lab.name,
                                                    abbreviation: lab.code,
                                                },
                                                title: LAB_PAGE.MODAL_EDIT_TITLE,
                                                submitText: LAB_PAGE.MODAL_EDIT_SUBMIT_BUTTON,
                                            })
                                        }
                                    >
                                        {LAB_PAGE.EDIT_BUTTON}
                                    </Button>
                                    <Button
                                        variant="destructiveOutline"
                                        size="sm"
                                        className="rounded-3xl min-w-16"
                                        disabled={deletingCode === lab.code}
                                        onClick={() => openDeleteConfirm(lab)}
                                    >
                                        {LAB_PAGE.DELETE_BUTTON}
                                    </Button>
                                </div>
                            ),
                        };
                    })}
                    pagination={true}
                    pageSize={7}
                />
            )}

            <LabModal onSubmit={handleLabSubmit} />
            <ConfirmModal onConfirm={handleDeleteConfirm} />
        </div>
    );
}
