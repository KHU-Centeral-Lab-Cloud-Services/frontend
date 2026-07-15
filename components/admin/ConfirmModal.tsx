"use client";

import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import { Icon } from "@/components/common/icon";
import { useModal } from "@/components/common/modal";
import { CONFIRM_MODAL } from "@/constants/ui";
import { cn } from "@/src/lib/utils";
import { useCallback, useState } from "react";
import { FieldValues, SubmitHandler } from "react-hook-form";

export type ConfirmModalVariant = "info" | "warning";

export interface ConfirmModalOpenOptions {
    title?: string;
    description?: string;
    submitText?: string;
    cancelText?: string;
    variant?: ConfirmModalVariant;
}

interface ConfirmModalProps {
    onConfirm: SubmitHandler<FieldValues>;
}

const VARIANT_CONFIG: Record<
    ConfirmModalVariant,
    {
        borderClass: string;
        icon: string;
        iconClass: string;
        submitVariant: "default" | "destructive";
    }
> = {
    info: {
        borderClass: "border-primary",
        icon: "info-circle",
        iconClass: "text-primary",
        submitVariant: "default",
    },
    warning: {
        borderClass: "border-orange-400",
        icon: "error",
        iconClass: "text-orange-400",
        submitVariant: "destructive",
    },
};

export function useConfirmModal() {
    const { Modal, open: openModal, close: closeModal, isOpen } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });

    const [options, setOptions] = useState<ConfirmModalOpenOptions>({});
    const [formKey, setFormKey] = useState(0);

    const variant = options.variant ?? "info";
    const variantConfig = VARIANT_CONFIG[variant];

    const open = useCallback(
        (openOptions?: ConfirmModalOpenOptions) => {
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

    const ConfirmModal = useCallback(
        ({ onConfirm }: ConfirmModalProps) => (
            <Modal>
                <div
                    className={cn(
                        "relative w-full max-w-[450px] bg-white rounded-lg px-8 py-6 flex flex-col gap-6 border border-solid",
                        variantConfig.borderClass
                    )}
                >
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

                    <div className="flex flex-col items-center gap-3 pt-2">
                        <Icon
                            size="lg"
                            className={cn("-translate-y-0.5", variantConfig.iconClass)}
                        >
                            {variantConfig.icon}
                        </Icon>
                        <h2 className="text-lg font-bold text-center">
                            {options.title ?? CONFIRM_MODAL.DEFAULT_TITLE}
                        </h2>
                        {options.description ? (
                            <p className="text-sm text-gray-600 text-center leading-relaxed">
                                {options.description}
                            </p>
                        ) : null}
                    </div>

                    <Form
                        key={formKey}
                        className="bg-white"
                        defaultValues={{}}
                        triggerOnMount
                        onSubmit={onConfirm}
                        onCancel={close}
                        cancelText={options.cancelText ?? CONFIRM_MODAL.CANCEL_BUTTON}
                        submitText={options.submitText ?? CONFIRM_MODAL.SUBMIT_BUTTON}
                        customSubmitButton={
                            <Button variant={variantConfig.submitVariant}>
                                {options.submitText ?? CONFIRM_MODAL.SUBMIT_BUTTON}
                            </Button>
                        }
                    >
                        {null}
                    </Form>
                </div>
            </Modal>
        ),
        [Modal, close, options, formKey, variantConfig]
    );

    return { ConfirmModal, open, close, variant, isOpen };
}
