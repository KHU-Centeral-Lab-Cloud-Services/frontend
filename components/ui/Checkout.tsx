"use client"

import { CHECKOUT_FORM, CURRENCY_TEXT, ERROR_MESSAGES } from "@/constants/ui"
import { Button } from "../common/button"
import { Input } from "../common/input"
import Form from "../common/form"
import { useModal } from "../common/modal"
import { useRouter } from "next/navigation"
import { ROUTES } from "@/constants/config"
import { Icon } from "../common/icon"
import * as yup from "yup"
import { Plan } from "@/types/plan"

interface CheckoutProps {
    plan: Plan;
    price: number;
}

export default function Checkout({ plan, price }: CheckoutProps) {

    const router = useRouter();

    const { open, close, Modal } = useModal({
        closeOnOverlayClick: true,
        relativeToParent: false,
        className: "w-full h-full flex flex-col justify-between items-center",
        overlayClassName: "w-full h-full flex flex-col justify-between items-center",
        contentClassName: "w-full h-full flex flex-col justify-between items-center"
    });


    const handleDiscountSubmit = async () => {
        // sendApiRequest({
        //     url: API_URLS.USER.UPDATE_PROFILE,
        //     method: "PUT",
        //     data
        // }, ({ message }) => showToast(message, "error"), ({ message }) => {
        //     showToast(message);
        //     router.push(ROUTES.USER_DASHBOARD.ROOT)
        // }, true)

    };

    const handlePay = () => {
        open();
    }

    const handlePayDecline = () => {
        close();
    }

    const handlePaySubmit = () => {
        if (plan?.id) {
            document.cookie = `selectedPlanId=${plan.id.toString()}; path=/; max-age=3600`;
            router.push(ROUTES.USER_DASHBOARD.BUY_TRACK_PAYMENT);
        }
    }

    return (
        <div className="w-full h-full flex flex-col justify-between items-center">
            <div className="w-full flex flex-col gap-4 pb-8">
                <div className="w-full flex flex-row">
                    <div className="w-full flex justify-start"><h3 className="text-2xl font-semibold">{CHECKOUT_FORM.PRICE_TEXT}</h3></div>
                    <div className="w-full flex justify-end"><p className="text-destructive text-lg font-bold">{price.toLocaleString("fa-IR")} {CURRENCY_TEXT}</p></div>
                </div>
                <div className="w-full flex justify-end"><p className="text-slate-500 ">{CHECKOUT_FORM.PAYMENT_FINAL_NO_CASHBACK_ALERT}</p></div>
            </div>
            <div className="w-full flex flex-col gap-2">
                <p className="font-semibold">{CHECKOUT_FORM.DISCOUNT_LABEL}</p>
                <Form onSubmit={handleDiscountSubmit}
                    className="flex flex-row justify-center items-center gap-2 relative w-full"
                    customSubmitButton={
                        (<Button type="submit" className="w-auto m-0 px-4 py-2 absolute left-1 bottom-1 rounded-[.85rem]"><p>{CHECKOUT_FORM.DISCOUNT_SUBMIT}</p></Button>)
                    }>
                    <Input
                        name='trackingCode'
                        label=""
                        placeholder={CHECKOUT_FORM.DISCOUNT_PLACEHOLDER}
                        validation={yup
                            .string()
                            .required(ERROR_MESSAGES.FIELD_CANT_BE_EMPTY)}
                        noErrorMessage
                    />
                </Form>
            </div>
            <div className="py-8">
                <Button onClick={handlePay} className="px-20 py-6">{CHECKOUT_FORM.PAY_BUTTON}</Button>
            </div>
            <Modal panelClassName="h-full max-h-none" bodyClassName="!p-0 h-full flex items-center justify-center">
                <div className="h-full w-full flex justify-center items-center">
                    <div className="h-3/5 flex flex-col justify-between items-center bg-background rounded-lg p-8">
                        <div className="flex flex-col gap-4">
                            <span className="flex flex-row justify-start items-start gap-4">
                                <Icon className="text-yellow-400" solid>error-circle</Icon>
                                <h3 className="text-2xl font-semibold">{CHECKOUT_FORM.PAYMENT_FINAL_NO_CASHBACK_ALERT}</h3>
                            </span>
                            <h6 className="text-lg text-gray-500">{CHECKOUT_FORM.PAYMENT_FULFILLED_DESCRIPTION}</h6>
                        </div>

                        <div className="w-full flex justify-end items-center">
                            <div className="flex flex-row gap-4">
                                <Button onClick={handlePayDecline} variant="outline" className="w-full">{CHECKOUT_FORM.CANCEL_BUTTON}</Button>
                                <Button onClick={handlePaySubmit} className="w-full">{CHECKOUT_FORM.PAY_BUTTON}</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    )
}