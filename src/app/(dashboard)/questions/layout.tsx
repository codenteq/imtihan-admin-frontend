import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sorular',
};

export default function QuestionLayout(props: { children: ReactNode }) {
    return props.children;
}
