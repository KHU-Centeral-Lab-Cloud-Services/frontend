import AdminPlans from "@/components/ui/AdminPlans";
import { API_URLS } from "@/constants/config";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { Plan } from "@/types/plan";

export default async function AdminAllVpsPage() {
    let plans;

    await sendApiRequest<null, Plan[]>({
        url: API_URLS.SERVICE.GET_ALL
    }, () => { }, ({ responseData }) => plans = responseData);

    return (
        <AdminPlans plans={plans || []} />
    )
}