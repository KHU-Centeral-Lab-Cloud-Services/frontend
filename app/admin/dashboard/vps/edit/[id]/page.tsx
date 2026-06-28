import PlanForm from "@/components/ui/PlanForm";
import { API_URLS } from "@/constants/config";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { Plan } from "@/types/plan";
import { notFound } from "next/navigation";

export default async function AdminEditVpsPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {

    const id = (await params).id
    let plan;

    await sendApiRequest<null, Plan>({
        url: API_URLS.ADMIN.VPS.GET_ONE_BASE + id
    }, () => { }, ({ responseData }) => plan = responseData, true)

    if (!plan) notFound()


    return (
        <PlanForm plan={plan} />
    )
}