"use client";

import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import Image from "next/image";
import { Icon } from "@/components/common/icon";
import { Lab } from "@/types/lab";
import { useModal } from "@/components/common/modal";
import LoadList from "@/public/icons/server/create/Load_list.svg";
import ServerLight from "@/public/icons/server/create/Server_light.svg";
import FlaskLight from "@/public/icons/server/create/Flask_light.svg";
import MoneyLight from "@/public/icons/server/create/Money_light.svg";
import desktopLight from "@/public/icons/server/create/desktop_light.svg";
import DeskDuotone from "@/public/icons/server/create/Desk_duotone.svg";
import AlarmFill from "@/public/icons/server/create/Alarm_fill.svg";
import { Input } from "@/components/common/input";
import { useToast } from "@/components/common/toast";
import {
    SERVICE_CREATE_PAGE,
    SERVICE_BUILDER_PAGE,
    FIELD_MODAL,
    FORM_BUILDER_QUESTION_TYPES,
} from "@/constants/ui";
import { API_URLS, ROUTES } from "@/constants/config";
import { serviceNameValidator, baseCostValidator, deviceCodeValidator, serviceLabValidator, } from "@/src/lib/validation";
import axiosClient from "@/src/lib/axiosClient";
import { FieldValues } from "react-hook-form";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FieldTypeSpecificSettings } from "@/components/common/formBuilder/fieldTypeSettings";

const MEASUREMENT_UNIT_DEFAULT = "DURATION_HOUR";

interface CanvasItem {
    id: string;
    fieldKey: string;
    label: string;
    type: string;
    question: string;
    description: string;
    required: boolean;
    min?: number;
    max?: number;
    regex?: string;
    options?: string[];     
    placeholder?: string; 
}

interface ServiceDraft {
    name: string;
    baseCost: string;
    measurementUnit: string;
    deviceCode: string;
    labCode: string;
    description: string;
    coverImage: File | null;
}

export default function CreateServicePage() {
    const router = useRouter();
    const { showToast } = useToast();
    const [step, setStep] = useState<"details" | "builder">("details");
    const [draft, setDraft] = useState<ServiceDraft | null>(null);

    const [labs, setLabs] = useState<Lab[]>([]);
    const [coverImage, setCoverImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [measurementUnit, setMeasurementUnit] = useState(MEASUREMENT_UNIT_DEFAULT);
    const [description, setDescription] = useState("");
    const [fieldErrors, setFieldErrors] = useState<{
    question?: string;
    options?: string;
    optionIndexes?: number[];
    }>({});

    const [canvasItems, setCanvasItems] = useState<CanvasItem[]>([]);
    const [isDraggingOver, setIsDraggingOver] = useState(false);
    const [activeFieldId, setActiveFieldId] = useState<string | null>(null);
    const [serviceCodes, setServiceCodes] = useState<string[]>([]);
    const { Modal, open: openFieldModal, close: closeFieldModal } = useModal({
        contentClassName: "flex justify-center items-center px-4",
    });

    useEffect(() => {
    const fetchLabs = async () => {
        const res = await axiosClient.get(API_URLS.ADMIN.LABS.GET_ALL);
        setLabs(res.data.results);

        const codesRes = await axiosClient.get(API_URLS.ADMIN.SERVICES.GET_ALL);
        setServiceCodes(
            codesRes.data.results.map((item: any) =>
            item.url.split("/").filter(Boolean).pop()
            )
        );
    };    
    fetchLabs();
    }, []);

    const validateActiveField = (): boolean => {
    if (!activeField) return false;
    const newErrors: typeof fieldErrors = {};

    if (!activeField.question.trim()) {
        newErrors.question = "وارد کردن این فیلد الزامی است.";
    }

    if (activeField.type === "radiobutton") {
        const options = activeField.options ?? [];
        const emptyIndexes = options
            .map((opt, i) => (opt.trim() === "" ? i : -1))
            .filter((i) => i !== -1);

        if (options.length < 2) {
            newErrors.options = "حداقل باید دو گزینه اضافه کنید.";
        } else if (emptyIndexes.length > 0) {
            newErrors.options = "همه‌ی گزینه‌ها باید تکمیل شوند.";
            newErrors.optionIndexes = emptyIndexes;
        }
    }

        setFieldErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSaveField = () => {
        if (!validateActiveField()) return;
        closeFieldModal();
    };
    const handleOptionsChange = () => {
    setFieldErrors((prev) => ({ ...prev, options: undefined, optionIndexes: undefined }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
            if (!file) return;
            setCoverImage(file);
            setPreview(URL.createObjectURL(file));
                };

    const handleGoToBuilder = (data: FieldValues) => {
        if (
            serviceCodes.some(
                (code) => code.toUpperCase() === data.deviceCode.toUpperCase()
            )
        ) {
            showToast(
                "خدمت با این کد اختصاری از قبل موجود است.",
            );
            return;
        }
        setDraft({
            name: data.name,
            baseCost: data.baseCost,
            deviceCode: data.deviceCode,
            labCode: data.labCode,
            measurementUnit,
            description,
            coverImage,
        });
        setStep("builder");
    };

    // Drag & Drop
    const handleDragStart = (e: React.DragEvent, index: number) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", index.toString());
    };

    const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const index = Number(e.dataTransfer.getData("text/plain"));
    const questionType = FORM_BUILDER_QUESTION_TYPES[index];
    if (!questionType) return;
    const newField: CanvasItem = {
        id: `${Date.now()}-${canvasItems.length}`,
        fieldKey: `field_${Date.now()}${Math.floor(Math.random() * 10)}`,
        label: questionType.label,
        type: questionType.type,
        question: "",
        description: "",
        required: false,
        ...(questionType.type === "radiobutton"
            ? { options: [""] }
            : {}),
    };
    setCanvasItems((prev) => [...prev, newField]);
    setActiveFieldId(newField.id);
    setFieldErrors({});
    openFieldModal();
};

    const handleRemoveItem = (id: string) => {
        setCanvasItems((prev) => prev.filter((item) => item.id !== id));
    };

    const handleFieldClick = (id: string) => {
        setActiveFieldId(id);
        setFieldErrors({});
        openFieldModal();
    };

    const activeField = canvasItems.find((item) => item.id === activeFieldId);

    const handleUpdateActiveField = (patch: Partial<CanvasItem>) => {
        setCanvasItems((prev) =>
            prev.map((item) => (item.id === activeFieldId ? { ...item, ...patch } : item))
        );
    };

    // final post
    const handleFinalSubmit = async () => {
        if (!draft) return;
        
        
    const schema = canvasItems.map((item, index) => ({
    order: index + 1,
    id: item.fieldKey,
    name: item.fieldKey,
    label: item.question,
    type: item.type === "radiobutton" ? "radio" : item.type,
    description: item.description,
    required: item.required,

    validation:
        item.type === "text" || item.type === "textarea"
            ? {
                  min_length: item.min ?? null,
                  max_length: item.max ?? null,
                  regex: item.regex || null,
              }
            : item.type === "number" || item.type === "range"
            ? {
                  min_value: item.min ?? null,
                  max_value: item.max ?? null,
                  regex: null,
              }
            : null,

    ...(item.type === "radiobutton"
        ? {
              options: (item.options ?? []).map((option) => ({
                  label: option,
                  value: option,
              })),
          }
        : {}),
}));

        const formData = new FormData();
        formData.append("name", draft.name);
        formData.append("code", draft.deviceCode);
        formData.append("deviceCode", draft.deviceCode);
        formData.append("lab", draft.labCode);
        formData.append("description", draft.description);
        formData.append("schema", JSON.stringify(schema));
        formData.append("price.base_price", draft.baseCost);
        formData.append("price.measurement_unit", draft.measurementUnit);
        if (draft.coverImage) formData.append("image", draft.coverImage);

        await axiosClient.post(API_URLS.ADMIN.SERVICES.CREATE, formData);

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
                        <div className="absolute inset-[13px] flex flex-col  items-center justify-center rounded-xl border border-dashed border-sky-09 text-center">
                            {preview ? (
                                <Image
                                    src={preview}
                                    alt="Preview"
                                    width={250}
                                    height={150}
                                    unoptimized
                                    className="w-full h-full object-cover rounded-xl"
                                />
                            ) : (
                                <>
                                    <span className="text-xs text-sky-10 pb-3">
                                        {SERVICE_CREATE_PAGE.UPLOAD_TEXT}
                                    </span>
                                    <Image src={LoadList} alt="" />
                                </>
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
                                        className="w-[104px] rounded-2xl border-gray-300 text-gray-600 hover:bg-gray-100 hover:border-gray-400 hover:text-gray-700 focus:ring-gray-300"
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
                                <Input
                                    type="select"
                                    name="labCode"
                                    label="آزمایشگاه"
                                    iconSrc={FlaskLight}
                                    validation={serviceLabValidator}
                                    options={[
                                        {
                                            label: "یک آزمایشگاه انتخاب کنید",
                                            value: "",
                                        },
                                        ...labs.map((lab) => ({
                                            label: lab.name,
                                            value: lab.code,
                                        })),
                                    ]}
                                />
                            </div>

                            {/* محاسبه بر اساس */}
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold pr-3">{SERVICE_CREATE_PAGE.MEASUREMENT_UNIT_LABEL}</span>
                                {SERVICE_CREATE_PAGE.MEASUREMENT_UNIT_OPTIONS.map((option) => (
                                <label
                                    key={option.value}
                                    className="flex flex-row-reverse items-center gap-2 text-xs cursor-pointer"
                                >
                                    <input
                                        type="radio"
                                        name="measurementUnit"
                                        checked={measurementUnit === option.value}
                                        onChange={() => setMeasurementUnit(option.value)}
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
                                <Image src={AlarmFill} alt="" width={16} height={16} className="pb-1" />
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
                                className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition"
                            >
                                <Image src={item.icon} alt={item.label} width={20} height={20} draggable={false} />
                                {item.label}
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true);}}

                    onDragLeave={() => setIsDraggingOver(false)}
                    onDrop={handleDrop}
                    className={`flex-1 min-h-[400px] rounded-xl border-2 border-dashed p-4 flex flex-col gap-3 transition ${isDraggingOver ? "border-sky-09 bg-sky-01" : "border-gray-200"}`}
                >
                    {canvasItems.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center">
                            <p className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-xl px-4 py-3 pointer-events-none">
                                {SERVICE_BUILDER_PAGE.EMPTY_CANVAS_TEXT}
                            </p>
                        </div>
                    ) : (
                        canvasItems.map((item, index) => (
                            <div
                                key={item.id}
                                onClick={() => handleFieldClick(item.id)}
                                className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-e7 cursor-pointer hover:ring-2 hover:ring-sky-06 transition"
                            >
                                <span className="flex items-center justify-center w-6 h-6 rounded-full text-white text-xs font-bold flex-shrink-0">
                                    {index + 1}
                                </span>
                                <span className="text-sm">{item.question || item.label}</span>

                                {item.type === "range" && item.min !== undefined && item.max !== undefined && (
                                    <span className="text-xs text-gray-400">({item.min} تا {item.max})</span>
                                )}
                                {(item.type === "radiobutton") && item.options?.length ? (
                                    <span className="text-xs text-gray-400">
                                        {item.options.filter(Boolean).length} گزینه
                                    </span>
                                ) : null}

                                <button
                                    onClick={(e) => { e.stopPropagation(); handleRemoveItem(item.id); }}
                                    className="mr-auto text-gray-400 hover:text-destructive text-xs"
                                >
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

            <Modal>
    {activeField && (
        <div className="relative w-full max-w-[450px] bg-white rounded-lg px-8 py-6 flex flex-col gap-6">
            <h2 className="text-lg font-bold text-center pt-2">{activeField.label}</h2>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-bold pr-1">{FIELD_MODAL.QUESTION_LABEL}</label>
                <textarea
                    value={activeField.question}
                    onChange={(e) => {
                        handleUpdateActiveField({ question: e.target.value });
                        if (fieldErrors.question) {
                            setFieldErrors((prev) => ({ ...prev, question: undefined }));
                        }
                    }}
                    placeholder={FIELD_MODAL.QUESTION_PLACEHOLDER}
                    className={`w-full h-20 border rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary ${
                        fieldErrors.question ? "border-destructive" : "border-gray-300"
                    }`}
                />
                {fieldErrors.question && (
                    <span className="text-[10px] text-destructive pr-1">{fieldErrors.question}</span>
                )}
            </div>

            {activeField.type !== "checkbox" &&
                activeField.type !== "radiobutton" && (
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold pr-1">
                            {FIELD_MODAL.DESCRIPTION_LABEL}
                        </label>

                        <textarea
                            value={activeField.description}
                            onChange={(e) =>
                                handleUpdateActiveField({ description: e.target.value })
                            }
                            placeholder={FIELD_MODAL.DESCRIPTION_PLACEHOLDER}
                            className="w-full h-20 border border-gray-300 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                )}

            <FieldTypeSpecificSettings
                field={activeField}
                onUpdate={handleUpdateActiveField}
                errorIndexes={fieldErrors.optionIndexes}
                onOptionsChange={handleOptionsChange}
            />
            {fieldErrors.options && (
                <span className="text-[10px] text-destructive pr-1 -mt-4">{fieldErrors.options}</span>
            )}

            <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm">{FIELD_MODAL.REQUIRED_LABEL}</span>
                <span
                    onClick={() => handleUpdateActiveField({ required: !activeField.required })}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full p-1 transition ${
                        activeField.required ? "bg-sky-06" : "bg-gray-300"
                    }`}
                >
                    <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            activeField.required ? "-translate-x-5" : "translate-x-0"
                        }`}
                    />
                </span>
            </label>

            <div className="flex flex-row-reverse items-center gap-4">
                <Button className="w-[104px] rounded-2xl" onClick={handleSaveField}>
                    {FIELD_MODAL.SAVE_BUTTON}
                </Button>
                <Button
                    variant="outline"
                    className="w-[104px] rounded-2xl !border-0 bg-oil-2 text-primary hover:bg-gray-200 hover:text-primary transition-colors"
                    onClick={() => { handleRemoveItem(activeField.id); closeFieldModal(); }}
                >
                    {FIELD_MODAL.CANCEL_BUTTON}
                </Button>
            </div>
        </div>
    )}
</Modal>
        </div>
    );
}