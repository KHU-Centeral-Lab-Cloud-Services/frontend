"use client"

import React, { useEffect } from 'react';
import Form from '@/components/common/form';
import { Input } from '@/components/common/input';
import { TOAST_MESSAGES, USER_PROFILE_FORM } from '@/constants/ui';
import { firstNameValidator, lastNameValidator, nationalIdValidator, phoneNumberValidator } from '@/src/lib/validation';
import { FieldValues } from 'react-hook-form';
import { sendApiRequest } from '@/src/lib/requestHelper';
import { API_URLS, ROUTES } from '@/constants/config';
import { useToast } from '@/components/common/toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/lib/auth/AuthContext';

export default function ProfilePage() {
    const { showToast } = useToast();
    const router = useRouter();
    const { user } = useAuth();

    useEffect(() => {
        if (!user?.nationalId) showToast(TOAST_MESSAGES.PROFILE_NOT_COMPLETED, "warning");
    }, [])

    const handleSubmit = async (data: FieldValues) => {
        sendApiRequest({
            url: API_URLS.USER.UPDATE_PROFILE,
            method: "PUT",
            data
        }, ({ message }) => showToast(message, "error"), ({ message }) => {
            showToast(message);
            router.push(ROUTES.USER_DASHBOARD.ROOT)
        }, true)
    };

    return (
        <div className='w-full h-full flex'>
            <Form onSubmit={handleSubmit} defaultValues={user as FieldValues} className='w-1/2 space-y-12 p-12'>
                <Input
                    type="text"
                    id="firstName"
                    name="firstName"
                    label={USER_PROFILE_FORM.FIRST_NAME}
                    validation={firstNameValidator}
                />
                <Input
                    type="text"
                    id="lastName"
                    name="lastName"
                    label={USER_PROFILE_FORM.LAST_NAME}
                    validation={lastNameValidator}
                />
                <Input
                    type="text"
                    id="phoneNumber"
                    name="phoneNumber"
                    label={USER_PROFILE_FORM.PHONE_NUMBER}
                    validation={phoneNumberValidator}
                />
                <Input
                    type="text"
                    id="nationalId"
                    name="nationalId"
                    label={USER_PROFILE_FORM.NATIONAL_ID}
                    validation={nationalIdValidator}
                />
            </Form>
        </div>
    );
};
