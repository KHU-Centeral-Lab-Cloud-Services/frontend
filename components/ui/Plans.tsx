import { Plan } from "@/models/plan"
import { Button } from "../common/button"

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
                            <th className="px-4 py-2">نام سرویس</th>
                            <th className="px-4">رم</th>
                            <th className="px-4">سی پی یو</th>
                            <th className="px-4">هارد</th>
                            <th className="px-4">تعداد روز اشتراک</th>
                            <th className="px-4">قیمت (تومان)</th>
                            <th className="px-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {plans.map((plan, index) => (
                            <tr className="font-medium" key={index}>
                                <td className="px-4 py-6">{plan.name}</td>
                                <td>{plan.ram}</td>
                                <td>{plan.core}</td>
                                <td>{plan.disk}</td>
                                <td>{plan.duration}</td>
                                <td>{plan.price}</td>
                                <td>
                                    <Button className="py-1 px-8" variant="outline">
                                        پرداخت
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