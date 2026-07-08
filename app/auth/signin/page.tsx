"use client"

import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { IdCardIcon } from "@/components/common/icons/authIcons";
import { API_URLS, ROUTES } from "@/constants/config";
import { SIGNIN_FORM, TOAST_MESSAGES } from "@/constants/ui";
import { nationalIdValidator, passwordValidator } from "@/src/lib/validation";
import { useRouter } from "next/navigation";
import { FieldValues } from "react-hook-form";
import { useAuth } from "@/src/lib/auth/AuthContext";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { PasswordSignInRequest, SignInResponse } from "@/types/api/auth";
import { useToast } from "@/components/common/toast";

export default function SignInPage() {
    const router = useRouter();
    const { showToast } = useToast();
    const { login } = useAuth();

    const handleSetSignUp = () => router.push(ROUTES.AUTH.SIGNUP);

    const handleSignInSubmit = async (data: FieldValues) => {
        await sendApiRequest<PasswordSignInRequest, SignInResponse>({
            baseURL: process.env.NEXT_PUBLIC_BASE_URL,
            url: API_URLS.AUTH.NEXT_SIGNIN,
            method: "POST",
            data: data as PasswordSignInRequest
        }, ({ message }) => showToast(message, 'error'),
            async ({ responseData }) => {
                await login({ token: responseData.token });
                showToast(TOAST_MESSAGES.LOGGED_IN_SUCCESS);
                router.push(ROUTES.USER_DASHBOARD.ROOT);
            }
        )
    }

    return (
        <div className="flex flex-col space-y-2 px-4 pt-4">
            <div className="flex flex-col justify-center items-center gap-4 mb-2">
                <h2 className="text-[32px] font-bold">{SIGNIN_FORM.TITLE}</h2>
                <h3 className="text-gray-500 text-sm">{SIGNIN_FORM.DESCRIPTION}</h3>
            </div>
            <Form className='space-y-6' onSubmit={handleSignInSubmit} submitText={SIGNIN_FORM.SUBMIT_BUTTON}>
                <Input name='nationalId' type='text' label={SIGNIN_FORM.NATIONAL_ID_LABEL} iconNode={<IdCardIcon />} validation={nationalIdValidator} />
                <Input name='password' type='password' label={SIGNIN_FORM.PASSWORD_LABEL} validation={passwordValidator} />
                <div className="w-full flex justify-between items-center">
                    <Button className='m-0 -translate-y-1' type='button' variant="link">{SIGNIN_FORM.FORGOT_PASSWORD_LINK_TEXT}</Button>
                    <div className="px-2 flex flex-row gap-2"><Input name="remember" label="" type="checkbox"></Input><span className="text-nowrap">{SIGNIN_FORM.REMEMBER_ME_TEXT}</span></div>
                </div>
            </Form>
            <div className='w-full flex flex-row justify-center items-center pt-8'>
                <div className='flex flex-row justify-start items-center gap-1'>
                    <p>{SIGNIN_FORM.SWITCH_SIGN_UP_TEXT}</p>
                    <Button className='m-0 p-0' type='button' variant="link" onClick={handleSetSignUp}>
                        {SIGNIN_FORM.SWITCH_SIGNUP_LINK_TEXT}
                    </Button>
                </div>

            </div>
        </div>
    )
}