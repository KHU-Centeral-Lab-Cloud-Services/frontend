"use client";

import DataTable from "@/components/common/datatable";
import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { useModal } from "@/components/common/modal";
import {
    LAB_PAGE,
    LAB_PAGE_DATA_TABLE_COLUMNS,
    LAB_PAGE_MOCK_DATA,
} from "@/constants/ui";
import { labAbbreviationValidator, labNameValidator } from "@/src/lib/validation";
import chemistryIcon from "@/public/icons/dashboard/Chemistry _light.svg";
import desktopIcon from "@/public/icons/dashboard/desktop_light.svg";
import { FieldValues } from "react-hook-form";
import { useState } from "react";

export default function AdminLabPage() {

    const { Modal, open: openModal, close: closeModal } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });
    // 1. Convert local variable into genuine React state so selections survive re-renders
    const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());

    // 2. Handle the toggle safely with immutable state updates
    const handleOnToggleSelect = (key: string) => {
        setSelectedKeys((prevKeys) => {
            const nextKeys = new Set(prevKeys); // Create a fresh shallow copy
            
            if (nextKeys.has(key)) {
                nextKeys.delete(key);
            } else {
                nextKeys.add(key);
            }         
            return nextKeys; // Triggers UI re-render
        });
    };

    const handleAddLabSubmit = async (data: FieldValues) => {
        console.log("add lab", data);
        closeModal();
    };

    return (
        <div className="flex flex-col gap-6 pr-[386px] pl-[139px]">
            <div className="relative flex items-center justify-center">
                <h1 className="text-xl font-bold">{LAB_PAGE.TITLE}</h1>
                <Button className="absolute left-0 rounded-2xl" icon={<Icon>plus</Icon>} onClick={openModal}>
                    {LAB_PAGE.ADD_BUTTON}
                </Button>
            </div>

            

            <DataTable
                // 3. Inform the table exactly how to configure its automatic selection layout
                selectionMode="multiple" 
                selectedKeys={selectedKeys}
                onToggleSelect={handleOnToggleSelect}
                columns={LAB_PAGE_DATA_TABLE_COLUMNS}
                data={LAB_PAGE_MOCK_DATA.map((lab) => ({
                    key: lab.id.toString(),
                    name: lab.name,
                    manager: lab.manager,
                    createdAt: (
                        <div className="flex flex-col leading-tight">
                            <span>{lab.time}</span>
                            <span>{lab.date}</span>
                        </div>
                    ),
                    actions: (
                        <Button variant="destructiveOutline" size="sm" className="rounded-3xl">
                            {LAB_PAGE.DEACTIVATE_BUTTON}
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

                    <h2 className="text-lg font-bold text-center pt-2">{LAB_PAGE.MODAL_TITLE}</h2>

                    <Form
                        className="space-y-6 bg-white"
                        onSubmit={handleAddLabSubmit}
                        customSubmitButton={
                            <Button
                                type="submit"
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