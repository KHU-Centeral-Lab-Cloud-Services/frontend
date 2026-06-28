"use client"

import { Plan } from "@/types/plan"
import { Button } from "../common/button"
import Link from "next/link"
import { API_URLS, ROUTES } from "@/constants/config"
import { PLANS } from "@/constants/ui"
import { sendApiRequest } from "@/src/lib/requestHelper"
import { useRouter } from "next/navigation"
import { useToast } from "../common/toast"

type PlansProps = {
    plans: Plan[]
}

export default function AdminPlans({ plans }: PlansProps) {
    const router = useRouter();
    const { showToast } = useToast();

    const deleteButtonClickHandler = (id: number) => {
        sendApiRequest(
            { url: API_URLS.ADMIN.VPS.DELETE_BASE + id, method: "DELETE" },
            ({ message }) => showToast(message, 'error'),
            ({ message }) => {
                showToast(message);
                router.refresh();
            },
            true
        )
    }

    return (
        <div className="overflow-x-auto py-12">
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
                                    <Link href={ROUTES.ADMIN_DASHBOARD.EDIT_VPS_BASE + plan.id}>
                                        <Button className="py-1 px-8" variant="outline">
                                            EDIT
                                        </Button>
                                    </Link>
                                    <Button variant="destructiveOutline" onClick={() => deleteButtonClickHandler(plan.id)}>
                                        DELETE
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}


function PlanConfig({ value, unit, rtl }: { value: string | number, unit: string, rtl?: unknown }) {
    return (<p className={`flex ${rtl ? "flex-row" : "flex-row-reverse"} gap-1 justify-center`}><span>{value}</span><span>{unit}</span></p>)
}