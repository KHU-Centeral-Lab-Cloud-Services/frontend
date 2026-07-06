"use server"

import ProgressBar from "@/public/images/user-dashboard/progress-bar-server-choose.png";
import { ToastFromServer } from "@/components/common/toast";
import Plans from "@/components/ui/Plans";
import { API_URLS, ROUTES } from "@/constants/config";
import { BUY_PAGE, TOAST_MESSAGES } from "@/constants/ui";
import { sendApiRequestV2 } from "@/src/lib/requestHelper"
import { Plan } from "@/types/plan";
import Image from "next/image";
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
        <div className="w-full h-full flex flex-col justify-between item-center gap-4">
            <Image className="w-full" src={ProgressBar} alt="progress-bar"></Image>
            <div className="flex flex-col gap-2 py-6">
                <h3 className="font-bold text-2xl">{BUY_PAGE.TITLE}</h3>
                <p>{BUY_PAGE.DESCRIPTION}</p>
            </div>
            <div className="flex-1">
                <Plans plans={data} shouldShowConfirmPaymentModal />
            </div>
        </div>
    )
}