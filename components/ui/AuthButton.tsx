"use client"

import { Button } from '../common/button';
import { Icon } from '../common/icon';
import { HEADER_DASHBOARD_BUTTON, HEADER_SIGNIN_BUTTON, } from '@/constants/ui';
import { ROUTES } from '@/constants/config';
import { AuthProvider, useAuth } from '@/src/lib/auth/AuthContext';
import Link from 'next/link';

export default function AuthButton() {
    return (
        <AuthProvider>
            <AuthButtonContent />
        </AuthProvider>
    );
}

function AuthButtonContent() {
    const { user } = useAuth();
    console.log(user);
    const url = user ? ROUTES.USER_DASHBOARD.ROOT : ROUTES.AUTH.SIGNIN;

    return (
        <div>
            <Link href={url} >
                <Button className="flex px-4 gap-2" variant="default" type='button'>
                    <span>{user ? HEADER_DASHBOARD_BUTTON : HEADER_SIGNIN_BUTTON}</span>
                    <Icon type='solid' size="xs">user</Icon>
                </Button>
            </Link>
        </div>

    )
}
