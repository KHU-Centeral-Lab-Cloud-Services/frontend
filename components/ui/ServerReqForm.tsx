"use client"

import { SERVER_REQ_FORM } from "@/constants/ui";
import ProgressBarImage from "@/public/images/user-dashboard/progress-bar-server-req.png";
import Image from "next/image";
import Form from "../common/form";
import { Input } from "../common/input";
import { FieldValues } from "react-hook-form";
import { emailValidator, firstNameValidator, lastNameValidator, nationalIdValidator, phoneNumberValidator, uniIdValidation } from "@/lib/validation";
import { Button } from "../common/button";
import { sendApiRequest } from "@/lib/requestHelper";
import { API_URLS, ROUTES } from "@/constants/config";
import { useToast } from "../common/toast";
import { useRouter } from "next/navigation";
import { User } from "@/types/user";
import { useModal } from "../common/modal";
import { Icon } from "../common/icon";
import { GetUserInfoResponse, UpdateUserProfileRequest } from "@/types/api/user";
import { useEffect } from "react";

interface ServerReqFormProps {
    user: GetUserInfoResponse;
}

export const ServerReqForm = (props: ServerReqFormProps) => {
    const { showToast } = useToast();
    const router = useRouter();

    let user = new User(props.user);

    const { open, close, Modal } = useModal({
        closeOnOverlayClick: false,
        relativeToParent: false,
        className: "w-full h-full flex flex-col justify-between items-center",
        overlayClassName: "w-full h-full flex flex-col justify-between items-center",
        contentClassName: "w-full h-1/2 flex flex-col justify-center items-center"
    });

    const handleFormSubmit = async (data: FieldValues) => {
        if (user.hasFilledServerReqForm && !user.isVerified) return open();

        await sendApiRequest<UpdateUserProfileRequest, GetUserInfoResponse>({
            url: API_URLS.USER.SERVER_FORM_REQ,
            method: "PUT",
            data: data as UpdateUserProfileRequest
        },
            ({ message }) => showToast(message, 'error'),
            ({ responseData, message }) => {
                showToast(message);
                user = new User(responseData);
                if (user.isVerified && user.hasFilledServerReqForm) router.push(ROUTES.USER_DASHBOARD.BUY);
            },
            true
        )
    }

    useEffect(() => {
        const { isVerified, hasFilledServerReqForm } = user;

        console.log("server req form and user is ", user);
        console.log("server req form and user isVerified " + user.isVerified + " and user hasFilledServerReqForm " + user.hasFilledServerReqForm);

        if (isVerified && hasFilledServerReqForm) router.push(ROUTES.USER_DASHBOARD.BUY);
        else if (!isVerified && hasFilledServerReqForm) open();

    }, [user.isVerified, user.hasFilledServerReqForm]);

    return (
        <>
            <div className="flex flex-col items-center justify-between h-full w-full">
                <Image src={ProgressBarImage} alt="progress"></Image>
                <div className="h-full flex flex-col flex-1 pt-6">
                    <div className="flex flex-col gap-4 py-6">
                        <h3 className="font-bold text-2xl">{SERVER_REQ_FORM.TITLE}</h3>
                        <h4>{SERVER_REQ_FORM.DESCRIPTION}</h4>
                    </div>
                    <Form
                        className="h-full flex flex-col justify-between items-end"
                        customSubmitButton={
                            <Button className="w-1/4">{SERVER_REQ_FORM.SUMIBT_BUTTON}</Button>
                        }
                        onSubmit={handleFormSubmit}
                        defaultValues={props.user}
                    >
                        <div className="w-full grid grid-cols-2 grid-rows-3 gap-8 bg-backgroundDashboard">
                            <Input name="firstName" label={SERVER_REQ_FORM.FIRST_NAME} validation={firstNameValidator} />
                            <Input name="lastName" label={SERVER_REQ_FORM.LAST_NAME} validation={lastNameValidator} />
                            <Input name="email" label={SERVER_REQ_FORM.EMAIL_LABEL} validation={emailValidator} />
                            <Input name="phoneNumber" label={SERVER_REQ_FORM.PHONE_NUMBER_LABEL} validation={phoneNumberValidator} maxLength={11} />
                            <Input name="nationalId" label={SERVER_REQ_FORM.NATIONAL_ID_LABEL} validation={nationalIdValidator} maxLength={10} />
                            <Input name="uniId" label={SERVER_REQ_FORM.UNI_ID_LABEL} validation={uniIdValidation} maxLength={10} />
                        </div>
                    </Form>
                </div>
            </div>
            <Modal>
                <div className="w-1/2 flex flex-col gap-4 bg-backgroundDashboard p-4 rounded-xl border-orange-400 border-solid border">
                    <div className="w-full flex justify-end"><Button variant="outlineNeutral" className="flex justify-center items-center p-2 rounded-full hover:bg-backgroundDashboard hover:text-black" onClick={() => close()}><span className="translate-y-0.5">X</span></Button></div>
                    <h4 className="flex flex-row justify-start items-center gap-2 font-bold text-xl"><Icon className="text-orange-400 -translate-y-1">error</Icon><span>{SERVER_REQ_FORM.NOT_VERIFIED_MODAL_TITLE}</span></h4>
                    <p>{SERVER_REQ_FORM.NOT_VERIFIED_MODAL_DESCRIPTION}</p>
                    <div className="w-full flex justify-end"><Button onClick={() => close()}>{SERVER_REQ_FORM.NOT_VERIFIED_MODAL_BUTTON}</Button></div>
                </div>
            </Modal>
        </>
    )
}