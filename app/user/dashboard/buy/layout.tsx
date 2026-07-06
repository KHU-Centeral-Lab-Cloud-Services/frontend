import { API_URLS, ROUTES } from "@/constants/config";
import { sendApiRequestV2 } from "@/src/lib/requestHelper";
import { GetUserInfoResponse } from "@/types/api/user";
import { User } from "@/types/user";
import Image from "next/image";
import { redirect } from "next/navigation";
import UserNotVerifiedImage from "@/public/images/dashboard-user-not-validated.png";
import { TOAST_MESSAGES, USER_DASHBOARD } from "@/constants/ui";
import { Plan } from "@/types/plan";
import { ToastFromServer } from "@/components/common/toast";
import { Button } from "@/components/common/button";

export default async function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    let userData, plansData;

    const userResponse = await sendApiRequestV2<null, GetUserInfoResponse>({
        url: API_URLS.USER.GET_INFO,
    }, true
    );

    if (userResponse.status) {
        userData = userResponse.data;
    } else {
        return (
            <ToastFromServer args={[TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY, "error"]} />
        )
    }

    console.log("user layout page and data is ", userData);
    if (!userData) redirect(ROUTES.USER_DASHBOARD.MY_VPS);

    const user = new User(userData);

    if (!user.hasFilledServerReqForm || !user.isVerified) {
        redirect(ROUTES.USER_DASHBOARD.REQUEST);
    }

    const response = await sendApiRequestV2<null, Plan[]>({
        url: API_URLS.SERVICE.GET_ALL
    }, true)

    console.log("buy page response ", response);


    if (response.status) {
        plansData = response.data;
        console.log("status true and plansData is ", plansData);
    } else {
        return (
            <ToastFromServer args={[TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY, "error"]} />
        )
    }

    return (
        <>{plansData.length ? children : <NoServerAvailable />}</>
    )
}



const NoServerAvailable = () => {
    return (
        <div className="flex flex-col items-center justify-between h-full w-full">
            <p>{USER_DASHBOARD.BUY_NO_SERVER_AVAILABLE}</p>
            <Image src={UserNotVerifiedImage} alt="user-not-verified"></Image>
            <Button>{USER_DASHBOARD.BUY_NO_SERVER_AVAILABLE_BUTTON}</Button>
        </div>
    )
}
