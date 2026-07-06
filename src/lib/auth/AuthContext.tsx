'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { StoredUser } from '@/types/auth';
import { sendApiRequest } from '../requestHelper';
import { GetUserInfoResponse } from '@/types/api/user';
import { API_URLS } from '@/constants/config';
import { useToast } from '@/components/common/toast';
import { SignInResponse } from '@/types/api/auth';

type LoginProps = {
    token: string
}

interface AuthContextType {
    user: StoredUser | null;
    login: (props: LoginProps) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const { showToast } = useToast();

    const [user, setUser] = useState<StoredUser | null>(null);
    const [token, setToken] = useState<string | null>(typeof window !== "undefined" ? localStorage.getItem('authToken') : null);

    useEffect(() => {
        if (token) {
            // Fetch the full user data from the API
            const fetchUserData = async () => {
                await sendApiRequest<null, GetUserInfoResponse>({
                    url: API_URLS.USER.GET_INFO,
                    method: "get",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                },
                    ({ message }) => showToast(message, 'error'),
                    ({ responseData }) => {
                        setUser(responseData);
                    }
                )
            };

            fetchUserData();
        }
    }, [token, showToast]);

    const login = async (props: LoginProps) => {
        localStorage.setItem('authToken', props.token);
        setToken(props.token);
    };

    const logout = async () => {
        await sendApiRequest<null, SignInResponse>({
            baseURL: process.env.NEXT_PUBLIC_BASE_URL,
            url: API_URLS.AUTH.NEXT_LOGOUT,
            method: "GET",
        },
            ({ message }) => showToast(message, 'error'),
            ({ message }) => {
                localStorage.clear();
                setToken(null);
                setUser(null);
                showToast(message);
            }
        )
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
