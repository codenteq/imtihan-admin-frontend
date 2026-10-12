import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Duyuru Oluştur',
};

export default function AnnouncementCreateLayout(props: { children: ReactNode }) {
    return props.children;
}
