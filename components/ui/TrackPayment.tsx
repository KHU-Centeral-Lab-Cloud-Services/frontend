"use client"

import { CURRENCY_TEXT, ERROR_MESSAGES, TOAST_MESSAGES, TRACK_PAYMENT_FORM } from "@/constants/ui"
import { Button } from "../common/button"
import { Input } from "../common/input"
import Form from "../common/form"
import { FieldValues } from "react-hook-form"
import { useToast } from "../common/toast"
import * as yup from "yup";
import { sendApiRequestV2 } from "@/src/lib/requestHelper"
import { API_URLS, ROUTES } from "@/constants/config"
import { useRouter } from "next/navigation"
import { Plan } from "@/types/plan"

interface TrackPaymentProps {
    planId: Plan["id"];
    price: number
}

export default function TrackPayment({ price, planId }: TrackPaymentProps) {
    const router = useRouter();
    const { showToast } = useToast();

    const handlePaymentTrackingCodeSubmit = async (data: FieldValues) => {
        data["serviceId"] = planId;

        const response = await sendApiRequestV2({ url: API_URLS.PURCHASE.CREATE_PURCHASE, method: "POST", data }, true);
        if (response.status) {
            router.push(ROUTES.USER_DASHBOARD.MY_VPS);
        } else {
            showToast(TOAST_MESSAGES.FAILED_REQUEST_USER_RETRY);
        }

    }

    return (
        <div className="w-full h-full flex flex-col justify-between items-center bg-transparent">
            <div className="w-full bg-transparent">
                <p>{TRACK_PAYMENT_FORM.TRACKING_CODE_SUBMIT_WARNING}</p>
            </div>
            <div className="w-full flex flex-col rounded shadow-lg bg-white p-8">
                <div className="w-full flex flex-row gap-4 pb-8">
                    <div className="w-full flex justify-start"><h3 className="text-2xl font-semibold">{TRACK_PAYMENT_FORM.PRICE_TEXT}</h3></div>
                    <div className="w-full flex justify-end"><p className="text-destructive text-lg font-bold">{price.toLocaleString("fa-IR")} {CURRENCY_TEXT}</p></div>
                </div>
                <div >
                    <p className="font-semibold">{TRACK_PAYMENT_FORM.TRACKING_CODE_LABEL}</p>
                    <Form onSubmit={handlePaymentTrackingCodeSubmit}
                        className="flex flex-row justify-center items-center gap-2 relative w-full"
                        customSubmitButton={
                            (<Button type="submit" className="w-auto m-0 px-4 py-2 absolute left-1 bottom-1 rounded-[.85rem]"><p>{TRACK_PAYMENT_FORM.TRACKING_CODE_SUBMIT}</p></Button>)
                        }>
                        <Input
                            name='trackingCode'
                            label=""
                            placeholder={TRACK_PAYMENT_FORM.TRACKING_CODE_PLACEHOLDER}
                            validation={yup
                                .string()
                                .required(ERROR_MESSAGES.FIELD_CANT_BE_EMPTY)}
                            noErrorMessage
                        />
                    </Form>
                </div>
            </div>
        </div>
    )
}