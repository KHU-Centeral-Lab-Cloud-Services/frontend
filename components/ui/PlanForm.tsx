"use client"

import { Plan } from "@/types/plan"
import { FieldValues } from "react-hook-form";
import Form from "../common/form";
import { Input } from "../common/input";
import * as yup from "yup";
import { PLANS, SERVER_CONFIGURATIONS } from "@/constants/ui";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { API_URLS, ROUTES } from "@/constants/config";
import { useToast } from "../common/toast";
import { useRouter } from "next/navigation";

interface PlanFormProps {
    plan?: Plan;
}

export default function PlanForm({ plan }: PlanFormProps) {
    const { showToast } = useToast();
    const router = useRouter();

    const onSubmit = (data: FieldValues) => {
        data["graphic"] = data["graphic"] == "true";

        if (plan) {
            sendApiRequest({ url: API_URLS.ADMIN.VPS.EDIT_BASE + data.id, method: "PUT", data },
                ({ message }) => showToast(message),
                ({ message }) => {
                    showToast(message);
                    router.push(ROUTES.ADMIN_DASHBOARD.ALL_VPS);
                },
                true);
        } else {
            sendApiRequest({ url: API_URLS.ADMIN.VPS.CREATE, method: "POST", data },
                ({ message }) => showToast(message),
                ({ message }) => {
                    showToast(message);
                    router.push(ROUTES.ADMIN_DASHBOARD.ALL_VPS);
                },
                true);
        }

    }
    return (
        <Form onSubmit={onSubmit} defaultValues={plan as FieldValues}>

            <Input name="title" label={PLANS.TITLE} validation={yup.string().required()} />

            <Input type="select" name="ram" label={PLANS.RAM.TEXT} validation={yup.number().required()}
                options={SERVER_CONFIGURATIONS.RAM.map(v => ({ label: v.toString(), value: v }))}
            />

            <Input type="select" name="cpuCore" label={PLANS.CPU.TEXT} validation={yup.number().required()}
                options={SERVER_CONFIGURATIONS.CPU.map(v => ({ label: v.toString(), value: v }))}
            />

            <Input type="select" name="storage" label={PLANS.STORAGE.TEXT} validation={yup.number().required()}
                options={SERVER_CONFIGURATIONS.STORAGE.map(v => ({ label: v.toString(), value: v }))}
            />

            <Input type="number" name="duration" label={PLANS.DURATION.TEXT} validation={yup.number().min(1).required()} />

            <Input type="number" name="price" label={PLANS.PRICE} validation={yup.number().min(1).required()} />

            <Input type="select" name="graphic" label={PLANS.GPU.TEXT} options={[{ label: "دارد", value: "true" }, { label: "ندارد", value: "false" }]} validation={yup.boolean().required()}></Input>
        </Form>
    )
}