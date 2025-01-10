import { API_URLS, ROUTES } from "@/constants/config";
import { sendApiRequest } from "@/lib/requestHelper";
import { GetUserInfoResponse } from "@/types/api/user";
import { redirect } from "next/navigation";

export default async function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    await sendApiRequest<null, GetUserInfoResponse>({
        url: API_URLS.USER.GET_INFO,
    }, () => { },
        ({ responseData }) => {
            if (!responseData.nationalId) redirect(ROUTES.USER_DASHBOARD.PROFILE);
        }, true
    );

    return (
        <>{children}</>
    )
}