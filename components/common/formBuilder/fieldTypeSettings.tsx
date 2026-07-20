"use client";

import { Icon } from "@/components/common/icon";

export interface CanvasItemFieldSettings {
    type: string;
    min?: number;
    max?: number;
    regex?: string;
    options?: string[];
    description?: string;
}

interface FieldTypeSpecificSettingsProps<T extends CanvasItemFieldSettings> {
    field: T;
    onUpdate: (patch: Partial<T>) => void;
}

export function FieldTypeSpecificSettings<T extends CanvasItemFieldSettings>({
    field,
    onUpdate,
}: FieldTypeSpecificSettingsProps<T>) {
    switch (field.type) {
        case "text":
            return (
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col gap-1 flex-1">
                            <label className="text-xs font-bold pr-1">حداقل تعداد کاراکتر</label>
                            <input
                                type="number"
                                value={field.min ?? ""}
                                onChange={(e) =>
                                    onUpdate({
                                        min: e.target.value ? Number(e.target.value) : undefined,
                                    } as Partial<T>)
                                }
                                className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                            />
                        </div>
                        <div className="flex flex-col gap-1 flex-1">
                            <label className="text-xs font-bold pr-1">حداکثر تعداد کاراکتر</label>
                            <input
                                type="number"
                                value={field.max ?? ""}
                                onChange={(e) =>
                                    onUpdate({
                                        max: e.target.value ? Number(e.target.value) : undefined,
                                    } as Partial<T>)
                                }
                                className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold pr-1">Regex (اختیاری)</label>
                        <input
                            type="text"
                            value={field.regex ?? ""}
                            onChange={(e) => onUpdate({ regex: e.target.value } as Partial<T>)}
                            placeholder="مثلاً ^[0-9]+$"
                            dir="ltr"
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                </div>
            );

        case "textarea":
            return (
                <div className="flex items-center gap-4">
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold pr-1">حداقل تعداد کاراکتر</label>
                        <input
                            type="number"
                            value={field.min ?? ""}
                            onChange={(e) =>
                                onUpdate({
                                    min: e.target.value ? Number(e.target.value) : undefined,
                                } as Partial<T>)
                            }
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold pr-1">حداکثر تعداد کاراکتر</label>
                        <input
                            type="number"
                            value={field.max ?? ""}
                            onChange={(e) =>
                                onUpdate({
                                    max: e.target.value ? Number(e.target.value) : undefined,
                                } as Partial<T>)
                            }
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                </div>
            );

        case "number":
            return (
                <div className="flex items-center gap-4">
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold pr-1">حداقل (Min)</label>
                        <input
                            type="number"
                            value={field.min ?? ""}
                            onChange={(e) =>
                                onUpdate({
                                    min: e.target.value ? Number(e.target.value) : undefined,
                                } as Partial<T>)
                            }
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold pr-1">حداکثر (Max)</label>
                        <input
                            type="number"
                            value={field.max ?? ""}
                            onChange={(e) =>
                                onUpdate({
                                    max: e.target.value ? Number(e.target.value) : undefined,
                                } as Partial<T>)
                            }
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                </div>
            );

        case "range":
            return (
                <div className="flex items-center gap-4">
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold pr-1">حداقل (Min)</label>
                        <input
                            type="number"
                            value={field.min ?? ""}
                            onChange={(e) => onUpdate({ min: Number(e.target.value) } as Partial<T>)}
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold pr-1">حداکثر (Max)</label>
                        <input
                            type="number"
                            value={field.max ?? ""}
                            onChange={(e) => onUpdate({ max: Number(e.target.value) } as Partial<T>)}
                            className="w-full h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>
                </div>
            );

        case "radiobutton": {
            const options = field.options ?? [];
            return (
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold pr-1">توضیحات</label>
                        <textarea
                            value={field.description ?? ""}
                            onChange={(e) => onUpdate({ description: e.target.value } as Partial<T>)}
                            rows={3}
                            className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold pr-1">گزینه‌ها</label>
                        {options.map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={opt}
                                    onChange={(e) => {
                                        const next = [...options];
                                        next[i] = e.target.value;
                                        onUpdate({ options: next } as Partial<T>);
                                    }}
                                    placeholder={`گزینه ${i + 1}`}
                                    className="flex-1 h-10 border border-gray-300 rounded-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        onUpdate({ options: options.filter((_, idx) => idx !== i) } as Partial<T>)
                                    }
                                    className="text-gray-400 hover:text-destructive text-xs"
                                >
                                    <Icon size="sm">x</Icon>
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => onUpdate({ options: [...options, ""] } as Partial<T>)}
                            className="text-xs text-sky-08 font-bold self-start"
                        >
                            + افزودن گزینه
                        </button>
                    </div>
                </div>
            );
        }

        case "checkbox":
            return (
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold pr-1">توضیحات</label>
                    <textarea
                        value={field.description ?? ""}
                        onChange={(e) => onUpdate({ description: e.target.value } as Partial<T>)}
                        rows={3}
                        className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                </div>
            );

        default:
            return null;
    }
}