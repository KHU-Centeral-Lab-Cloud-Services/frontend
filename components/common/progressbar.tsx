"use client";

import { cn } from "@/src/lib/utils";
import DoubleArrowLeftIcon from '@/public/icons/common/left_double_light.svg';


export interface ProgressStep {
    label: string;
    number?: number;
}

export interface ProgressBarProps {
    steps: ProgressStep[];
    currentStep: number;
    className?: string;
    disabled?: boolean;
}

type StepStatus = "completed" | "current" | "pending";

function getStepStatus(index: number, currentStep: number): StepStatus {
    if (index < currentStep) return "completed";
    if (index === currentStep) return "current";
    return "pending";
}

const bulletStyles: Record<StepStatus, string> = {
    completed: "size-4 bg-leaf-03",
    current: "size-4 bg-sky-09 ring-2 ring-sky-03",
    pending: "size-4 bg-sky-03",
};

const labelStyles: Record<StepStatus, string> = {
    completed: "text-leaf-09 font-normal",
    current: "text-sky-09 font-bold",
    pending: "text-sky-06 font-normal",
};

const disabledBulletStyle = "size-4 bg-oil-05";
const disabledLabelStyle = "text-oil-05 font-normal";

export function ProgressBar({ steps, currentStep, className, disabled = false }: ProgressBarProps) {
    return (
        <div
            className={cn(
                "w-full rounded-card bg-background shadow-e2 px-6 py-8",
                className
            )}
        >
            <div className="flex flex-col">
                {steps.map((step, index) => {
                    const status = getStepStatus(index, currentStep);
                    const isLast = index === steps.length - 1;
                    const connectorColor = disabled
                        ? "bg-oil-05"
                        : index < currentStep
                          ? "bg-leaf-03"
                          : "bg-sky-03";

                    return (
                        <div key={index} className="flex items-start gap-4">
                            <div className="flex w-4 shrink-0 flex-col items-center">
                                <div
                                    className={cn(
                                        "shrink-0 rounded-full",
                                        disabled ? disabledBulletStyle : bulletStyles[status],
                                        // index==0 && "mt-0.5"
                                    )}
                                />
                                {!isLast && (
                                    <div
                                        className={cn("w-0.5 h-[34.5px]", connectorColor)}
                                    />
                                )}
                            </div>

                            <div
                                className={cn(
                                    "flex flex-1 items-start justify-start pb-6 text-body2",
                                    isLast && "pb-0"
                                )}
                            >
                                <span
                                    className={cn(
                                        "flex items-center justify-center gap-1 ",
                                        disabled ? disabledLabelStyle : labelStyles[status]
                                    )}
                                >
                                    {step.number !== undefined && (
                                        <span>{step.number}. </span>
                                    )}
                                    {step.label}
                                    {status === "current" && (
                                        <div className="mb-1 mr-2">
                                            <DoubleArrowLeftIcon
                                                className={cn(
                                                    "w-[14px] h-[14px]",
                                                    disabled ? "stroke-oil-05" : "stroke-sky-09"
                                                )}
                                                key={index}
                                            />
                                        </div>  
                                    )}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default ProgressBar;
