"use server"

import { ToastFromServer } from "@/components/common/toast";
import Plans from "@/components/ui/Plans";
import { API_URLS, ROUTES } from "@/constants/config";
import { TOAST_MESSAGES } from "@/constants/ui";
import { sendApiRequestV2 } from "@/lib/requestHelper"
import { Plan } from "@/types/plan";
import { redirect } from "next/navigation";

export default async function UserDashboardBuyPage() {
    let data;

    const response = await sendApiRequestV2<null, Plan[]>({
        url: API_URLS.SERVICE.GET_ALL
    }, true)

    console.log("buy page response ", response);


    if (response.status) {
        data = response.data;
        console.log("status true and data is ", data);
    } else {
        return (
            <ToastFromServer args={[TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY, "error"]} />
        )
    }


    // check plan data is empty, so there is no payment to be tracked
    if (!data) redirect(ROUTES.USER_DASHBOARD.MY_VPS);

    return (
        <div><Plans plans={data} /></div>
    )
}