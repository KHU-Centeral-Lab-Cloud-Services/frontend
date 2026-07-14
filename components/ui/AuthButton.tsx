"use client"

import { Button } from '../common/button';
import { HEADER_DASHBOARD_BUTTON, HEADER_SIGNIN_BUTTON } from '@/constants/ui';
import { ROUTES } from '@/constants/config';
import { AuthProvider, useAuth } from '@/src/lib/auth/AuthContext';
import Link from 'next/link';
import UserLightIcon from '@/public/icons/landing/user-light.svg';

export default function AuthButton() {
    return (
        <AuthProvider>
            <AuthButtonContent />
        </AuthProvider>
    );
}

function AuthButtonContent() {
    const { user } = useAuth();
    const url = user ? ROUTES.USER_DASHBOARD.ROOT : ROUTES.AUTH.SIGNIN;

    return (
        <Link href={url}>
            <Button
                variant="default"
                size="v2"
                type="button"
                icon={<UserLightIcon className="h-6 w-6" aria-hidden />}
                iconPosition='end'
                className='font-semibold'
            >
                {user ? HEADER_DASHBOARD_BUTTON : HEADER_SIGNIN_BUTTON}
            </Button>
        </Link>
    );
}
