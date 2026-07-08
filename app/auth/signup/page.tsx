"use client"

import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { RadioGroup } from "@/components/common/inputs/radioGroup";
import { SIGNUP_COMPLETE_FORM, SIGNUP_FORM, TOAST_MESSAGES } from "@/constants/ui";
import { useToast } from "@/components/common/toast";
import { useAuth } from "@/src/lib/auth/AuthContext";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { AnySchema } from "yup";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { SignInResponse, SignUpRequest } from "@/types/api/auth";
import { API_URLS, ROUTES } from "@/constants/config";
import { Button } from "@/components/common/button";
import {
    companyNameValidator,
    companyNationalIdValidator,
    customerTypeValidator,
    emailValidator,
    facultyOrStudentIdValidator,
    fullNameValidator,
    nationalIdValidator,
    optionalPhoneValidator,
    passwordRepeatValidator,
    strongPasswordValidator,
    studentIdValidator,
} from "@/src/lib/validation";
import { useRouter } from "next/navigation";
import { CustomerType } from "@/types/api/user";

type FieldMeta = { name: string; label: string; validation: AnySchema; icon?: string; note?: string };

// Step-1 identifier fields, keyed by field id.
const FIELD: Record<string, FieldMeta> = {
    nationalId: { name: "nationalId", label: SIGNUP_FORM.NATIONAL_ID_LABEL, validation: nationalIdValidator, icon: "id-card" },
    email: { name: "email", label: SIGNUP_FORM.EMAIL_LABEL, validation: emailValidator, icon: "envelope" },
    facultyId: { name: "facultyId", label: SIGNUP_FORM.FACULTY_ID_LABEL, validation: facultyOrStudentIdValidator, icon: "user", note: SIGNUP_FORM.FACULTY_ID_NOTE },
    studentId: { name: "studentId", label: SIGNUP_FORM.STUDENT_ID_LABEL, validation: studentIdValidator, icon: "user", note: SIGNUP_FORM.STUDENT_ID_NOTE },
    companyNationalId: { name: "companyNationalId", label: SIGNUP_FORM.COMPANY_NATIONAL_ID_LABEL, validation: companyNationalIdValidator, icon: "id-card" },
    companyName: { name: "companyName", label: SIGNUP_FORM.COMPANY_NAME_LABEL, validation: companyNameValidator, icon: "buildings" },
    representativeNationalId: { name: "representativeNationalId", label: SIGNUP_FORM.REP_NATIONAL_ID_LABEL, validation: nationalIdValidator, icon: "user" },
};

// Which step-1 fields each customer type requires (per the project brief).
const STEP1_FIELDS: Record<string, string[]> = {
    [CustomerType.FACULTY]: ["nationalId", "email", "facultyId"],
    [CustomerType.STUDENT]: ["nationalId", "email", "studentId"],
    [CustomerType.INDIVIDUAL]: ["nationalId", "email"],
    [CustomerType.LEGAL]: ["companyNationalId", "companyName", "representativeNationalId", "email"],
};

export default function SignUpPage() {
    const { login } = useAuth();
    const { showToast } = useToast();
    const router = useRouter();

    const [step, setStep] = useState<1 | 2>(1);
    // Default-select a type so the page isn't empty on open (individual = fewest fields).
    const [customerType, setCustomerType] = useState<string>(CustomerType.INDIVIDUAL);
    const [step1Data, setStep1Data] = useState<FieldValues>({ userType: CustomerType.INDIVIDUAL });

    const handleSetSignIn = () => router.push(ROUTES.AUTH.SIGNIN);

    // Step 1 — capture identifiers, advance to step 2 (no backend call; OTP removed).
    const handleStep1Submit = async (data: FieldValues) => {
        setStep1Data(data);
        setStep(2);
    };

    const buildPayload = (s2: FieldValues): SignUpRequest => {
        // Design uses a single "نام و نام خانوادگی" field — split into first/last.
        const parts = String(s2.fullName ?? "").trim().split(/\s+/);
        const firstName = parts[0] ?? "";
        const lastName = parts.length > 1 ? parts.slice(1).join(" ") : parts[0] ?? "";

        const base: SignUpRequest = {
            customerType,
            email: step1Data.email,
            firstName,
            lastName,
            password: s2.password,
            phoneNumber: s2.phoneNumber || undefined,
        };
        if (customerType === CustomerType.LEGAL) {
            return {
                ...base,
                companyNationalId: step1Data.companyNationalId,
                companyName: step1Data.companyName,
                representativeNationalId: step1Data.representativeNationalId,
            };
        }
        const withNationalId: SignUpRequest = { ...base, nationalId: step1Data.nationalId };
        if (customerType === CustomerType.FACULTY) withNationalId.facultyId = step1Data.facultyId;
        if (customerType === CustomerType.STUDENT) withNationalId.studentId = step1Data.studentId;
        return withNationalId;
    };

    // Step 2 — collect name + password and register.
    const handleStep2Submit = async (data: FieldValues) => {
        await sendApiRequest<SignUpRequest, SignInResponse>(
            {
                baseURL: process.env.NEXT_PUBLIC_BASE_URL,
                url: API_URLS.AUTH.NEXT_SIGNUP,
                method: "POST",
                data: buildPayload(data),
            },
            ({ message }) => showToast(message, "error"),
            async ({ responseData }) => {
                await login({ token: responseData.token });
                showToast(TOAST_MESSAGES.LOGGED_IN_SUCCESS);
                router.push(ROUTES.USER_DASHBOARD.ROOT);
            }
        );
    };

    return (
        <div className="space-y-2 px-4 pt-4 h-full overflow-y-auto">
            {step === 2 ? (
                <div className="flex flex-col space-y-6 h-full">
                    <div className="flex flex-col justify-center items-center gap-4">
                        <h2 className="text-4xl font-bold">{SIGNUP_COMPLETE_FORM.TITLE}</h2>
                        <h3 className="text-gray-500 text-center">{SIGNUP_COMPLETE_FORM.DESCRIPTION}</h3>
                    </div>
                    <Form className="space-y-6" onSubmit={handleStep2Submit} submitText={SIGNUP_COMPLETE_FORM.SUBMIT}>
                        <Input type="text" name="fullName" label={SIGNUP_COMPLETE_FORM.FULLNAME} validation={fullNameValidator} icon="user" placeholder="نام و نام خانوادگی خود را وارد کنید" />
                        <Input type="password" name="password" label={SIGNUP_COMPLETE_FORM.PASSWORD} validation={strongPasswordValidator} icon="hide" />
                        <Input type="password" name="confirmPassword" label={SIGNUP_COMPLETE_FORM.CONFIRM_PASSWORD} validation={passwordRepeatValidator} icon="hide" />
                        <Input type="text" name="phoneNumber" label={SIGNUP_COMPLETE_FORM.PHONE_OPTIONAL} validation={optionalPhoneValidator} icon="phone" />
                    </Form>
                    <Button type="button" variant="link" className="m-0 p-0" onClick={() => setStep(1)}>
                        {SIGNUP_COMPLETE_FORM.BACK_BUTTON}
                    </Button>
                </div>
            ) : (
                <>
                    <div className="space-y-6">
                        <div className="flex flex-col justify-center items-center gap-4">
                            <h2 className="text-4xl font-bold">{SIGNUP_FORM.TITLE}</h2>
                        </div>

                        <Form onSubmit={handleStep1Submit} className="space-y-5" submitText={SIGNUP_FORM.NEXT_BUTTON} defaultValues={step1Data}>
                            <RadioGroup
                                name="userType"
                                options={SIGNUP_FORM.USER_TYPE_OPTIONS}
                                validation={customerTypeValidator}
                                onValueChange={setCustomerType}
                            />

                            {customerType &&
                                STEP1_FIELDS[customerType]?.map((key) => {
                                    const f = FIELD[key];
                                    return (
                                        <div key={f.name} className="space-y-1">
                                            <Input
                                                name={f.name}
                                                type="text"
                                                label={f.label}
                                                icon={f.icon}
                                                validation={f.validation}
                                                noErrorMessage={Boolean(f.note)}
                                            />
                                            {f.note && (
                                                <p className="text-destructive text-[10px] font-semibold leading-5 px-1 text-center">{f.note}</p>
                                            )}
                                        </div>
                                    );
                                })}
                        </Form>
                    </div>

                    <div className="pt-2 flex flex-row justify-center items-center gap-1">
                        <p>{SIGNUP_FORM.SWITCH_SIGN_IN_TEXT}</p>
                        <Button className="m-0 p-0" type="button" variant="link" onClick={handleSetSignIn}>
                            {SIGNUP_FORM.SWITCH_SIGNIN_LINK_TEXT}
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}
