import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Diller',
};

export default function LanguageLayout(props: { children: ReactNode }) {
    return props.children;
}
