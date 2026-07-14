"use client";

import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import { Icon } from "@/components/common/icon";
import { Input } from "@/components/common/input";
import { useModal } from "@/components/common/modal";
import { LAB_PAGE } from "@/constants/ui";
import { labAbbreviationValidator, labNameValidator } from "@/src/lib/validation";
import ChemistryIcon from "@/public/icons/dashboard/Chemistry _light.svg";
import DesktopIcon from "@/public/icons/dashboard/desktop_light.svg";
import { useCallback, useState } from "react";
import { FieldValues, SubmitHandler } from "react-hook-form";

export interface LabModalDefaultValues {
    name?: string;
    abbreviation?: string;
}

export interface LabModalOpenOptions {
    defaultValues?: LabModalDefaultValues;
    title?: string;
    submitText?: string;
    cancelText?: string;
}

interface LabModalProps {
    onSubmit: SubmitHandler<FieldValues>;
}

const EMPTY_DEFAULT_VALUES: LabModalDefaultValues = {
    name: "",
    abbreviation: "",
};

export function useLabModal() {
    const { Modal, open: openModal, close: closeModal } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });

    const [options, setOptions] = useState<LabModalOpenOptions>({});
    const [formKey, setFormKey] = useState(0);

    const defaultValues = options.defaultValues ?? EMPTY_DEFAULT_VALUES;
    const isEditing = Boolean(defaultValues.abbreviation);

    const open = useCallback(
        (openOptions?: LabModalOpenOptions) => {
            setOptions(openOptions ?? {});
            setFormKey((key) => key + 1);
            openModal();
        },
        [openModal]
    );

    const close = useCallback(() => {
        closeModal();
        setOptions({});
    }, [closeModal]);

    const LabModal = useCallback(
        ({ onSubmit }: LabModalProps) => (
            <Modal>
                <div className="relative w-full max-w-[450px] bg-white rounded-lg px-8 py-6 flex flex-col gap-6">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute left-4 top-4 h-8 w-8 rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
                        onClick={close}
                        aria-label="بستن"
                    >
                        <Icon size="sm">x</Icon>
                    </Button>

                    <h2 className="text-lg font-bold text-center pt-2">
                        {options.title ?? LAB_PAGE.MODAL_TITLE}
                    </h2>

                    <Form
                        key={formKey}
                        className="space-y-6 bg-white"
                        onSubmit={onSubmit}
                        onCancel={close}
                        cancelText={options.cancelText ?? LAB_PAGE.MODAL_CANCEL_BUTTON}
                        submitText={options.submitText ?? LAB_PAGE.MODAL_SUBMIT_BUTTON}
                        defaultValues={{
                            name: defaultValues.name ?? "",
                            abbreviation: defaultValues.abbreviation ?? "",
                        }}
                    >
                        <Input
                            name="name"
                            label={LAB_PAGE.MODAL_NAME_LABEL}
                            placeholder={LAB_PAGE.MODAL_NAME_PLACEHOLDER}
                            iconElement={<ChemistryIcon className="h-6 w-6" aria-hidden />}
                            validation={labNameValidator}
                        />
                        <Input
                            name="abbreviation"
                            label={LAB_PAGE.MODAL_ABBREVIATION_LABEL}
                            placeholder={LAB_PAGE.MODAL_ABBREVIATION_PLACEHOLDER}
                            iconElement={<DesktopIcon className="h-6 w-6" aria-hidden />}
                            validation={labAbbreviationValidator}
                            maxLength={2}
                            className="uppercase"
                            disabled={isEditing}
                        />
                    </Form>
                </div>
            </Modal>
        ),
        [Modal, close, options, formKey, defaultValues, isEditing]
    );

    return { LabModal, open, close, isEditing, editingCode: defaultValues.abbreviation ?? null };
}
