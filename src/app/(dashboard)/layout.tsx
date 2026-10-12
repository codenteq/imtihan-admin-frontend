'use client';

import React, { ReactNode, useEffect } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { useRouter } from 'next/navigation';
import Role from '@/enums/role';
import { useAuthContext } from '@/auth/hooks/useAuthContext';
import SplashScreen from '@/components/SplashScreen';

export default function DashboardLayout(props: { children: ReactNode }) {
    const { user, status } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
        setTimeout(() => {
            if (!user) {
                router.push('/auth/login');
            }
        }, 2000);
    }, []);

    if (status === 'loading') {
        return <SplashScreen />;
    }

    if (user && user?.role === Role.ADMIN) {
        return <AppLayout>{props.children}</AppLayout>;
    }

    return null;
}
