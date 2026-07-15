"use client"

import { Plan } from "@/types/plan"
import { Button } from "../common/button"
import Link from "next/link"
import { ROUTES } from "@/constants/config"
import { PLANS } from "@/constants/ui"
import { useModal } from "../common/modal"
import PlanDetail from "./PlanDetail"
import { useState } from "react"
import { useRouter } from "next/navigation"

type PlansProps = {
    plans: Plan[],
    shouldShowConfirmPaymentModal?: boolean
}

export default function Plans({ plans, shouldShowConfirmPaymentModal = false }: PlansProps) {
    const [chosenPlan, setChosenPlan] = useState<Plan | null>(null);
    const { Modal, open, close } = useModal({
        closeOnOverlayClick: true,
        relativeToParent: false,
        className: "w-full h-full flex flex-col justify-between items-center",
        overlayClassName: "w-full h-full flex flex-col justify-between items-center",
        contentClassName: "w-full h-5/6 flex flex-col justify-center items-center"
    });
    const router = useRouter();

    const handleChoosePlan = (plan: Plan) => {
        setChosenPlan(plan);
        open();
    }

    const handleDeclineButton = () => {
        setChosenPlan(null);
        close();
    }

    return (
        <>
            <div className="overflow-x-auto">
                <div className="w-full bg-background shadow rounded text-center px-12 py-8">
                    <table className="w-full text-center">
                        <thead>
                            <tr className="text-lg">
                                <th className="px-4 py-2">{PLANS.TITLE}</th>
                                <th className="px-4">{PLANS.RAM.TEXT}</th>
                                <th className="px-4">{PLANS.CPU.TEXT}</th>
                                <th className="px-4">{PLANS.GPU.TEXT}</th>
                                <th className="px-4">{PLANS.STORAGE.TEXT}</th>
                                <th className="px-4">{PLANS.DURATION.TEXT}</th>
                                <th className="px-4">{PLANS.PRICE}</th>
                                <th className="px-4"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {plans.map((plan) => (
                                <tr className="font-medium" key={plan.id}>
                                    <td className="px-4 py-6">{plan.title}</td>
                                    <td><PlanConfig value={plan.ram} unit={PLANS.RAM.UNIT} /></td>
                                    <td><PlanConfig value={plan.cpuCore} unit={PLANS.CPU.UNIT} /></td>
                                    <td><PlanConfig value={plan.graphic ? "دارد" : "ندارد"} unit={PLANS.GPU.UNIT} /></td>
                                    <td><PlanConfig value={plan.storage} unit={PLANS.STORAGE.UNIT} /></td>
                                    <td><PlanConfig value={plan.duration} unit={PLANS.DURATION.UNIT} rtl /></td>
                                    <td>{plan.price.toLocaleString('fa-IR')}</td>
                                    <td>
                                        {
                                            shouldShowConfirmPaymentModal ?
                                                (<Button className="py-1 px-8" variant="outline" onClick={() => handleChoosePlan(plan)}>
                                                    پرداخت
                                                </Button>) :
                                                (<Link href={ROUTES.USER_DASHBOARD.BUY_CHOSEN_PLAN_PREFIX + plan.id}>
                                                    <Button className="py-1 px-8" variant="outline">
                                                        پرداخت
                                                    </Button>
                                                </Link>)
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <Modal panelClassName="h-full max-h-none" bodyClassName="!p-0 h-full flex items-center justify-center">
                <div className="w-1/3 h-4/5 flex flex-col justify-center items-center gap-8 bg-backgroundDashboard p-6 rounded-xl">
                    <PlanDetail plan={chosenPlan as Plan} />
                    <div className="w-full flex flex-row justify-end items-center gap-4">
                        <Button variant="outline" onClick={handleDeclineButton}>لغو</Button>
                        <Button onClick={() => chosenPlan && router.push(ROUTES.USER_DASHBOARD.BUY_CHOSEN_PLAN_PREFIX + chosenPlan.id)}>تایید</Button>
                    </div>
                </div>
            </Modal>
        </>
    )
}

function PlanConfig({ value, unit, rtl }: { value: string | number, unit: string, rtl?: unknown }) {
    return (<p className={`flex ${rtl ? "flex-row" : "flex-row-reverse"} gap-1 justify-center`}><span>{value}</span><span>{unit}</span></p>)
}