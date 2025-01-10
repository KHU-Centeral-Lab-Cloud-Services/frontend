"use server"

import Plans from "@/components/ui/Plans";
import { API_URLS, ROUTES } from "@/constants/config";
import { sendApiRequest } from "@/lib/requestHelper"
import { Plan } from "@/types/plan";
import { redirect } from "next/navigation";

export default async function UserDashboardBuyPage() {
    let data;

    await sendApiRequest({
        url: API_URLS.SERVICE.GET_ALL
    }, () => { }, ({ responseData }) => data = responseData)

    if (!data) redirect(ROUTES.USER_DASHBOARD.ROOT)

    return (
        <div><Plans plans={data as Plan[]} /></div>
    )
}