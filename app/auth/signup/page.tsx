"use client"

import Form from "@/components/common/form";
import { Input } from "@/components/common/input";
import { RadioGroup } from "@/components/common/inputs/radioGroup";
import { BuildingIcon, EmailIcon, IdCardIcon, PhoneIcon, UserIcon } from "@/components/common/icons/authIcons";
import { SIGNUP_COMPLETE_FORM, SIGNUP_FORM, TOAST_MESSAGES } from "@/constants/ui";
import { useToast } from "@/components/common/toast";
import { useAuth } from "@/src/lib/auth/AuthContext";
import { ReactNode, useState } from "react";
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
    nameValidator,
    nationalIdValidator,
    normalizeIranPhone,
    toLatinDigits,
    optionalCompanyPhoneValidator,
    optionalPhoneValidator,
    passwordRepeatValidator,
    strongPasswordValidator,
    studentIdValidator,
} from "@/src/lib/validation";
import { useRouter } from "next/navigation";
import { CustomerType } from "@/types/api/user";

type FieldMeta = { name: string; label: string; validation: AnySchema; iconNode?: ReactNode; note?: string; numeric?: boolean; ltr?: boolean; placeholder?: string };

const FIELD: Record<string, FieldMeta> = {
    nationalId: { name: "nationalId", label: SIGNUP_FORM.NATIONAL_ID_LABEL, validation: nationalIdValidator, iconNode: <IdCardIcon />, numeric: true },
    companyNationalId: { name: "companyNationalId", label: SIGNUP_FORM.COMPANY_NATIONAL_ID_LABEL, validation: companyNationalIdValidator, iconNode: <IdCardIcon />, numeric: true },
    facultyId: { name: "facultyId", label: SIGNUP_FORM.FACULTY_ID_LABEL, validation: facultyOrStudentIdValidator, note: SIGNUP_FORM.FACULTY_ID_NOTE, numeric: true },
    studentId: { name: "studentId", label: SIGNUP_FORM.STUDENT_ID_LABEL, validation: studentIdValidator, note: SIGNUP_FORM.STUDENT_ID_NOTE, numeric: true },
    companyName: { name: "companyName", label: SIGNUP_FORM.COMPANY_NAME_LABEL, validation: companyNameValidator, iconNode: <BuildingIcon /> },
    companyPhone: { name: "companyPhone", label: SIGNUP_FORM.COMPANY_PHONE_LABEL, validation: optionalCompanyPhoneValidator, iconNode: <PhoneIcon />, ltr: true, placeholder: "02112345678" },
};

// The top "primary id" field is ALWAYS `nationalId` (same field name for every
// customer type) so its value persists when the user switches type and its
// position never shifts. For a legal entity it's the representative's national
// id — only the label changes (see primaryIdLabel below).
const primaryIdLabel = (type: string) =>
    type === CustomerType.LEGAL ? SIGNUP_FORM.REP_NATIONAL_ID_LABEL : SIGNUP_FORM.NATIONAL_ID_LABEL;

// Fields shown below the role radios, per type. For legal: company name, the
// company's national id, and the (optional) company phone.
const DYNAMIC_FIELDS: Record<string, string[]> = {
    [CustomerType.FACULTY]: ["facultyId"],
    [CustomerType.STUDENT]: ["studentId"],
    [CustomerType.INDIVIDUAL]: [],
    [CustomerType.LEGAL]: ["companyName", "companyNationalId", "companyPhone"],
};

// UI type -> API `customerType` string. The spec does not enumerate these; values
// are inferred from the RegisterDto field prefixes and should be confirmed with the backend.
const API_CUSTOMER_TYPE: Record<string, string> = {
    [CustomerType.FACULTY]: "professor",
    [CustomerType.STUDENT]: "student",
    [CustomerType.INDIVIDUAL]: "external",
    [CustomerType.LEGAL]: "external",
};

const API_EXTERNAL_CUSTOMER_TYPE: Record<string, string> = {
    [CustomerType.INDIVIDUAL]: "real",
    [CustomerType.LEGAL]: "legal",
};

function renderField(key: string, labelOverride?: string) {
    const f = FIELD[key];
    // Note is a gray helper hint shown BELOW the field's own error message, so
    // the two never overlap and a wrong value still surfaces a real error.
    return (
        <div key={f.name} className="space-y-1">
            <Input
                name={f.name}
                type="text"
                inputMode={f.numeric ? "numeric" : undefined}
                dir={f.ltr ? "ltr" : undefined}
                className={f.ltr ? "text-left pl-11" : undefined}
                placeholder={f.placeholder}
                label={labelOverride ?? f.label}
                iconNode={f.iconNode}
                validation={f.validation}
            />
            {f.note && <p className="text-gray-400 text-[10px] leading-5 px-1 text-center">{f.note}</p>}
        </div>
    );
}

export default function SignUpPage() {
    const { login } = useAuth();
    const { showToast } = useToast();
    const router = useRouter();

    const [step, setStep] = useState<1 | 2>(1);
    // Default-select a type so the page isn't empty on open.
    const [customerType, setCustomerType] = useState<string>(CustomerType.INDIVIDUAL);
    const [step1Data, setStep1Data] = useState<FieldValues>({ userType: CustomerType.INDIVIDUAL });

    const handleSetSignIn = () => router.push(ROUTES.AUTH.SIGNIN);

    // Step 1 — capture identifiers, advance to step 2 (no backend call; OTP removed).
    const handleStep1Submit = async (data: FieldValues) => {
        setStep1Data(data);
        setStep(2);
    };

    const buildPayload = (s2: FieldValues): SignUpRequest => {
        const firstName = s2.firstName;
        const lastName = s2.lastName;
        // Normalise phones to +98XXXXXXXXXX before sending (tolerant of 09…, 9…,
        // +98…, Persian digits, etc.).
        const phone = normalizeIranPhone(s2.phoneNumber);
        const companyPhone = normalizeIranPhone(step1Data.companyPhone);
        // Convert any Persian/Arabic digits to Latin before sending.
        const toLatin = (v: unknown) => (v ? toLatinDigits(String(v)) : v);
        const nationalId = String(toLatin(step1Data.nationalId) ?? "");


        const base: SignUpRequest = {
            customerType: API_CUSTOMER_TYPE[customerType] ?? customerType,
            email: s2.email,
            password: s2.password,
            nationalId,
        };

        if (base.customerType === "external") {
            base.externalCustomerType = API_EXTERNAL_CUSTOMER_TYPE[customerType];
        }

        switch (customerType) {
            case CustomerType.FACULTY:
                return { ...base, professorId: toLatin(step1Data.facultyId) as string, professorFirstName: firstName, professorLastName: lastName };
            case CustomerType.STUDENT:
                return { ...base, studentId: toLatin(step1Data.studentId) as string, studentFirstName: firstName, studentLastName: lastName };
            case CustomerType.INDIVIDUAL:
                return {
                    ...base,
                    realExternalFirstName: firstName,
                    realExternalLastName: lastName,
                    realExternalEmail: s2.email,
                    realExternalNationalId: nationalId,
                    realExternalPhoneNumber: phone,
                };
            case CustomerType.LEGAL:
                return {
                    ...base,
                    // For a company the primary national id (top field) is the
                    // representative's; the company's own id goes in legalExternalId.
                    nationalId,
                    legalExternalId: toLatin(step1Data.companyNationalId) as string,
                    legalExternalName: step1Data.companyName,
                    legalExternalPersonName: `${firstName} ${lastName}`.trim(),
                    legalExternalPhoneNumber: companyPhone,
                };
            default:
                return base;
        }
    };

    // Step 2 — collect name + email + password and register.
    const handleStep2Submit = async (data: FieldValues) => {
        await sendApiRequest<SignUpRequest, SignInResponse>(
            {
                // Call the backend directly (NEXT_PUBLIC_API_BASE_URL), using the
                // real /auth/register route from the OpenAPI schema.
                baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
                url: API_URLS.AUTH.REGISTER,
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
                        <h2 className="text-[32px] font-bold">{SIGNUP_COMPLETE_FORM.TITLE}</h2>
                        <h3 className="text-gray-500 text-sm text-center">{SIGNUP_COMPLETE_FORM.DESCRIPTION}</h3>
                    </div>
                    <Form className="space-y-6" onSubmit={handleStep2Submit} submitText={SIGNUP_COMPLETE_FORM.SUBMIT}>
                        <Input type="text" name="firstName" label={SIGNUP_COMPLETE_FORM.FIRST_NAME} validation={nameValidator} iconNode={<UserIcon />} placeholder="نام خود را وارد کنید" />
                        <Input type="text" name="lastName" label={SIGNUP_COMPLETE_FORM.LAST_NAME} validation={nameValidator} iconNode={<UserIcon />} placeholder="نام خانوادگی خود را وارد کنید" />
                        <Input type="text" name="email" label={SIGNUP_COMPLETE_FORM.EMAIL} validation={emailValidator} iconNode={<EmailIcon />} placeholder="ایمیل خود را وارد کنید" />
                        <Input type="password" name="password" label={SIGNUP_COMPLETE_FORM.PASSWORD} validation={strongPasswordValidator} />
                        <Input type="password" name="confirmPassword" label={SIGNUP_COMPLETE_FORM.CONFIRM_PASSWORD} validation={passwordRepeatValidator} />
                        <Input type="tel" name="phoneNumber" dir="ltr" className="text-left pl-11" placeholder="09123456789" label={SIGNUP_COMPLETE_FORM.PHONE_OPTIONAL} validation={optionalPhoneValidator} iconNode={<PhoneIcon />} />
                    </Form>
                    <Button type="button" variant="link" className="m-0 p-0" onClick={() => setStep(1)}>
                        {SIGNUP_COMPLETE_FORM.BACK_BUTTON}
                    </Button>
                </div>
            ) : (
                <>
                    <div className="space-y-6">
                        <div className="flex flex-col justify-center items-center gap-4">
                            <h2 className="text-[32px] font-bold">{SIGNUP_FORM.TITLE}</h2>
                        </div>

                        <Form onSubmit={handleStep1Submit} className="space-y-5" submitText={SIGNUP_FORM.NEXT_BUTTON} defaultValues={step1Data}>
                            {renderField("nationalId", primaryIdLabel(customerType))}

                            <RadioGroup
                                name="userType"
                                options={SIGNUP_FORM.USER_TYPE_OPTIONS}
                                validation={customerTypeValidator}
                                onValueChange={setCustomerType}
                            />

                            {DYNAMIC_FIELDS[customerType]?.map((key) => renderField(key))}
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
