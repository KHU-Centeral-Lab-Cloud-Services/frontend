"use server"

import Checkout from "@/components/ui/Checkout";
import PlanDetail from "@/components/ui/PlanDetail";
import { API_URLS, ROUTES } from "@/constants/config";
import { sendApiRequest } from "@/lib/requestHelper"
import { Plan } from "@/types/plan";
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

    if (!data) redirect(ROUTES.USER_DASHBOARD.ROOT)

    return (
        <div className="w-full h-full flex flex-row justify-center items-center gap-8">
            <div className="basis-1/2 h-2/3 p-8 bg-white rounded shadow-lg"><PlanDetail plan={data} /></div>
            <div className="basis-1/2 h-2/3 p-8 bg-white rounded shadow-lg"><Checkout price={Number((data as Plan).price)} /></div>
        </div>
    )
}