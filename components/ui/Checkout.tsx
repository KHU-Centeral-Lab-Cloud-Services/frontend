"use client"

import { CHECKOUT_FORM, CURRENCY_TEXT } from "@/constants/ui"
import { Button } from "../common/button"
import { Input } from "../common/input"
import Form from "../common/form"

interface CheckoutProps {
    price: number
}

export default function Checkout({ price }: CheckoutProps) {

    return (
        <div className="w-full h-full flex flex-col justify-between items-center">
            <div className="w-full flex flex-col">
                <div className="w-full flex justify-start"><h3 className="text-2xl font-semibold">{CHECKOUT_FORM.PRICE_TEXT}</h3></div>
                <div className="w-full flex justify-end"><p className="text-primary text-lg font-bold">{price.toLocaleString("fa-IR")} {CURRENCY_TEXT}</p></div>
            </div>
            <div>
                <Form onSubmit={() => { }}
                    className="flex flex-row justify-center items-center gap-2"
                    customSubmitButton={
                        (<Button type="submit" className="w-auto px-4" style={{ marginTop: 0 }}><p>{CHECKOUT_FORM.DISCOUNT_SUBMIT}</p></Button>)
                    }>
                    <Input name='discount' label={CHECKOUT_FORM.DISCOUNT_LABEL} placeholder={CHECKOUT_FORM.DISCOUNT_PLACEHOLDER} />
                </Form>
            </div>
            <div className="py-4">
                <Button className="px-20">{CHECKOUT_FORM.PAY_BUTTON}</Button>
            </div>
        </div>
    )
}