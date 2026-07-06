"use server"

import { ToastFromServer } from "@/components/common/toast";
import PlanDetail from "@/components/ui/PlanDetail";
import TrackPayment from "@/components/ui/TrackPayment";
import { API_URLS, ROUTES } from "@/constants/config";
import { TOAST_MESSAGES } from "@/constants/ui";
import { sendApiRequestV2 } from "@/src/lib/requestHelper";
import { UserTrackPayment } from "@/types/api/user"
import { Plan } from "@/types/plan";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function UserDashboardTrackPaymentPage() {

    let data: UserTrackPayment | null = null;

    const cookieStore = cookies();
    const chosenPlanId = (await cookieStore).get("selectedPlanId")?.value;

    //ToDo: request the correct API to get the track payment data
    const response = await sendApiRequestV2<null, Plan>({
        url: API_URLS.SERVICE.GET_ONE_BASE + chosenPlanId,
    }, true);

    if (response.status) {
        const chosenPlan = response.data;

        data = {
            finalPrice: chosenPlan.price,
            plan: chosenPlan
        }
    } else {
        return (
            <ToastFromServer args={[TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY, "error"]} />
        )
    }

    // check plan data is empty, so there is no payment to be tracked
    if (!data || !data.plan) redirect(ROUTES.USER_DASHBOARD.ROOT);

    return (
        <div className="w-full h-full flex flex-col justify-between items-end p-12">
            <div className="w-full h-full flex flex-1 flex-row justify-center items-center gap-8">
                <div className="basis-1/2 h-5/6 p-8 bg-white rounded shadow-lg"><PlanDetail plan={data.plan} /></div>
                <div className="basis-1/2 h-5/6 bg-transparent"><TrackPayment price={data.finalPrice} planId={data.plan.id} /></div>
            </div>
        </div>
    )
}