"use client"

import Image from "next/image";
import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { SIGNIN_FORM, SIGNUP_COMPLETE_FORM, SIGNUP_FORM, TOAST_MESSAGES } from "@/constants/ui";
import { useToast } from "@/components/common/toast";
import { useAuth } from "@/src/lib/auth/AuthContext";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { OtpSignInRequest, SendOtpRequest, SendOtpResponse, SignInResponse } from "@/types/api/auth";
import { API_URLS, ROUTES } from "@/constants/config";
import { Button } from "@/components/common/button";
import { captchaValidator, firstNameValidator, otpValidator, passwordRepeatValidator, passwordValidator } from "@/src/lib/validation";
import CaptchaSampleIcon from "@/public/images/captcha-sample.png";
import { useRouter } from "next/navigation";
import { UpdateUserProfileRequest } from "@/types/api/user";

export default function SignUpPage() {
    const { login } = useAuth();
    const { showToast } = useToast();
    const router = useRouter();

    const [isOtpSent, setIsOtpSent] = useState(false);
    const [otpSecret, setOtpSecret] = useState("");
    const [otpIdentifier, setOtpIdentifier] = useState("");
    const [token, setToken] = useState("");

    const handleSetSignIn = () => {
        router.push(ROUTES.AUTH.SIGNIN);
    }

    const handleSentOtpSubmit: (data: FieldValues) => Promise<void> = async (data: FieldValues) => {
        await sendApiRequest<SendOtpRequest, SendOtpResponse>({ url: API_URLS.AUTH.LOGIN, method: "post", data: data as SendOtpRequest },
            ({ message }) => showToast(message, 'error'),
            ({ responseData, message }) => {
                setOtpSecret(responseData.secret);
                setOtpIdentifier(data.email);
                setIsOtpSent(true);
                showToast(message);
            }
        )
    }

    const handleSignUpSubmit = async (data: FieldValues) => {
        await sendApiRequest<OtpSignInRequest, SignInResponse>({
            baseURL: process.env.NEXT_PUBLIC_BASE_URL,
            url: API_URLS.AUTH.NEXT_VERIFY_OTP,
            method: "POST",
            data: {
                code: Number(data['code']),
                identifier: otpIdentifier,
                secret: otpSecret

            }
        }, ({ message }) => showToast(message, 'error'),
            async ({ responseData }) => {
                await login({ token: responseData.token });
                showToast(TOAST_MESSAGES.SUCCESSFUL_REQUEST_DEFAULT_MESSAGE);
                setToken(responseData.token);
            }
        )
    }

    const signUpCompleteSubmit = async (data: FieldValues) => {
        await sendApiRequest<UpdateUserProfileRequest, unknown>({
            method: "PUT",
            url: API_URLS.USER.SIGNUP_COMPLETE,
            data: data as UpdateUserProfileRequest
        }, ({ message }) => showToast(message, "error"),
            ({ }) => {
                showToast(TOAST_MESSAGES.LOGGED_IN_SUCCESS);
                router.push(ROUTES.USER_DASHBOARD.ROOT)
            },
            true
        );
    }


    return (
        <div className="space-y-2 px-4 pt-4 h-full">
            {token ? (
                <div className="flex flex-col space-y-8 h-full">
                    <div className="flex flex-col justify-center items-center gap-4">
                        <h2 className="text-4xl font-bold">{SIGNUP_COMPLETE_FORM.TITLE}</h2>
                        <h3 className="text-gray-500">{SIGNUP_COMPLETE_FORM.DESCRIPTION}</h3>
                    </div>
                    <Form className="space-y-0 h-full flex flex-col justify-between" onSubmit={signUpCompleteSubmit}>
                        <Input type="text" name="fullname" label={SIGNUP_COMPLETE_FORM.FULLNAME} validation={firstNameValidator} icon="user" />
                        <Input type="password" name="password" label={SIGNUP_COMPLETE_FORM.PASSWORD} validation={passwordValidator} icon="hide" />
                        <Input type="password" name="confirmPassword" label={SIGNUP_COMPLETE_FORM.CONFIRM_PASSWORD} validation={passwordRepeatValidator} icon="hide" />
                    </Form>
                </div>) : (
                <>
                    <div className='space-y-4'>
                        <div className="flex flex-col justify-center items-center gap-4">
                            <h2 className="text-4xl font-bold">{SIGNUP_FORM.TITLE}</h2>
                            <h3 className="text-gray-500">{SIGNUP_FORM.DESCRIPTION}</h3>
                        </div>
                        <Form onSubmit={!isOtpSent ? handleSentOtpSubmit : () => { }}
                            customSubmitButton={
                                <Button type='submit' size="icon" className='w-full flex flex-row justify-center items-center gap-4 font-light' disabled={isOtpSent}>
                                    <span>{SIGNUP_FORM.SUBMIT_SEND_OTP_BUTTON}</span>
                                </Button>
                            }
                        >
                            <Input name='email' type='text' label={SIGNUP_FORM.EMAIL_LABEL} icon="user" validation={passwordValidator} disabled={isOtpSent} noErrorMessage />
                            <div className='flex flex-row gap-4'>
                                <Input className='basis-2/5' name="captcha" type="text" label={SIGNIN_FORM.CAPTCHA_LABEL} validation={captchaValidator} disabled={isOtpSent} noErrorMessage />
                                <Image src={CaptchaSampleIcon} alt="captcha-image" />
                            </div>

                        </Form >
                        <Form onSubmit={isOtpSent ? handleSignUpSubmit : () => { }} className='space-y-6'>
                            <Input
                                name='code'
                                type='text'
                                label={SIGNUP_FORM.OTP_LABEL}
                                disabled={!isOtpSent}
                                validation={otpValidator}
                                noErrorMessage
                            />
                        </Form>
                    </div>
                    <div className='pt-2 flex flex-row justify-center items-center gap-1'>
                        <p>{SIGNUP_FORM.SWITCH_SIGN_IN_TEXT}</p>
                        <Button className='m-0 p-0' type='button' variant="link" onClick={handleSetSignIn}>
                            {SIGNUP_FORM.SWITCH_SIGNIN_LINK_TEXT}
                        </Button>
                    </div>
                </>)}
        </div>
    )

}