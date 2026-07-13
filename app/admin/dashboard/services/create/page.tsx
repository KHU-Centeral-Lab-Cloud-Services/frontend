"use client";

import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import Image from "next/image";
import { Icon } from "@/components/common/icon";
import { Lab } from "@/types/lab";
import LoadList from "@/public/icons/server/create/Load_list.svg";
import ServerLight from "@/public/icons/server/create/Server_light.svg";
import MoneyLight from "@/public/icons/server/create/Money_light.svg";
import desktopLight from "@/public/icons/server/create/desktop_light.svg";
import DeskDuotone from "@/public/icons/server/create/Desk_duotone.svg";
import AlarmFill from "@/public/icons/server/create/Alarm_fill.svg";
import { Input } from "@/components/common/input";
import {
    SERVICE_CREATE_PAGE,
    SERVICE_BUILDER_PAGE,
    FORM_BUILDER_QUESTION_TYPES,
} from "@/constants/ui";
import { API_URLS, ROUTES } from "@/constants/config";
import { serviceNameValidator, baseCostValidator, deviceCodeValidator } from "@/src/lib/validation";
import axiosClient from "@/src/lib/axiosClient";
import { getToken } from "@/src/lib/auth/token";
import { FieldValues } from "react-hook-form";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const CALCULATION_BASIS_DEFAULT = "hour";

interface CanvasItem {
    id: string;
    label: string;
    color: string;
}

interface ServiceDraft {
    name: string;
    baseCost: string;
    deviceCode: string; 
    labCode: string;
    calculationBasis: string;
    description: string;
    coverImage: File | null;
}

export default function CreateServicePage() {
    const router = useRouter();
    const [step, setStep] = useState<"details" | "builder">("details");
    const [draft, setDraft] = useState<ServiceDraft | null>(null);

    const [labs, setLabs] = useState<Lab[]>([]);
    const [selectedLabCode, setSelectedLabCode] = useState("");
    const [coverImage, setCoverImage] = useState<File | null>(null);
    const [calculationBasis, setCalculationBasis] = useState(CALCULATION_BASIS_DEFAULT);
    const [description, setDescription] = useState("");

    const [canvasItems, setCanvasItems] = useState<CanvasItem[]>([]);
    const [isDraggingOver, setIsDraggingOver] = useState(false);

    useEffect(() => {
        const fetchLabs = async () => {
            const token = await getToken();
            const res = await axiosClient.get(API_URLS.ADMIN.LABS.GET_ALL, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setLabs(res.data.results);
        };
        fetchLabs();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) setCoverImage(e.target.files[0]);
    };

    //
    const handleGoToBuilder = (data: FieldValues) => {
        setDraft({
            name: data.name,
            baseCost: data.baseCost,
            deviceCode: data.deviceCode,
            labCode: selectedLabCode,
            calculationBasis,
            description,
            coverImage,
        });
        setStep("builder");
    };

    // Drag & Drop
    const handleDragStart = (e: React.DragEvent, index: number) => {
        e.dataTransfer.setData("text/plain", index.toString());
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDraggingOver(false);
        const index = Number(e.dataTransfer.getData("text/plain"));
        const questionType = FORM_BUILDER_QUESTION_TYPES[index];
        if (!questionType) return;
        setCanvasItems((prev) => [
            ...prev,
            { id: `${Date.now()}-${prev.length}`, label: questionType.label, color: questionType.color },
        ]);
    };

    const handleRemoveItem = (id: string) => {
        setCanvasItems((prev) => prev.filter((item) => item.id !== id));
    };

    // final post
    const handleFinalSubmit = async () => {
        if (!draft) return;
        const token = await getToken();

        const schema = canvasItems.map((item, index) => ({
            order: index + 1,
            type: item.label,
        }));

        const formData = new FormData();
        formData.append("name", draft.name);
        formData.append("code", draft.deviceCode); 
        formData.append("deviceCode", draft.deviceCode);
        formData.append("lab", draft.labCode);
        formData.append("description", draft.description);
        formData.append("calculationBasis", draft.calculationBasis);
        formData.append("schema", JSON.stringify(schema));
        formData.append("price.base_price", draft.baseCost);
        formData.append("price.measurement_unit", "SAMPLE_COUNT");
        if (draft.coverImage) formData.append("image", draft.coverImage);

        await axiosClient.post(API_URLS.ADMIN.SERVICES.CREATE, formData, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        router.push(ROUTES.ADMIN_DASHBOARD.SERVICES);
    };

    // --------- step one ----------
    if (step === "details") {
        return (
            <div className="flex flex-col gap-6 pr-40">
                <h1 className="text-xl font-bold">{SERVICE_CREATE_PAGE.TITLE}</h1>

                <div className="flex items-start gap-6">
                    {/* ستون ۱ (راست): جزئیات خدمت - غیرفعال، چون هنوز مرحله ۱ هستیم */}
                    <div className="w-[358px] rounded-xl bg-white shadow-e7 flex flex-col items-center gap-4 p-6 opacity-50 pointer-events-none">
                        <div className="w-full rounded-xl bg-sky-04 text-sky-08 font-bold py-3 text-center">
                            {SERVICE_CREATE_PAGE.DETAILS_BANNER}
                        </div>
                        <div className="grid grid-cols-2 gap-3 w-full">
                            {FORM_BUILDER_QUESTION_TYPES.map((item) => (
                                <div key={item.label} className="flex rounded-xl bg-white shadow-e7 items-center p-3 gap-2">
                                    <Image src={item.icon} alt={item.label} width={20} height={20} />
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ستون ۲ (وسط): آپلود عکس */}
                    <label className="relative w-[250px] h-[150px] rounded-xl bg-white shadow-e7 cursor-pointer flex-shrink-0">
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        <div className="absolute inset-[13px] flex items-center justify-center rounded-xl border border-dashed border-sky-09 text-center">
                            {coverImage ? (
                                <span className="text-xs text-sky-10">{coverImage.name}</span>
                            ) : (
                                <div className="flex flex-col items-center gap-6">
                                    <span className="max-w-[120px] text-[12px] text-sky-10">
                                        {SERVICE_CREATE_PAGE.UPLOAD_TEXT}
                                    </span>
                                    <Image src={LoadList} alt="Upload" width={46} height={24} />
                                </div>
                            )}
                        </div>
                    </label>

                    {/* ستون ۳ (چپ): فرم */}
                    <div className="flex flex-col gap-6 w-[555px]">
                        <Form
                            className="flex flex-col"
                            onSubmit={handleGoToBuilder}
                            customSubmitButton={
                                <div className="flex flex-row-reverse items-center gap-6">
                                    <Button type="submit" className="w-[140px] rounded-2xl">
                                        {SERVICE_CREATE_PAGE.NEXT_BUTTON}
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
                                <div className="flex flex-col gap-1">
                                    {/* <label className="text-xs font-bold pr-3">{SERVICE_CREATE_PAGE.LAB_LABEL}</label> */}
                                    <select
                                        value={selectedLabCode}
                                        onChange={(e) => setSelectedLabCode(e.target.value)}
                                        required
                                        className="w-full h-[38px] border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                                    >
                                        <option value="" disabled>یک آزمایشگاه انتخاب کنید</option>
                                        {labs.map((lab) => (
                                            <option key={lab.code} value={lab.code}>{lab.name}</option>
                                        ))}
                                    </select>
                                </div>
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
                                <Image src={DeskDuotone} alt="" width={24} height={24} className="absolute left-4 top-4 pointer-events-none" />
                            </div>

                            <p className="flex items-center gap-2 text-[10px] font-bold text-destructive">
                                <Image src={AlarmFill} alt="" width={16} height={16} />
                                {SERVICE_CREATE_PAGE.FORM_BUILDER_NOTICE}
                            </p>
                        </Form>
                    </div>
                </div>
            </div>
        );
    }

    // ---------- 2: Drag & Drop + POST ----------
    return (
        <div className="flex flex-col gap-6 pr-40">
            <h1 className="text-xl font-bold">{SERVICE_BUILDER_PAGE.TITLE}</h1>

            <div className="flex items-start gap-6">
                <div className="w-[358px] rounded-xl bg-white shadow-e7 flex flex-col items-center gap-4 p-6">
                    <div className="w-full bg-sky-04 text-sky-08 font-bold rounded-xl py-3 text-center">
                        {SERVICE_BUILDER_PAGE.DETAILS_BANNER}
                    </div>
                    <div className="grid grid-cols-2 gap-3 w-full">
                        {FORM_BUILDER_QUESTION_TYPES.map((item, index) => (
                            <div
                                key={item.label}
                                draggable
                                onDragStart={(e) => handleDragStart(e, index)}
                                className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl p-2 text-sm cursor-grab active:cursor-grabbing hover:shadow-md transition"
                            >
                                <Image src={item.icon} alt={item.label} width={20} height={20} />
                                {item.label}
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
                    onDragLeave={() => setIsDraggingOver(false)}
                    onDrop={handleDrop}
                    className={`flex-1 min-h-[400px] rounded-xl border-2 border-dashed p-4 flex flex-col gap-3 transition ${isDraggingOver ? "border-sky-09 bg-sky-01" : "border-gray-200"}`}
                >
                    {canvasItems.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center">
                            <p className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-xl px-4 py-3">
                                {SERVICE_BUILDER_PAGE.EMPTY_CANVAS_TEXT}
                            </p>
                        </div>
                    ) : (
                        canvasItems.map((item, index) => (
                            <div key={item.id} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: item.color }}>
                                    {index + 1}
                                </span>
                                <span className="text-sm">{item.label}</span>
                                <button onClick={() => handleRemoveItem(item.id)} className="mr-auto text-gray-400 hover:text-destructive text-xs">
                                    <Icon size="sm">x</Icon>
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <div className="flex flex-row-reverse items-center gap-6">
                <Button onClick={handleFinalSubmit} className="w-[140px] rounded-2xl">
                    {SERVICE_CREATE_PAGE.SAVE_BUTTON}
                </Button>
                <Button variant="outline" className="w-[104px] rounded-2xl" onClick={() => setStep("details")}>
                    برگشت
                </Button>
            </div>
        </div>
    );
}