import { Plan } from "@/types/plan"
import { Button } from "../common/button"
import Link from "next/link"
import { ROUTES } from "@/constants/config"
import { PLANS } from "@/constants/ui"

type PlansProps = {
    plans: Plan[]
}

export default function Plans({ plans }: PlansProps) {
    return (
        <div className="overflow-x-auto py-12">
            <div className="w-full bg-background shadow rounded text-center px-12 py-8">
                <table className="w-full text-center">
                    <thead>
                        <tr className="text-lg">
                            <th className="px-4 py-2">{PLANS.TITLE}</th>
                            <th className="px-4">{PLANS.RAM.TEXT}</th>
                            <th className="px-4">{PLANS.CPU.TEXT}</th>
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
                                <td>{PLANS.RAM.UNIT} {plan.ram}</td>
                                <td>{PLANS.CPU.UNIT} {plan.cpuCore} </td>
                                <td>{PLANS.STORAGE.UNIT} {plan.storage}</td>
                                <td>{plan.duration} {PLANS.DURATION.UNIT}</td>
                                <td>{plan.price}</td>
                                <td>
                                    <Link href={ROUTES.USER_DASHBOARD.BUY_FINAL + plan.id}>
                                        <Button className="py-1 px-8" variant="outline">
                                            پرداخت
                                        </Button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}