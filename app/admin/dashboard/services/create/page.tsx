"use client";

import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import {
    SERVICE_CREATE_PAGE,
    FORM_BUILDER_QUESTION_TYPES,
} from "@/constants/ui";
import { API_URLS, ROUTES } from "@/constants/config";
import { serviceNameValidator, baseCostValidator, deviceCodeValidator } from "@/src/lib/validation";
import axiosClient from "@/src/lib/axiosClient";
import { getToken } from "@/src/lib/auth/token";
import { FieldValues } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

const CALCULATION_BASIS_DEFAULT = "hour";

export default function CreateServicePage() {
    const router = useRouter();
    const [coverImage, setCoverImage] = useState<File | null>(null);
    const [calculationBasis, setCalculationBasis] = useState(CALCULATION_BASIS_DEFAULT);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) setCoverImage(e.target.files[0]);
    };

    const handleSubmit = async (data: FieldValues) => {
        const token = await getToken();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("price", data.baseCost);
        formData.append("deviceCode", data.deviceCode);
        formData.append("description", data.description || "");
        formData.append("calculationBasis", calculationBasis);
        if (coverImage) formData.append("image", coverImage);

        await axiosClient.post(API_URLS.ADMIN.SERVICES.CREATE, formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        });

        router.push(ROUTES.ADMIN_DASHBOARD.SERVICES);
    };

    return (
        <div className="flex flex-col gap-6 pr-40">
            <h1 className="text-xl font-bold">{SERVICE_CREATE_PAGE.TITLE}</h1>

            <div className="flex items-start gap-6">
                {/* ستون فرم */}
                <div className="flex flex-col gap-6 w-[555px]">
                    <Form
                        className="flex flex-col gap-6"
                        onSubmit={handleSubmit}
                        customSubmitButton={
                            <div className="flex items-center gap-6">
                                <Button type="submit" className="rounded-2xl">
                                    {SERVICE_CREATE_PAGE.SAVE_BUTTON}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="rounded-2xl"
                                    onClick={() => router.push(ROUTES.ADMIN_DASHBOARD.SERVICES)}
                                >
                                    {SERVICE_CREATE_PAGE.CANCEL_BUTTON}
                                </Button>
                            </div>
                        }
                    >
                        <div className="flex gap-6">
                            <Input
                                name="name"
                                label={SERVICE_CREATE_PAGE.NAME_LABEL}
                                placeholder={SERVICE_CREATE_PAGE.NAME_PLACEHOLDER}
                                icon="server"
                                validation={serviceNameValidator}
                            />
                            <Input
                                name="baseCost"
                                label={SERVICE_CREATE_PAGE.BASE_COST_LABEL}
                                placeholder={SERVICE_CREATE_PAGE.BASE_COST_PLACEHOLDER}
                                icon="money"
                                validation={baseCostValidator}
                            />
                        </div>

                        <Input
                            name="deviceCode"
                            label={SERVICE_CREATE_PAGE.DEVICE_CODE_LABEL}
                            placeholder={SERVICE_CREATE_PAGE.DEVICE_CODE_PLACEHOLDER}
                            icon="desktop"
                            validation={deviceCodeValidator}
                        />

                        {/* محاسبه بر اساس */}
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold">{SERVICE_CREATE_PAGE.CALCULATION_BASIS_LABEL}</span>
                            {SERVICE_CREATE_PAGE.CALCULATION_BASIS_OPTIONS.map((option) => (
                                <label key={option.value} className="flex items-center gap-2 text-xs cursor-pointer">
                                    <input
                                        type="radio"
                                        name="calculationBasis"
                                        checked={calculationBasis === option.value}
                                        onChange={() => setCalculationBasis(option.value)}
                                        className="accent-primary"
                                    />
                                    {option.label}
                                </label>
                            ))}
                        </div>

                        <textarea
                            {...({} as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                            placeholder={SERVICE_CREATE_PAGE.DESCRIPTION_PLACEHOLDER}
                            onChange={(e) => (window as unknown as { __description?: string }).__description = e.target.value}
                            className="w-full h-[282px] border border-gray-300 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                        />

                        <p className="flex items-center gap-2 text-[10px] font-bold text-destructive">
                            <Icon size="sm">alarm</Icon>
                            {SERVICE_CREATE_PAGE.FORM_BUILDER_NOTICE}
                        </p>
                    </Form>
                </div>

                {/* ستون آپلود عکس + جزئیات خدمت */}
                <div className="flex flex-col gap-4">
                    <label className="w-[250px] h-[150px] flex items-center justify-center border border-dashed border-sky-09 rounded-xl cursor-pointer bg-white shadow-e7 text-center p-3">
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        {coverImage ? (
                            <span className="text-xs text-sky-10">{coverImage.name}</span>
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <Icon className="text-2xl text-sky-09">upload</Icon>
                                <span className="text-[10px] text-sky-10">{SERVICE_CREATE_PAGE.UPLOAD_TEXT}</span>
                            </div>
                        )}
                    </label>

                    <div className="w-[358px] rounded-xl bg-white shadow-e7 flex flex-col items-center gap-4 p-6 opacity-50 pointer-events-none">
                        <div className="w-full bg-sky-04 text-sky-08 font-bold rounded-xl py-3 text-center">
                            {SERVICE_CREATE_PAGE.DETAILS_BANNER}
                        </div>
                        <div className="grid grid-cols-2 gap-3 w-full">
                            {FORM_BUILDER_QUESTION_TYPES.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-center gap-2 bg-white rounded-xl p-2 text-sm"
                                >
                                    <span
                                        className="w-6 h-6 rounded-md flex-shrink-0"
                                        style={{ backgroundColor: item.color }}
                                    />
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}