'use client';

import ApplicationLogo from '@/components/ApplicationLogo';
import AuthCard from '@/components/AuthCard';
import AuthSessionStatus from '@/components/AuthSessionStatus';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button, Input, Label, Switch } from '@codenteq/interfeys';
import { useAuthContext } from '@/auth/hooks/useAuthContext';

export default function LoginPage() {
    const params = useSearchParams();
    const { push } = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const { login, errorMessages } = useAuthContext();

    const [isRevealPassword] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [shouldRemember, setShouldRemember] = useState(false);
    const [status, setStatus] = useState<string | undefined>(undefined);

    useEffect(() => {
        const reset = params.get('reset');
        if (reset && reset.length > 0 && errorMessages?.length === 0) {
            setStatus(atob(reset as string));
        } else {
            setStatus(undefined);
        }
    }, []);

    const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);

        login({
            email,
            password,
            remember: shouldRemember,
        })
            .then(() => {
                push('/');
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    };

    return (
        <AuthCard
            logo={
                <Link href="/">
                    <div>
                        <ApplicationLogo width={144} height={32} />
                    </div>
                </Link>
            }>
            {/* Session Status */}
            <AuthSessionStatus className="mb-4" status={status} />

            <form onSubmit={submitForm}>
                {/* Email Address */}
                <div>
                    <Input
                        id="email"
                        type="email"
                        value={email}
                        className="block mt-1 w-full"
                        placeholder="E-posta adresi veya kullanıcı adı"
                        onChange={event => setEmail(event.target.value)}
                        required
                        autoFocus
                        messages={errorMessages?.email}
                    />
                </div>

                {/* Password */}
                <div className="mt-4">
                    <Input
                        id="password"
                        type={isRevealPassword ? 'text' : 'password'}
                        value={password}
                        className="block mt-1 w-full pr-10"
                        placeholder="Şifre"
                        onChange={event => setPassword(event.target.value)}
                        required
                        autoComplete="current-password"
                        messages={errorMessages?.password}
                    />
                </div>

                {/* Remember Me */}
                <div className="block mt-4">
                    <Switch
                        type={'checkbox'}
                        id="remember_me"
                        name="remember"
                        label="Beni hatırla"
                        onChange={event =>
                            setShouldRemember(event.target.checked)
                        }
                    />
                </div>

                {/* Button */}
                <div className="flex items-center justify-between mt-4">
                    <Link href="/auth/forgot-password">
                        <span className="underline text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-500">
                            Şifrenizi mi unuttunuz?
                        </span>
                    </Link>

                    <Button
                        isLoading={isLoading}
                        type={'submit'}
                        label={'Giriş yap'}
                    />
                </div>
            </form>

            <hr className="my-8 w-full h-px bg-zinc-200 border-0 dark:bg-zinc-700" />

            <Label className="text-center text-xs my-4">
                Bu site CAPTCHA tarafından korunmaktadır ve CloudFlare{' '}
                <Link
                    href="https://www.cloudflare.com/privacypolicy/"
                    className="underline"
                    target="_blank">
                    Gizlilik Politikası
                </Link>{' '}
                ile{' '}
                <Link
                    href="https://www.cloudflare.com/website-terms/"
                    className="underline"
                    target="_blank">
                    Hizmet Koşulları
                </Link>{' '}
                geçerlidir.
            </Label>
        </AuthCard>
    );
}
