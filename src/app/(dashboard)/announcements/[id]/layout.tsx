import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Duyuru Düzenle',
};

export default function AnnouncementEditLayout(props: { children: ReactNode }) {
    return props.children;
}
