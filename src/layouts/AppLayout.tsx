'use client';

import Sidebar from '@/layouts/Sidebar';
import Header from '@/layouts/Header';
import BottomNavigation from '@/layouts/BottomNavigation';
import { Toaster } from 'react-hot-toast';
import BackButton from '@/components/BackButton';
import { ReactNode } from 'react';
import { useSelector } from '@/store';

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const { root } = useSelector(state => state.root);

    return (
        <>
            {/* Page Heading */}
            <Header name={root?.title || 'imtihan'} />

            <main className="md:flex">
                {/* Mobile Back-Button */}
                <BackButton />

                {/* Page Sidebar */}
                <Sidebar />

                {/* Page Content */}
                <div className="w-full min-h-screen bg-white dark:bg-black lg:px-4 px-2 py-16">
                    {children}
                </div>
            </main>

            {/* Mobile Menu */}
            <BottomNavigation />

            <Toaster position="top-right" />
        </>
    );
}
