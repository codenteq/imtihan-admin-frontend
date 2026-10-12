import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Statik Sayfa Ekle',
};

export default function StaticPageCreateLayout(props: { children: ReactNode }) {
    return props.children;
}
