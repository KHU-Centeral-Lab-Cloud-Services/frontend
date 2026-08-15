"use client";

import DataTable, { Column } from "@/components/common/datatable";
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
import { GetLabsParams, labsService } from "@services/admin/labs";
import { Lab } from "@/types/labs";
import { ApiErrorResponse } from "@/types/api/error";
import { AxiosError } from "axios";
import moment from "jalali-moment";
import { FieldValues } from "react-hook-form";
import { useCallback, useEffect, useState } from "react";

const LABS_PAGE_SIZE = 7;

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

function getIsDeletedMappedValue(filterValue: string) {
    switch (filterValue) {
        case "حذف شده":
            return true;
        case "فعال":
            return false;
        default:
            return undefined;
    }
}

export default function AdminLabPage() {
    const { showToast } = useToast();
    const { LabModal, open: openLabModal, close: closeLabModal, isEditing, editingCode } = useLabModal();
    const { ConfirmModal, open: openConfirmModal, close: closeConfirmModal, isOpen: isConfirmModalOpen } = useConfirmModal();

    const [labs, setLabs] = useState<Lab[]>([]);
    const [expertLastNames, setExpertLastNames] = useState<string[]>([]);
    const [columnsData, setColumnsData] = useState<Column[]>(LAB_PAGE_DATA_TABLE_COLUMNS);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingCode, setDeletingCode] = useState<string | null>(null);
    const [pendingDeleteCode, setPendingDeleteCode] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalLabs, setTotalLabs] = useState(0);
    const [filters, setFilters] = useState<Record<string, string>>({});

    const fetchLabs = useCallback(async () => {
        setIsLoading(true);
        try {
            const params: GetLabsParams = {
                page: currentPage,
                page_size: LABS_PAGE_SIZE,
                code: filters.code,
                name: filters.name,
                "experts__user__last_name": filters["experts__user__last_name"],
                is_deleted: getIsDeletedMappedValue(filters.is_deleted),
            };
            const data = await labsService.getLabs(params);
            setLabs(data.results);
            setExpertLastNames(Array.from(new Set(data.results.map((lab) => lab.manager ?? "—"))));
            setTotalLabs(data.count);
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, filters, showToast]);

    useEffect(() => {
        fetchLabs();
    }, [fetchLabs]);

    useEffect(() => {
        if (!isConfirmModalOpen) {
            setPendingDeleteCode(null);
        }
    }, [isConfirmModalOpen]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleFiltersChange = (nextFilters: Record<string, string>) => {
        setFilters(nextFilters);
        setCurrentPage(1);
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
            closeConfirmModal();
            await fetchLabs();
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setDeletingCode(null);
        }
    };

    useEffect(() => {
        setColumnsData(LAB_PAGE_DATA_TABLE_COLUMNS.map((column) => {
            if (column.key === "manager") {
                return { ...column, filterValues: expertLastNames };
            }
            return column;
        }));
    }, [expertLastNames]);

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
                    columns={columnsData}
                    data={labs.map((lab) => {
                        const { time, date } = formatCreatedAt(lab.createdAt);

                        return {
                            key: lab.code,
                            code: lab.code,
                            name: lab.name,
                            manager: lab.manager ?? "—",
                            createdAt: (
                                <div className="flex flex-col leading-tight">
                                    <span>{time}</span>
                                    <span>{date}</span>
                                </div>
                            ),
                            is_deleted: lab.is_deleted ? (
                                <span className="text-destructive">حذف شده</span>
                            ) : (
                                <span className="text-leaf-07">فعال</span>
                            ),
                            actions: (
                                !lab.is_deleted ? (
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
                                ) : (
                                    <span className="text-destructive">حذف شده</span>
                                )
                            ),
                            
                        };
                    })}
                    pagination={true}
                    pageSize={LABS_PAGE_SIZE}
                    totalItems={totalLabs}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                />
            )}

            <LabModal onSubmit={handleLabSubmit} />
            <ConfirmModal onConfirm={handleDeleteConfirm} />
        </div>
    );
}
