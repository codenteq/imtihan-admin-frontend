import React, { ReactNode } from 'react';

import {
    BanknotesIcon,
    BookmarkIcon,
    CreditCardIcon,
    DocumentTextIcon,
    HomeIcon,
    LanguageIcon,
    PaperClipIcon,
    QuestionMarkCircleIcon,
    Squares2X2Icon,
    TagIcon,
    UserCircleIcon,
    UserIcon,
    UsersIcon, WindowIcon,
} from '@heroicons/react/24/outline';

export interface IMenuItem {
    name: string;
    icon: ReactNode;
    path: string;
}

interface IMenuConfig {
    desktop: IMenuItem[];
    mobile: IMenuItem[];
    account: IMenuItem[];
}

const menuConfig: IMenuConfig = {
    desktop: [
        {
            name: 'Ana Sayfa',
            icon: <HomeIcon className="inline-block w-6 h-6" />,
            path: '/',
        },
        {
            name: 'Kullanıcılar',
            icon: <UsersIcon className="inline-block w-6 h-6" />,
            path: '/users',
        },
        {
            name: 'Sorular',
            icon: <QuestionMarkCircleIcon className="inline-block w-7 h-7" />,
            path: '/questions',
        },
        {
            name: 'Kategoriler',
            icon: <TagIcon className="inline-block w-7 h-7" />,
            path: '/categories',
        },
        {
            name: 'İmtihanlar',
            icon: <WindowIcon className="inline-block w-7 h-7" />,
            path: '/exams',
        },
        {
            name: 'Koşullar',
            icon: <Squares2X2Icon className="inline-block w-6 h-6" />,
            path: '/conditions',
        },
        {
            name: 'Dersler',
            icon: <PaperClipIcon className="inline-block w-6 h-6" />,
            path: '/lessons',
        },
        {
            name: 'Duyurular',
            icon: <BookmarkIcon className="inline-block w-6 h-6" />,
            path: '/announcements',
        },

        {
            name: 'Abonelik Planları',
            icon: <CreditCardIcon className="inline-block w-6 h-6" />,
            path: '/subscription/plans',
        },
        {
            name: 'Abonelik Ürünleri',
            icon: <BookmarkIcon className="inline-block w-6 h-6" />,
            path: '/subscription/products',
        },
        {
            name: 'Mevcut Abonelikler',
            icon: <UserCircleIcon className="inline-block w-6 h-6" />,
            path: '/subscription/subscriptions',
        },
        {
            name: 'Diller',
            icon: <LanguageIcon className="inline-block w-6 h-6" />,
            path: '/languages',
        },
        {
            name: 'Statik Sayfalar',
            icon: <DocumentTextIcon className="inline-block w-6 h-6" />,
            path: '/static-pages',
        },
        {
            name: 'Hesap',
            icon: <UserIcon className="inline-block w-6 h-6" />,
            path: '/account',
        },
    ],
    mobile: [
        {
            name: 'Ana Sayfa',
            icon: <HomeIcon className="inline-block w-7 h-7" />,
            path: '/',
        },
        {
            name: 'Diller',
            icon: <LanguageIcon className="inline-block w-7 h-7" />,
            path: '/languages',
        },
        {
            name: 'Duyurular',
            icon: <BookmarkIcon className="inline-block w-7 h-7" />,
            path: '/announcements',
        },
        {
            name: 'Hesap',
            icon: <UserIcon className="inline-block w-7 h-7" />,
            path: '/account',
        },
    ],
    account: [
        {
            name: 'Hesap Ayarlarım',
            icon: (
                <UserCircleIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/account/settings',
        },
        {
            name: 'Kullanıcılar',
            icon: <UsersIcon className="text-brand w-6 h-6 mr-2 float-left" />,
            path: '/users',
        },
        {
            name: 'Sorular',
            icon: (
                <QuestionMarkCircleIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/questions',
        },
        {
            name: 'Kategoriler',
            icon: <TagIcon className="text-brand w-6 h-6 mr-2 float-left" />,
            path: '/categories',
        },
        {
            name: 'İmtihanlar',
            icon: <WindowIcon className="text-brand w-6 h-6 mr-2 float-left" />,
            path: '/exams',
        },
        {
            name: 'Dersler',
            icon: (
                <PaperClipIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/lessons',
        },

        {
            name: 'Abonelik Planları',
            icon: (
                <CreditCardIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/subscription/plans',
        },
        {
            name: 'Abonelik Ürünleri',
            icon: (
                <BookmarkIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/subscription/products',
        },
        {
            name: 'Mevcut Abonelikler',
            icon: (
                <UserCircleIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/subscription/subscriptions',
        },
        {
            name: 'Koşullar',
            icon: (
                <Squares2X2Icon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/conditions',
        },
        {
            name: 'Statik Sayfalar',
            icon: (
                <DocumentTextIcon className="text-brand w-6 h-6 mr-2 float-left" />
            ),
            path: '/static-pages',
        },
    ],
};

export default menuConfig;
