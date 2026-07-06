"use client";

import DataTable from "@/components/common/datatable";
import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import { useModal } from "@/components/common/modal";
import {
    LAB_PAGE,
    LAB_PAGE_DATA_TABLE_COLUMNS,
    LAB_PAGE_MOCK_DATA,
} from "@/constants/ui";
import { useState } from "react";

export default function AdminLabPage() {

    const { Modal, isOpen: isOpenModal, open: openModal, close: closeModal, toggle: toggleModal } = useModal();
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

    return (
        <div className="flex flex-col gap-6">
            <div className="relative flex items-center justify-center">
                <h1 className="text-xl font-bold">{LAB_PAGE.TITLE}</h1>
                <Button className="absolute left-0" icon={<Icon>plus</Icon>} onClick={openModal}>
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
                        <Button variant="destructiveOutline" size="sm">
                            {LAB_PAGE.DEACTIVATE_BUTTON}
                        </Button>
                    ),
                }))}
                pagination={true}
                pageSize={7}
            />
            <Modal>
                <div className="flex flex-col gap-4 w-1/2 bg-white rounded-lg p-4">
                    <h2 className="text-lg font-bold">افزودن آزمایشگاه</h2>
                </div>
            </Modal>
        </div>
        
    );
}