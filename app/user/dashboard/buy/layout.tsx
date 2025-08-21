import { API_URLS, ROUTES } from "@/constants/config";
import { sendApiRequestV2 } from "@/lib/requestHelper";
import { GetUserInfoResponse } from "@/types/api/user";
import { User } from "@/types/user";
import Image from "next/image";
import { redirect } from "next/navigation";
import UserNotVerifiedImage from "@/public/images/dashboard-user-not-validated.png";
import { USER_DASHBOARD } from "@/constants/ui";

export default async function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    let data;

    const response = await sendApiRequestV2<null, GetUserInfoResponse>({
        url: API_URLS.USER.GET_INFO,
    }, true
    );

    if (response.status) {
        data = response.data;
    }

    console.log("user layout page and data is ", data);
    if (!data) redirect(ROUTES.USER_DASHBOARD.MY_VPS);

    const user = new User(data);

    return (
        <>{user.isVerified ? children : <NotVerified />}</>
    )
}

const NotVerified = () => {
    return (
        <div className="flex flex-col items-center justify-between h-full w-full">
            <p>{USER_DASHBOARD.BUY_REQUEST_NOT_VERIFIED}</p>
            <Image src={UserNotVerifiedImage} alt="user-not-verified"></Image>
        </div>
    )
}
