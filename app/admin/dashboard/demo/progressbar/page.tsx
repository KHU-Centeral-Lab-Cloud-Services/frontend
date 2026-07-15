"use client";

import { useState } from "react";
import { ProgressBar, ProgressStep } from "@/components/common/progressbar";
import { useProcessDetailsModal } from "@/components/client/processDetailsModal";

const steps: ProgressStep[] = [
    { number: 1, label: "ثبت درخواست" },
    { number: 2, label: "بررسی اولیه" },
    { number: 3, label: "تأیید مدیر" },
    { number: 4, label: "پردازش انبار" },
    { number: 5, label: "ارسال و تحویل" },
];

export default function ProgressDemoPage() {
    const [currentStep, setCurrentStep] = useState(2);
    const { ProcessDetailsModal, open: openProcessDetailsModal } = useProcessDetailsModal();

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
            <div className="w-full max-w-sm space-y-6">
                <h1 className="text-xl font-bold text-center">وضعیت درخواست</h1>

                <ProgressBar steps={steps} currentStep={currentStep} disabled={currentStep === 0}/>

                <div className="flex justify-center">
                    <button
                        onClick={openProcessDetailsModal}
                        className="px-4 py-2 w-full rounded bg-indigo-600 text-white shadow hover:bg-indigo-700 transition"
                    >
                        نمایش روند درخواست و توضیحات
                    </button>
                </div>

                {/* کنترل برای تست */}
                <div className="flex gap-2 justify-center">
                    <button
                        onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                        disabled={currentStep === 0}
                        className="px-4 py-2 rounded bg-white shadow disabled:opacity-40"
                    >
                        قبلی
                    </button>
                    <button
                        onClick={() =>
                            setCurrentStep((s) => Math.min(steps.length, s + 1))
                        }
                        disabled={currentStep === steps.length}
                        className="px-4 py-2 rounded bg-sky-500 text-white shadow disabled:opacity-40"
                    >
                        بعدی
                    </button>
                </div>

                <p className="text-center text-sm text-gray-500">
                    مرحله {currentStep + 1} از {steps.length}
                </p>
            </div>

            <ProcessDetailsModal />
        </div>
    );
}
