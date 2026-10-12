import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Kullanıcı Ekle',
};

export default function UserCreateLayout(props: { children: ReactNode }) {
    return props.children;
}
