"use server"

import { Button } from "@/components/common/button";
import Checkout from "@/components/ui/Checkout";
import PlanDetail from "@/components/ui/PlanDetail";
import { API_URLS, ROUTES } from "@/constants/config";
import { CHECKOUT_FORM } from "@/constants/ui";
import { sendApiRequest } from "@/src/lib/requestHelper"
import { Plan } from "@/types/plan";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function UserDashboardCheckoutPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {

    const id = (await params).id

    let data;

    await sendApiRequest<null, Plan>({
        url: API_URLS.SERVICE.GET_ONE_BASE + id
    }, () => { }, ({ responseData }) => data = responseData)

    console.log(data);
    if (!data) redirect(ROUTES.USER_DASHBOARD.ROOT)

    return (
        <div className="w-full h-full flex flex-col justify-between items-end">
            <div className="w-full h-full flex flex-1 flex-row justify-center items-center gap-8">
                <div className="basis-1/2 h-5/6 p-8 bg-white rounded shadow-lg"><PlanDetail plan={data} /></div>
                <div className="basis-1/2 h-5/6 p-8 bg-white rounded shadow-lg"><Checkout price={Number((data as Plan).price)} plan={data} /></div>
            </div>
            <div>
                <Link href={ROUTES.USER_DASHBOARD.BUY}><Button variant="outline" className="bg-transparent">{CHECKOUT_FORM.BACK_BUTTON}</Button></Link>
            </div>
        </div>
    )
}