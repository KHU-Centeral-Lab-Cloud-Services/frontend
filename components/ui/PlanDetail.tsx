import { PLANS } from "@/constants/ui"
import { Plan } from "@/types/plan"

interface PlanDetailProps {
    plan: Plan
}

export default function PlanDetail({ plan }: PlanDetailProps) {
    return (
        <div className="w-full h-full flex flex-col justify-between items-center">
            <div className="w-full flex flex-row justify-between items-center">
                <span className="text-2xl font-semibold">{PLANS.TITLE}</span>
                <p className="text-primary text-lg font-semibold"><span>{plan.title}</span></p>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <span className="text-2xl font-semibold">{PLANS.RAM.TEXT}</span>
                <p className="text-primary text-lg font-semibold"><span>{plan.ram}</span> <span>{PLANS.RAM.UNIT}</span></p>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <span className="text-2xl font-semibold">{PLANS.CPU.TEXT} {PLANS.CPU.UNIT}</span>
                <p className="text-primary text-lg font-semibold"><span>{plan.cpuCore}</span> <span>{PLANS.CPU.UNIT}</span></p>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <span className="text-2xl font-semibold">{PLANS.GPU.TEXT} {PLANS.GPU.UNIT}</span>
                <p className="text-primary text-lg font-semibold"><span>{plan.graphic ? "دارد" : "ندارد"}</span> <span>{PLANS.GPU.UNIT}</span></p>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <span className="text-2xl font-semibold">{PLANS.STORAGE.TEXT} {PLANS.STORAGE.UNIT}</span>
                <p className="text-primary text-lg font-semibold"><span>{plan.storage}</span> <span>{PLANS.STORAGE.UNIT}</span></p>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <span className="text-2xl font-semibold">{PLANS.DURATION.TEXT} {PLANS.DURATION.UNIT}</span>
                <p className="text-primary text-lg font-semibold"><span>{plan.duration}</span> <span>{PLANS.DURATION.UNIT}</span></p>
            </div>
        </div>
    )
}