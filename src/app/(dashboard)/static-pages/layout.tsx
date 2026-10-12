import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Statik Sayfalar',
};

export default function StaticPageLayout(props: { children: ReactNode }) {
    return props.children;
}
