import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dersler',
};

export default function UserLayout(props: { children: ReactNode }) {
    return props.children;
}
