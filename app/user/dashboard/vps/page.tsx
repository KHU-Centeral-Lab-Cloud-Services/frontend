import DataTable from "@/components/common/datatable";
import { ToastFromServer } from "@/components/common/toast";
import { API_URLS } from "@/constants/config";
import { CURRENCY_TEXT, MY_VPS_PAGE_DATA_TABLE_COLUMNS, TOAST_MESSAGES } from "@/constants/ui";
import { sendApiRequestV2 } from "@/src/lib/requestHelper"
import { GetPurchaseInfoResponse } from "@/types/api/purchase";
import { Purchase, PurchaseStatus } from "@/types/purchase";

export default async function MyVPSPage() {
    let purchasesData;
    const response = await sendApiRequestV2<null, GetPurchaseInfoResponse[]>({ url: API_URLS.PURCHASE.GET_ALL_PURCHASES }, true);

    if (response.status) {
        purchasesData = response.data.map(v => {
            v.service.price = 120000;
            return v;
        }).map(v => new Purchase(v)).filter((v, i) => i == 0);
    }

    if (!purchasesData) return <ToastFromServer args={[TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY, "error"]} />

    return (
        <>
            <DataTable data={purchasesData.map(v => ({
                ...v.toJSON(),
                price: v.service.price.toLocaleString("fa-IR") + "  " + CURRENCY_TEXT,
                deadline: "-",
                id: v.service.id,
                status: v.status === PurchaseStatus.NotPaid ? (<span className="text-yellow-500">{v.status}</span>) : (<span className="text-red-400">{v.status}</span>),
                key: v.id.toString()
            }))} columns={MY_VPS_PAGE_DATA_TABLE_COLUMNS} />
        </>
    )
}