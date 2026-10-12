import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Koşullar',
};

export default function ConditionLayout(props: { children: ReactNode }) {
    return props.children;
}
