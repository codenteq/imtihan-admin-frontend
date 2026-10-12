import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Kategoriler',
};

export default function CategoryLayout(props: { children: ReactNode }) {
    return props.children;
}
