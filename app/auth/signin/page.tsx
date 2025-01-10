"use client"

import Image from "next/image";
import { Button } from "@/components/common/button";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { API_URLS, ROUTES } from "@/constants/config";
import { SIGNIN_FORM, TOAST_MESSAGES } from "@/constants/ui";
import { captchaValidator, emailValidator, passwordValidator } from "@/lib/validation";
import { useRouter } from "next/navigation";
import { FieldValues } from "react-hook-form";
import CaptchaSampleIcon from "@/public/images/captcha-sample.png";
import { useAuth } from "@/lib/auth/AuthContext";
import { sendApiRequest } from "@/lib/requestHelper";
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
        <div>
            <Form className='space-y-8' onSubmit={handleSignInSubmit} submitText={SIGNIN_FORM.SUBMIT_BUTTON}>
                <Input name='email' type='email' label={SIGNIN_FORM.EMAIL_LABEL} icon="globe" validation={emailValidator} />
                <Input name='password' type='password' label={SIGNIN_FORM.PASSWORD_LABEL} icon="hide" validation={passwordValidator} />
                <div className='flex flex-row gap-4'>
                    <Input className='basis-2/5' name="captcha" type="text" label={SIGNIN_FORM.CAPTCHA_LABEL} validation={captchaValidator} />
                    <Image src={CaptchaSampleIcon} alt="captcha-image" />
                </div>
            </Form>
            <div className='flex flex-row justify-between items-center'>
                <div className='flex flex-row justify-start items-center gap-1'>
                    <p>{SIGNIN_FORM.SWITCH_SIGN_UP_TEXT}</p>
                    <Button className='m-0 p-0' type='button' variant="link" onClick={handleSetSignUp}>
                        {SIGNIN_FORM.SWITCH_SIGNUP_LINK_TEXT}
                    </Button>
                </div>
                <div>
                    <Button className='m-0 px-2' type='button' variant="link">{SIGNIN_FORM.FORGOT_PASSWORD_LINK_TEXT}</Button>
                </div>
            </div>
        </div>

    )
}