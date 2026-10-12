'use client';
import { useEffect, ReactNode, useState } from 'react';
import { AuthContext, AuthStatus } from './AuthContext';
import {
    forgotPasswordAPI,
    getMeAPI,
    loginAPI,
    logoutAPI,
    resendVerificationEmailAPI,
    resetPasswordAPI,
} from '@/services/auth';
import {
    IAuthUserResponse,
    IForgotPasswordForm,
    ILoginForm,
    IResetPasswordForm,
} from '@/types/IAuth';
import { useRouter } from 'next/navigation';

interface IAuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: IAuthProviderProps) {
    const [user, setUser] = useState<IAuthUserResponse | null>(null);
    const [status, setStatus] = useState<AuthStatus>('loading');
    const [errorMessages, setErrorMessages] = useState<string[] | null>(null);
    const { push } = useRouter();

    async function login(data: ILoginForm) {
        await loginAPI(data)
            .then(data => {
                setUser(data);
                setStatus('authenticated');
            })
            .catch(err => {
                setErrorMessages(err.errors);
                setUser(null);
                throw err;
            });
    }

    async function forgotPassword(data: IForgotPasswordForm) {
        return forgotPasswordAPI(data).catch(err => {
            setErrorMessages(err.errors);
        });
    }

    async function resetPassword(data: IResetPasswordForm) {
        return resetPasswordAPI(data).catch(err => {
            setErrorMessages(err.errors);
        });
    }

    async function resendEmailVerification() {
        return await resendVerificationEmailAPI();
    }

    async function destroySession() {
        setUser(null);
        setStatus('unauthenticated');
    }

    async function logout() {
        logoutAPI()
            .then(() => {
                destroySession();
            })
            .catch(() => {
                destroySession();
            });
    }

    useEffect(() => {
        getMeAPI()
            .then(data => {
                setStatus('authenticated');
                setUser(data);
            })
            .catch(async () => {
                await destroySession();
            });
    }, []);

    useEffect(() => {
        if (status === 'unauthenticated') {
            push('/auth/login');
        }
    }, [status]);

    useEffect(() => {
        if (
            status === 'authenticated' &&
            window.location.pathname.startsWith('/auth/') &&
            window.location.pathname !== '/auth/verify-email'
        ) {
            push('/');
        }
    }, [status]);

    return (
        <AuthContext.Provider
            value={{
                user,
                status,
                errorMessages,
                login,
                forgotPassword,
                resetPassword,
                resendEmailVerification,
                logout,
                destroySession,
            }}>
            {children}
        </AuthContext.Provider>
    );
}
