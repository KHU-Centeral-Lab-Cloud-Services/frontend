"use client";

import DataTable from "@/components/common/datatable";
import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { useModal } from "@/components/common/modal";
import { useToast } from "@/components/common/toast";
import {
    LAB_PAGE,
    LAB_PAGE_DATA_TABLE_COLUMNS,
    TOAST_MESSAGES,
} from "@/constants/ui";
import { labAbbreviationValidator, labNameValidator } from "@/src/lib/validation";
import { labsService } from "@services/admin/labs";
import { Lab } from "@/types/labs";
import { ApiErrorResponse } from "@/types/api/error";
import chemistryIcon from "@/public/icons/dashboard/Chemistry _light.svg";
import desktopIcon from "@/public/icons/dashboard/desktop_light.svg";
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
    const { Modal, open: openModal, close: closeModal } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });

    const [labs, setLabs] = useState<Lab[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deactivatingCode, setDeactivatingCode] = useState<string | null>(null);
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

    const handleAddLabSubmit = async (data: FieldValues) => {
        setIsSubmitting(true);
        try {
            await labsService.createLab({
                name: data.name as string,
                code: (data.abbreviation as string).toUpperCase(),
            });
            showToast(TOAST_MESSAGES.SUCCESSFUL_REQUEST_DEFAULT_MESSAGE, "success");
            closeModal();
            await fetchLabs();
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeactivate = async (code: string) => {
        setDeactivatingCode(code);
        try {
            await labsService.deleteLab(code);
            showToast(TOAST_MESSAGES.SUCCESSFUL_REQUEST_DEFAULT_MESSAGE, "success");
            setSelectedKeys((prevKeys) => {
                const nextKeys = new Set(prevKeys);
                nextKeys.delete(code);
                return nextKeys;
            });
            await fetchLabs();
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setDeactivatingCode(null);
        }
    };

    return (
        <div className="flex flex-col gap-6 pr-40">
            <div className="relative flex items-center justify-center">
                <h1 className="text-xl font-bold">{LAB_PAGE.TITLE}</h1>
                <Button className="absolute left-0 rounded-2xl" icon={<Icon>plus</Icon>} onClick={openModal}>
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
                                <Button
                                    variant="destructiveOutline"
                                    size="sm"
                                    className="rounded-3xl"
                                    disabled={deactivatingCode === lab.code}
                                    onClick={() => handleDeactivate(lab.code)}
                                >
                                    {LAB_PAGE.DEACTIVATE_BUTTON}
                                </Button>
                            ),
                        };
                    })}
                    pagination={true}
                    pageSize={7}
                />
            )}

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

                    <h2 className="text-lg font-bold text-center pt-2">{LAB_PAGE.MODAL_TITLE}</h2>

                    <Form
                        className="space-y-6 bg-white"
                        onSubmit={handleAddLabSubmit}
                        customSubmitButton={
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex w-full justify-center gap-4 bg-transparent p-0 shadow-none hover:bg-transparent disabled:bg-transparent disabled:opacity-100 h-auto"
                            >
                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        closeModal();
                                    }}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" || event.key === " ") {
                                            event.preventDefault();
                                            closeModal();
                                        }
                                    }}
                                    className="inline-flex h-8 w-28 items-center justify-center rounded-full bg-background text-primary text-sm font-medium shadow-sm hover:bg-background/90"
                                >
                                    {LAB_PAGE.MODAL_CANCEL_BUTTON}
                                </span>
                                <span className="inline-flex h-8 w-28 items-center justify-center rounded-full bg-primary text-sky-01 text-sm font-medium shadow-e2 hover:bg-sky-08 disabled:bg-gray-200 disabled:text-gray-400">
                                    {LAB_PAGE.MODAL_SUBMIT_BUTTON}
                                </span>
                            </Button>
                        }
                    >
                        <Input
                            name="name"
                            label={LAB_PAGE.MODAL_NAME_LABEL}
                            placeholder={LAB_PAGE.MODAL_NAME_PLACEHOLDER}
                            iconSrc={chemistryIcon}
                            validation={labNameValidator}
                        />
                        <Input
                            name="abbreviation"
                            label={LAB_PAGE.MODAL_ABBREVIATION_LABEL}
                            placeholder={LAB_PAGE.MODAL_ABBREVIATION_PLACEHOLDER}
                            iconSrc={desktopIcon}
                            validation={labAbbreviationValidator}
                            maxLength={2}
                            className="uppercase"
                        />
                    </Form>
                </div>
            </Modal>
        </div>
    );
}
