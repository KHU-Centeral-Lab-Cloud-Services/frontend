"use client"

import { useState } from 'react';
import Form from '../common/form';
import { Input } from '../common/input';
import { Button } from '../common/button';
import { Icon } from '../common/icon';
import { HEADER_SIGNIN_BUTTON } from '@/constants/ui';
import { } from '@/constants/config';
import { emailValidator } from '@/lib/validation';
import { FieldValues } from 'react-hook-form';


export default function AuthButton() {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return (
        <div>
            {(open ? (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <AuthForm setFormClosed={handleClose} />
                </div>
            ) : (
                <Button className="flex px-4 gap-2" variant="default" type='button' onClick={handleOpen}>
                    <span>{HEADER_SIGNIN_BUTTON}</span>
                    <Icon type='solid' size="xs">user</Icon>
                </Button>
            ))}
        </div>
    );
}

type AuthFormProps = {
    setFormClosed: () => void
}

function AuthForm({ setFormClosed }: AuthFormProps) {
    const [signIn, setSignIn] = useState(true);
    const handleSetSignIn = () => setSignIn(true);
    const handleSetSignUp = () => setSignIn(false);

    return (
        <div className='bg-background rounded py-10 px-6 min-w-80'>
            {
                signIn ? (
                    <SignInForm />
                ) : (
                    <SignUpForm />
                )
            }
        </div>
    )
}

function SignInForm() {
    const handleSignInSubmit = (data: FieldValues) => {

    }

    return (
        <Form onSubmit={handleSignInSubmit}>
            <Input name='email' type='email' validation={emailValidator} />
            <Input name='email' type='email' validation={emailValidator} />
        </Form>
    )
}

function SignUpForm() {

    const handleSignUpSubmit = (data: FieldValues) => {

    }

    return (
        <Form onSubmit={handleSignUpSubmit}>
            <Input name='email' type='email' validation={emailValidator} />
        </Form >
    )
}