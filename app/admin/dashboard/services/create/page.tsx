"use client";

import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import Image from "next/image";
import LoadList from "@/public/icons/server/create/Load_list.svg"
import ServerLight from "@/public/icons/server/create/Server_light.svg"
import MoneyLight from "@/public/icons/server/create/Money_light.svg"
import desktopLight from "@/public/icons/server/create/desktop_light.svg"
import DeskDuotone from "@/public/icons/server/create/Desk_duotone.svg"
import AlarmFill from "@/public/icons/server/create/Alarm_fill.svg"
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
    const [description, setDescription] = useState("");

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) setCoverImage(e.target.files[0]);
    };

    const handleSubmit = async (data: FieldValues) => {
        const token = await getToken();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("price", data.baseCost);
        formData.append("deviceCode", data.deviceCode);
        formData.append("description", description);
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
                {/* ستون ۱ (راست): جزئیات خدمت */}
                <div className="w-[358px] rounded-xl bg-white shadow-e7 flex flex-col items-center gap-4 p-6 pointer-events-none">
                    <div className="w-full rounded-xl bg-sky-04 text-sky-08 font-bold py-3 text-center">
                        {SERVICE_CREATE_PAGE.DETAILS_BANNER}
                    </div>
                    <div className="grid grid-cols-2 gap-3 w-full">
                        {FORM_BUILDER_QUESTION_TYPES.map((item) => (
                            <div key={item.label} className="flex rounded-xl opacity-50 bg-white shadow-e7 items-center p-3 gap-2">
                                <Image src={item.icon} alt={item.label} width={20} height={20} />
                                <span>{item.label}</span>
                    </div>
                        ))}
                    </div>
                </div>

                {/* ستون ۲ (وسط): آپلود عکس */}
                <label className="relative w-[250px] h-[150px] rounded-xl bg-white shadow-e7 cursor-pointer flex-shrink-0">
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                    />

                    <div className="absolute inset-[13px] flex items-center justify-center rounded-xl border border-dashed border-sky-09 text-center">
                        {coverImage ? (
                            <span className="text-xs text-sky-10">{coverImage.name}</span>
                        ) : (
                            <div className="flex flex-col items-center gap-6">
                                <span className="max-w-[120px] text-[12px] text-sky-10">
                                    {SERVICE_CREATE_PAGE.UPLOAD_TEXT}
                                </span>
                                <Image
                                    src={LoadList}
                                    alt="Upload"
                                    width={46}
                                    height={24}
                                />
                            </div>
                        )}
                    </div>
                </label>
                {/* ستون ۳ (چپ): فرم */}
                <div className="flex flex-col gap-6 w-[555px]">
                    <Form
                        className="flex flex-col"
                        onSubmit={handleSubmit}
                        customSubmitButton={
                            <div className="flex flex-row-reverse items-center gap-6">
                                <Button type="submit" className="w-[104px] rounded-2xl">
                                    {SERVICE_CREATE_PAGE.SAVE_BUTTON}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-[104px] rounded-2xl"
                                    onClick={() => router.push(ROUTES.ADMIN_DASHBOARD.SERVICES)}
                                >
                                    {SERVICE_CREATE_PAGE.CANCEL_BUTTON}
                                </Button>
                            </div>
                        }
                    >
                        <div className="grid grid-cols-2 gap-6">
                            <Input
                                name="name"
                                label={SERVICE_CREATE_PAGE.NAME_LABEL}
                                placeholder={SERVICE_CREATE_PAGE.NAME_PLACEHOLDER}
                                iconSrc={ServerLight}
                                validation={serviceNameValidator}
                            />
                            <Input
                                name="baseCost"
                                label={SERVICE_CREATE_PAGE.BASE_COST_LABEL}
                                placeholder={SERVICE_CREATE_PAGE.BASE_COST_PLACEHOLDER}
                                iconSrc={MoneyLight}
                                validation={baseCostValidator}
                            />
                            <Input
                            name="deviceCode"
                            label={SERVICE_CREATE_PAGE.DEVICE_CODE_LABEL}
                            placeholder={SERVICE_CREATE_PAGE.DEVICE_CODE_PLACEHOLDER}
                            iconSrc={desktopLight}
                            validation={deviceCodeValidator}
                        />
                        </div>

                        

                        {/* محاسبه بر اساس */}
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold pr-3">{SERVICE_CREATE_PAGE.CALCULATION_BASIS_LABEL}</span>
                            {SERVICE_CREATE_PAGE.CALCULATION_BASIS_OPTIONS.map((option) => (
                                <label key={option.value} className="flex flex-row-reverse items-center gap-2 text-xs cursor-pointer">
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

                        <div className="relative">
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder={SERVICE_CREATE_PAGE.DESCRIPTION_PLACEHOLDER}
                                className="w-full h-[282px] border border-gray-300 rounded-xl p-3 pl-12 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                            />

                            <Image
                                src={DeskDuotone}
                                alt=""
                                width={24}
                                height={24}
                                className="absolute left-4 top-4 pointer-events-none"
                            />
                        </div>

                        <p className="flex items-center gap-2 text-[10px] font-bold text-destructive">
                            <Image src={AlarmFill} alt="Upload" width={16} height={16} />
                            {SERVICE_CREATE_PAGE.FORM_BUILDER_NOTICE}
                        </p>
                    </Form>
                </div>
            </div>
        </div>
    );
}