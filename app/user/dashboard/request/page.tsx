import { ToastFromServer } from "@/components/common/toast";
import { ServerReqForm } from "@/components/ui/ServerReqForm"
import { API_URLS } from "@/constants/config";
import { TOAST_MESSAGES } from "@/constants/ui";
import { sendApiRequestV2 } from "@/src/lib/requestHelper";
import { GetUserInfoResponse } from "@/types/api/user";

export default async function RequestPage() {
    let userData;

    const userResponse = await sendApiRequestV2<null, GetUserInfoResponse>({
        url: API_URLS.USER.GET_INFO,
    }, true
    );

    if (userResponse.status) {
        userData = userResponse.data;
    }

    console.log("user layout page and data is ", userData);
    if (!userData) return <ToastFromServer args={[TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY, "error"]} />;

    return <ServerReqForm user={userData} />
}